interface KVNamespaceLike {
  get<T = unknown>(key: string, type: 'json'): Promise<T | null>;
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

interface ExecutionContextLike {
  waitUntil(promise: Promise<unknown>): void;
}

interface Env {
  AFY_RATES_KV: KVNamespaceLike;
  ASSETS: AssetsFetcher;
}

interface OpenErApiResponse {
  result: string;
  time_last_update_unix?: number;
  time_last_update_utc?: string;
  time_next_update_utc?: string;
  base_code?: string;
  rates?: Record<string, number>;
}

interface CachedRatesPayload {
  base: string;
  rates: Record<string, number>;
  updatedAtUtc: string;
  fetchedAtIso: string;
  fetchedAtMs: number;
  source: string;
}

const KV_KEY = 'exchange_rates_krw';
const UPSTREAM_URL = 'https://open.er-api.com/v6/latest/KRW';
const CACHE_MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12시간

async function fetchAndStoreRates(env: Env): Promise<CachedRatesPayload> {
  const response = await fetch(UPSTREAM_URL, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'afyneed-exchange-worker/1.0',
    },
  });

  if (!response.ok) {
    throw new Error(`Upstream API error: ${response.status}`);
  }

  const data = (await response.json()) as OpenErApiResponse;
  if (data.result !== 'success' || !data.rates) {
    throw new Error('Invalid exchange rate response payload');
  }

  const payload: CachedRatesPayload = {
    base: data.base_code ?? 'KRW',
    rates: data.rates,
    updatedAtUtc: data.time_last_update_utc ?? new Date().toUTCString(),
    fetchedAtIso: new Date().toISOString(),
    fetchedAtMs: Date.now(),
    source: 'open.er-api.com',
  };

  // 7일 TTL로 KV에 저장해 장애 시에도 오래된 유효 데이터 보존
  await env.AFY_RATES_KV.put(KV_KEY, JSON.stringify(payload), {
    expirationTtl: 60 * 60 * 24 * 7,
  });

  return payload;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContextLike): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/exchange-rates' && request.method === 'GET') {
      // Preview 배포처럼 KV 바인딩이 없는 환경에서는 예외 대신 503 JSON으로 응답한다
      const kv = env.AFY_RATES_KV;
      try {
        if (!kv) throw new Error('AFY_RATES_KV binding is not configured in this environment');

        let cached = await kv.get<CachedRatesPayload>(KV_KEY, 'json');

        // 최초 배포 직후 KV가 비어 있거나 12시간이 지난 경우 백그라운드/즉시 갱신
        if (!cached) {
          cached = await fetchAndStoreRates(env);
        } else if (Date.now() - cached.fetchedAtMs > CACHE_MAX_AGE_MS) {
          ctx.waitUntil(
            fetchAndStoreRates(env).catch((err) => {
              console.error('Background rate refresh failed:', err);
            })
          );
        }

        return Response.json(cached, {
          headers: {
            'Cache-Control': 'public, max-age=900, s-maxage=1800',
            'Access-Control-Allow-Origin': '*',
          },
        });
      } catch (error) {
        const fallbackCached = kv
          ? await kv.get<CachedRatesPayload>(KV_KEY, 'json').catch(() => null)
          : null;
        if (fallbackCached) {
          return Response.json(fallbackCached, {
            headers: {
              'Cache-Control': 'public, max-age=300',
              'Access-Control-Allow-Origin': '*',
            },
          });
        }

        return Response.json(
          {
            error: 'Exchange rate service temporarily unavailable',
            detail: error instanceof Error ? error.message : 'Unknown error',
          },
          { status: 503 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  },

  async scheduled(_event: unknown, env: Env, ctx: ExecutionContextLike): Promise<void> {
    ctx.waitUntil(
      fetchAndStoreRates(env).catch((err) => {
        console.error('Scheduled exchange rate fetch failed:', err);
      })
    );
  },
};

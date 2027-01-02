import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DOMAIN = 'https://afyneed.com';

/** src/*.ts 모듈 평가 결과 캐시 (data 모듈끼리 import하는 경우 재평가 방지) */
const tsModuleCache = new Map();

function resolveTsModulePath(fromDir, specifier) {
  if (!specifier.startsWith('.')) {
    throw new Error(`prerender-meta: only relative imports are supported (got "${specifier}")`);
  }
  const base = path.resolve(fromDir, specifier);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  throw new Error(`prerender-meta: cannot resolve "${specifier}" from ${fromDir}`);
}

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  const cached = tsModuleCache.get(fullPath);
  if (cached) return cached;

  const source = fs.readFileSync(fullPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: fullPath,
  });

  const mod = { exports: {} };
  // 순환 import에서도 같은 exports 객체를 참조하도록 평가 전에 캐시에 넣는다
  tsModuleCache.set(fullPath, mod.exports);

  const localRequire = (specifier) =>
    loadTsModule(path.relative(ROOT_DIR, resolveTsModulePath(path.dirname(fullPath), specifier)));

  const fn = new vm.Script(
    `(function(exports, module, require) {\n${transpiled.outputText}\n})`
  ).runInThisContext();
  fn(mod.exports, mod, localRequire);
  return mod.exports;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildPageHtml(
  template,
  { title, description, keywords, canonicalUrl, jsonLd, bodyHtml, lang = 'ko', hreflangs = [] }
) {
  let html = template;

  // 문서 언어(html lang) — 일본어 라우트는 ja, 기존 한국어 페이지는 ko 유지
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${escapeHtml(lang)}">`);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(keywords)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );

  // 기존 canonical/ld+json/hreflang 제거 후 head 닫기 직전에 삽입
  html = html.replace(/<link rel="canonical"[^>]*>\s*/g, '');
  html = html.replace(/<link rel="alternate" hreflang="[^"]*"[^>]*>\s*/g, '');
  html = html.replace(/<script id="afy-json-ld"[\s\S]*?<\/script>\s*/g, '');

  const hreflangTags = hreflangs
    .map(
      (h) =>
        `    <link rel="alternate" hreflang="${escapeHtml(h.hreflang)}" href="${escapeHtml(h.href)}" />`
    )
    .join('\n');

  const headInject = `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />\n${
    hreflangTags ? `${hreflangTags}\n` : ''
  }    <script id="afy-json-ld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`;
  html = html.replace('  </head>', headInject);

  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  return html;
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const template = fs.readFileSync(indexHtmlPath, 'utf8');
  const { ALL_TOOLS, KNOWLEDGE_SUBCATEGORIES } = loadTsModule('src/data/tools.ts');
  const { GUIDE_ARTICLES } = loadTsModule('src/data/guides.ts');
  const { TOOL_GUIDE_ARTICLES } = loadTsModule('src/data/toolGuides.ts');
  const { getStatutoryRates } = loadTsModule('src/data/statutoryRegistry.ts');
  const { JA_TOOLS, JA_HUB_META } = loadTsModule('src/data/jaTools.ts');

  // 사이트 메타 문구의 연도 표기도 법정 수치 레지스트리의 적용 연도를 따른다
  const statutoryYear = getStatutoryRates().year;

  const routes = [];

  // 1. 홈 페이지 (/)
  const homeBody = `
    <main>
      <h1>직장인 &amp; 학생을 위한 올인원 웹 툴킷 - All For You</h1>
      <p>회원가입이나 설치 없이 브라우저에서 즉시 실행되는 ${ALL_TOOLS.length}종의 실용적인 도구와 실전 가이드를 제공합니다.</p>
      <section>
        <h2>제공 도구 목록</h2>
        <ul>
          ${ALL_TOOLS.map((t) => `<li><a href="${escapeHtml(t.path)}">${escapeHtml(t.title)}</a> - ${escapeHtml(t.description)}</li>`).join('\n')}
        </ul>
      </section>
      <section>
        <h2>실전 생활·금융 가이드</h2>
        <ul>
          ${GUIDE_ARTICLES.map((g) => `<li><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a></li>`).join('\n')}
        </ul>
      </section>
    </main>
  `;

  routes.push({
    filePath: indexHtmlPath,
    title: `All For You - 직장인과 학생을 위한 필수 웹 툴킷 ${ALL_TOOLS.length}종`,
    description: `급여 실수령액, ${statutoryYear} 실업급여, 퇴근 타이머, 한국 3개년 달력, 프리랜서 3.3%/부가세, 복비·전월세, 스도쿠 등 직장인과 학생을 위한 ${ALL_TOOLS.length}가지 무료 웹 도구 모음.`,
    keywords: `디지털시계, 뽀모도로타이머, 디데이계산기, ${statutoryYear}공휴일, 글자수세기, 월급실수령액계산기, 실업급여계산기, All For You`,
    canonicalUrl: `${DOMAIN}/`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'All For You',
      url: DOMAIN,
      description: '직장인과 학생을 위한 무료 웹 유틸리티 포털',
    },
    bodyHtml: homeBody,
  });

  // 2. 개별 도구 페이지들
  for (const tool of ALL_TOOLS) {
    const cleanPath = tool.path.replace(/^\//, '');
    const guide = TOOL_GUIDE_ARTICLES[tool.id];
    const guideHtml = guide
      ? `
        <article>
          <h2>${escapeHtml(guide.title)}</h2>
          <p>${escapeHtml(guide.intro)}</p>
          <ul>${guide.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          ${guide.faqs.map((f) => `<div><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`).join('')}
        </article>`
      : '';

    routes.push({
      filePath: path.join(DIST_DIR, `${cleanPath}.html`),
      title: `${tool.title} | All For You`,
      description: `${tool.description} - 100% 무료, 설치나 회원가입 없는 직장인/학생 필수 도구.`,
      keywords: `${tool.keywords.join(', ')}, all for you, 올포유, 무료계산기`,
      canonicalUrl: `${DOMAIN}${tool.path}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.title,
        url: `${DOMAIN}${tool.path}`,
        description: tool.description,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
      },
      bodyHtml: `<main><h1>${escapeHtml(tool.title)}</h1><p>${escapeHtml(tool.description)}</p>${guideHtml}</main>`,
    });
  }

  // 2-1. 알쓸지식 블로그 아카이브 (/knowledge)
  const knowledgeTools = ALL_TOOLS.filter((t) => t.category === 'knowledge');
  const knowledgeSectionsHtml = KNOWLEDGE_SUBCATEGORIES.map((sub) => {
    const items = knowledgeTools.filter((t) => t.subCategory === sub.key);
    return `
      <section>
        <h2>${escapeHtml(sub.icon)} ${escapeHtml(sub.label)}</h2>
        <p>${escapeHtml(sub.description)}</p>
        <ul>
          ${items.map((t) => `<li><a href="${escapeHtml(t.path)}">${escapeHtml(t.title)}</a> - ${escapeHtml(t.description)}</li>`).join('\n')}
        </ul>
      </section>
    `;
  }).join('\n');

  routes.push({
    filePath: path.join(DIST_DIR, 'knowledge.html'),
    title: '알쓸지식 - 경제·주식·기초 실무 블로그 | All For You',
    description: '알아두면 쓸모있는 모든 지식은 여기에! 경제·주식 기초와 직장인 기초 실무 노하우를 카테고리별로 모아보세요.',
    keywords: '알쓸지식, 경제 기초, 주식 기초, 직장인 기초 실무, 엑셀 단축키, 비즈니스 이메일, 회계 증빙',
    canonicalUrl: `${DOMAIN}/knowledge`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '알쓸지식',
      url: `${DOMAIN}/knowledge`,
      description: '알아두면 쓸모있는 모든 지식은 여기에!',
    },
    bodyHtml: `<main><h1>알쓸지식</h1><p>알아두면 쓸모있는 모든 지식은 여기에!</p>${knowledgeSectionsHtml}</main>`,
  });

  // 3. 가이드 허브 (/guides) 및 개별 가이드 아티클 (/guides/:slug)
  routes.push({
    filePath: path.join(DIST_DIR, 'guides.html'),
    title: '직장인·학생 실전 생활 & 금융 가이드 | All For You',
    description: `${statutoryYear} 급여 실수령액, 실업급여, 연말정산 카드 황금비율, 청약 가점, 근로기준법 연차·퇴직금, 해외여행 환전 절약 가이드를 확인하세요.`,
    keywords: '직장인 가이드, 연말정산, 실업급여, 청약 가점, 근로기준법, 환전 팁, All For You',
    canonicalUrl: `${DOMAIN}/guides`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '직장인·학생 실전 생활 & 금융 가이드',
      url: `${DOMAIN}/guides`,
    },
    bodyHtml: `<main><h1>직장인 · 학생 실전 생활 &amp; 금융 가이드</h1><ul>${GUIDE_ARTICLES.map((g) => `<li><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a><p>${escapeHtml(g.summary)}</p></li>`).join('')}</ul></main>`,
  });

  for (const article of GUIDE_ARTICLES) {
    const articleHtml = article.sections
      .map((s) => {
        const tableHtml = s.table
          ? `<table><thead><tr>${s.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
          : '';
        return `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}${tableHtml}</section>`;
      })
      .join('');

    routes.push({
      filePath: path.join(DIST_DIR, 'guides', `${article.slug}.html`),
      title: `${article.title} | All For You 가이드`,
      description: article.summary,
      keywords: `${article.category}, 직장인 가이드, 생활금융 가이드, All For You`,
      canonicalUrl: `${DOMAIN}/guides/${article.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        dateModified: article.updatedAt,
        mainEntityOfPage: `${DOMAIN}/guides/${article.slug}`,
      },
      bodyHtml: `<main><article><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(article.summary)}</p>${articleHtml}</article></main>`,
    });
  }

  // 4. 신뢰성 및 정책 페이지 (/about, /contact, /terms, /privacy)
  const staticPages = [
    {
      path: 'about',
      title: '서비스 소개 및 법령 검증 원칙 | All For You',
      description: 'All For You의 100% 로컬 프라이버시 원칙과 대한민국 법령·고시 정기 검증 체계를 소개합니다.',
      h1: 'All For You 서비스 소개 및 운영 원칙',
      body: 'All For You는 대한민국 직장인과 학생을 위해 100% 무료로 제공되는 웹 유틸리티 허브입니다. 모든 민감한 연산은 브라우저 로컬에서 처리되며, 법령·세율·고시 기준을 정기적으로 검증합니다.',
    },
    {
      path: 'contact',
      title: '문의하기 및 오류 제보 | All For You',
      description: 'All For You 계산 수치 제보, 법령 반영 요청, 버그 문의 및 기능 제안 안내 페이지입니다.',
      h1: '문의하기 및 오류 제보',
      body: '계산 수치 오류 제보, 최신 법령 반영 요청, 버그 및 기능 제안은 contact@afyneed.com 으로 연락해 주세요.',
    },
    {
      path: 'terms',
      title: '서비스 이용약관 | All For You',
      description: 'All For You 무료 웹 유틸리티 서비스 이용약관 및 계산 결과 참고용 면책 안내입니다.',
      h1: '서비스 이용약관',
      body: 'All For You의 모든 계산기 및 콘텐츠는 회원가입 없이 무료로 제공되는 참고용 도구입니다.',
    },
    {
      path: 'privacy',
      title: '개인정보처리방침 | All For You',
      description: 'All For You 서비스의 개인정보처리방침 및 사용자 프라이버시 보호 정책입니다.',
      h1: '개인정보처리방침 (Privacy Policy)',
      body: 'All For You는 회원가입이 없으며 입력한 급여, 문서, 이미지 데이터를 외부 서버로 전송하거나 저장하지 않습니다.',
    },
  ];

  for (const page of staticPages) {
    routes.push({
      filePath: path.join(DIST_DIR, `${page.path}.html`),
      title: page.title,
      description: page.description,
      keywords: 'All For You, 올포유, 무료 웹 도구',
      canonicalUrl: `${DOMAIN}/${page.path}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.h1,
        url: `${DOMAIN}/${page.path}`,
      },
      bodyHtml: `<main><article><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.body)}</p></article></main>`,
    });
  }

  // 5. 日本語ツール (/ja) 허브 및 JA_TOOLS의 개별 도구
  routes.push({
    filePath: path.join(DIST_DIR, 'ja.html'),
    title: JA_HUB_META.title,
    description: JA_HUB_META.description,
    keywords: JA_HUB_META.keywords.join(', '),
    canonicalUrl: `${DOMAIN}/ja`,
    lang: 'ja',
    hreflangs: [
      { hreflang: 'ja', href: `${DOMAIN}/ja` },
      { hreflang: 'x-default', href: `${DOMAIN}/` },
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '日本の暮らしとお金の計算ツール',
      url: `${DOMAIN}/ja`,
      inLanguage: 'ja',
      description: JA_HUB_META.description,
    },
    bodyHtml: `<main><h1>日本の暮らしとお金の計算ツール</h1><p>${escapeHtml(
      JA_HUB_META.description
    )}</p><ul>${JA_TOOLS.map(
      (t) =>
        `<li><a href="${escapeHtml(t.path)}">${escapeHtml(t.title)}</a> - ${escapeHtml(t.description)}</li>`
    ).join('\n')}</ul></main>`,
  });

  for (const tool of JA_TOOLS) {
    const cleanPath = tool.path.replace(/^\//, '');
    routes.push({
      filePath: path.join(DIST_DIR, `${cleanPath}.html`),
      title: `${tool.title} | All For You`,
      description: tool.seoDescription,
      keywords: `${tool.keywords.join(', ')}, All For You`,
      canonicalUrl: `${DOMAIN}${tool.path}`,
      lang: 'ja',
      hreflangs: [
        { hreflang: 'ja', href: `${DOMAIN}${tool.path}` },
        { hreflang: 'x-default', href: `${DOMAIN}/` },
      ],
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.title,
        url: `${DOMAIN}${tool.path}`,
        description: tool.description,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        inLanguage: 'ja',
        browserRequirements: 'Requires JavaScript',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      },
      bodyHtml: `<main><article><h1>${escapeHtml(tool.title)}</h1><p>${escapeHtml(
        tool.description
      )}</p><ul>${tool.highlights
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join('')}</ul><p><a href="/ja">日本語ツール一覧へ</a></p></article></main>`,
    });
  }

  for (const route of routes) {
    // 기존 한국어 라우트는 lang=ko와 ko/x-default hreflang을 유지한다
    if (!route.lang) route.lang = 'ko';
    if (!route.hreflangs) {
      route.hreflangs =
        route.lang === 'ja'
          ? [
              { hreflang: 'ja', href: route.canonicalUrl },
              { hreflang: 'x-default', href: `${DOMAIN}/` },
            ]
          : [
              { hreflang: 'ko', href: route.canonicalUrl },
              { hreflang: 'x-default', href: route.canonicalUrl },
            ];
    }
    fs.mkdirSync(path.dirname(route.filePath), { recursive: true });
    const html = buildPageHtml(template, route);
    fs.writeFileSync(route.filePath, html, 'utf8');
  }

  console.log(`✓ Prerendered ${routes.length} static route HTML files in dist/`);
}

main();

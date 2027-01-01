import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ALL_TOOLS } from '../../data/tools';
import { GUIDE_ARTICLES } from '../../data/guides';
import { JA_HUB_META, JA_TOOLS } from '../../data/jaTools';
import { getStatutoryRates } from '../../data/statutoryRegistry';

const DOMAIN = 'https://afyneed.com';
/** 사이트 기본 메타 문구의 연도는 법정 수치 레지스트리 적용 연도를 따른다 (prerender-meta.mjs와 동일) */
const STATUTORY_YEAR = getStatutoryRates().year;

const DEFAULT_TITLE = `All For You - 직장인과 학생을 위한 필수 웹 툴킷 ${ALL_TOOLS.length}종`;
const DEFAULT_DESC =
  `급여 실수령액, ${STATUTORY_YEAR} 실업급여, 퇴근 타이머, 한국 3개년 달력, 프리랜서 3.3%/부가세, 복비·전월세, 스도쿠 등 직장인과 학생을 위한 ${ALL_TOOLS.length}가지 무료 웹 도구 모음.`;
const DEFAULT_KEYWORDS =
  `디지털시계, 뽀모도로타이머, 디데이계산기, ${STATUTORY_YEAR}공휴일, 글자수세기, 바이트계산기, 월급실수령액계산기, 실업급여계산기, 퇴근타이머, All For You`;

export const SEO = () => {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;

    // 현재 경로에 맞는 툴 검색
    const matchedTool = ALL_TOOLS.find((t) => t.path === pathname || `${t.path}/` === pathname);

    // 일본어 툴(/ja, /ja/*) 경로 판별
    const isJaPath = pathname === '/ja' || pathname.startsWith('/ja/');
    const matchedJaTool = isJaPath
      ? JA_TOOLS.find((t) => t.path === pathname || `${t.path}/` === pathname)
      : undefined;

    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESC;
    let keywords = DEFAULT_KEYWORDS;
    const canonicalUrl = pathname === '/' ? `${DOMAIN}/` : `${DOMAIN}${pathname}`;

    const matchedGuide = pathname.startsWith('/guides/')
      ? GUIDE_ARTICLES.find((g) => `/guides/${g.slug}` === pathname)
      : undefined;

    if (matchedJaTool) {
      title = `${matchedJaTool.title} | All For You`;
      description = matchedJaTool.seoDescription;
      keywords = `${matchedJaTool.keywords.join(', ')}, All For You`;
    } else if (pathname === '/ja' || pathname === '/ja/') {
      title = JA_HUB_META.title;
      description = JA_HUB_META.description;
      keywords = JA_HUB_META.keywords.join(', ');
    } else if (matchedTool) {
      title = `${matchedTool.title} | All For You`;
      description = `${matchedTool.description} - 100% 무료, 설치나 회원가입 없는 직장인/학생 필수 도구.`;
      keywords = `${matchedTool.keywords.join(', ')}, all for you, 올포유, 무료계산기`;
    } else if (matchedGuide) {
      title = `${matchedGuide.title} | All For You 가이드`;
      description = matchedGuide.summary;
      keywords = `${matchedGuide.category}, 직장인 가이드, 생활금융 가이드, All For You`;
    } else if (pathname === '/knowledge') {
      title = '알쓸지식 - 경제·주식·기초 실무 블로그 | All For You';
      description = '알아두면 쓸모있는 모든 지식은 여기에! 경제·주식 기초와 직장인 기초 실무 노하우를 카테고리별로 모아보세요.';
    } else if (pathname === '/guides') {
      title = '직장인·학생 실전 생활 & 금융 가이드 | All For You';
      description = `${STATUTORY_YEAR} 급여 실수령액, 실업급여, 연말정산 카드 황금비율, 청약 가점, 근로기준법 연차·퇴직금, 해외여행 환전 절약 가이드를 확인하세요.`;
    } else if (pathname === '/about') {
      title = '서비스 소개 및 법령 검증 원칙 | All For You';
      description = 'All For You의 100% 로컬 프라이버시 원칙과 대한민국 법령·고시 정기 검증 체계를 소개합니다.';
    } else if (pathname === '/contact') {
      title = '문의하기 및 오류 제보 | All For You';
      description = 'All For You 계산 수치 제보, 법령 반영 요청, 버그 문의 및 기능 제안 안내 페이지입니다.';
    } else if (pathname === '/terms') {
      title = '서비스 이용약관 | All For You';
      description = 'All For You 무료 웹 유틸리티 서비스 이용약관 및 계산 결과 참고용 면책 안내입니다.';
    } else if (pathname === '/privacy') {
      title = '개인정보처리방침 | All For You';
      description = 'All For You 서비스의 개인정보처리방침 및 사용자 프라이버시 보호 정책입니다.';
    }

    // 1. Title 변경
    document.title = title;

    // 2. Meta description & keywords 갱신
    const updateMetaTag = (selector: string, content: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[name=')) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) element.setAttribute('name', name);
        } else if (selector.startsWith('meta[property=')) {
          const property = selector.match(/property="([^"]+)"/)?.[1];
          if (property) element.setAttribute('property', property);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMetaTag('meta[name="description"]', description);
    updateMetaTag('meta[name="keywords"]', keywords);
    updateMetaTag('meta[property="og:title"]', title);
    updateMetaTag('meta[property="og:description"]', description);
    updateMetaTag('meta[property="og:url"]', canonicalUrl);

    // 3. Canonical 태그 동적 갱신 (★ 구글 서치콘솔 "대체 페이지" 오류 해결 핵심)
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 3-1. 문서 언어(html lang)와 hreflang 대체 링크 갱신
    document.documentElement.lang = isJaPath ? 'ja' : 'ko';
    document
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((el) => el.remove());
    const hreflangList = isJaPath
      ? [
          { hreflang: 'ja', href: canonicalUrl },
          { hreflang: 'x-default', href: `${DOMAIN}/` },
        ]
      : [
          { hreflang: 'ko', href: canonicalUrl },
          { hreflang: 'x-default', href: canonicalUrl },
        ];
    hreflangList.forEach(({ hreflang, href }) => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', href);
      document.head.appendChild(link);
    });

    // 4. Schema.org 구조화 데이터 (JSON-LD) 삽입 (검색엔진 리치 스니펫 대응)
    let ldJsonScript = document.getElementById('afy-json-ld') as HTMLScriptElement | null;
    if (!ldJsonScript) {
      ldJsonScript = document.createElement('script');
      ldJsonScript.id = 'afy-json-ld';
      ldJsonScript.type = 'application/ld+json';
      document.head.appendChild(ldJsonScript);
    }

    if (matchedJaTool) {
      ldJsonScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: matchedJaTool.title,
        url: canonicalUrl,
        description: matchedJaTool.description,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        inLanguage: 'ja',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'JPY',
        },
      });
    } else if (pathname === '/ja' || pathname === '/ja/') {
      ldJsonScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: '日本の暮らしとお金の計算ツール',
        url: canonicalUrl,
        description: JA_HUB_META.description,
        inLanguage: 'ja',
      });
    } else if (matchedTool) {
      ldJsonScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: matchedTool.title,
        url: canonicalUrl,
        description: matchedTool.description,
        applicationCategory: 'UtilityApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'KRW',
        },
      });
    } else {
      ldJsonScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'All For You',
        url: DOMAIN,
        description: DEFAULT_DESC,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${DOMAIN}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      });
    }

    // 5. Google Analytics (GA4) SPA 페이지뷰 추적 (VITE_GA_MEASUREMENT_ID 설정 시 자동 활성화)
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
    if (gaId && /^G-[A-Z0-9]+$/i.test(gaId)) {
      const win = window as unknown as {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
      };
      if (!document.getElementById('afy-ga4-script')) {
        const script = document.createElement('script');
        script.id = 'afy-ga4-script';
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
        document.head.appendChild(script);

        win.dataLayer = win.dataLayer || [];
        win.gtag = function gtag() {
          // gtag.js는 일반 배열이 아닌 Arguments 객체만 커맨드 큐로 인식함
          // eslint-disable-next-line prefer-rest-params
          win.dataLayer?.push(arguments);
        };
        win.gtag('js', new Date());
      }
      win.gtag?.('config', gaId, {
        page_path: pathname,
        page_title: title,
        page_location: canonicalUrl,
      });
    }
  }, [location.pathname]);

  return null;
};

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ALL_TOOLS } from '../../data/tools';

const DOMAIN = 'https://afyneed.com';

const DEFAULT_TITLE = `All For You - 직장인과 학생을 위한 필수 웹 툴킷 ${ALL_TOOLS.length}종`;
const DEFAULT_DESC =
  `급여 실수령액, 2026 실업급여, 퇴근 타이머, 한국 3개년 달력, 프리랜서 3.3%/부가세, 복비·전월세, 스도쿠 등 직장인과 학생을 위한 ${ALL_TOOLS.length}가지 무료 웹 도구 모음.`;
const DEFAULT_KEYWORDS =
  '디지털시계, 뽀모도로타이머, 디데이계산기, 2026공휴일, 글자수세기, 바이트계산기, 월급실수령액계산기, 실업급여계산기, 퇴근타이머, All For You';

export const SEO = () => {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;

    // 현재 경로에 맞는 툴 검색
    const matchedTool = ALL_TOOLS.find((t) => t.path === pathname || `${t.path}/` === pathname);

    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESC;
    let keywords = DEFAULT_KEYWORDS;
    const canonicalUrl = pathname === '/' ? `${DOMAIN}/` : `${DOMAIN}${pathname}`;

    if (matchedTool) {
      title = `${matchedTool.title} | All For You`;
      description = `${matchedTool.description} - 100% 무료, 설치나 회원가입 없는 직장인/학생 필수 도구.`;
      keywords = `${matchedTool.keywords.join(', ')}, all for you, 올포유, 무료계산기`;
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

    // 4. Schema.org 구조화 데이터 (JSON-LD) 삽입 (검색엔진 리치 스니펫 대응)
    let ldJsonScript = document.getElementById('afy-json-ld') as HTMLScriptElement | null;
    if (!ldJsonScript) {
      ldJsonScript = document.createElement('script');
      ldJsonScript.id = 'afy-json-ld';
      ldJsonScript.type = 'application/ld+json';
      document.head.appendChild(ldJsonScript);
    }

    if (matchedTool) {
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
  }, [location.pathname]);

  return null;
};

import { ALL_TOOLS, type ToolItem } from '../data/tools';

const CHOSUNG = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];

/**
 * 한글 문자열에서 초성을 추출합니다.
 * 예: "연차 계산기" -> "ㅇㅊ ㄱㅅㄱ"
 */
export const getChosung = (str: string): string => {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i) - 0xac00;
    if (code >= 0 && code <= 11171) {
      result += CHOSUNG[Math.floor(code / 588)];
    } else {
      result += str[i];
    }
  }
  return result;
};

/**
 * 공백 및 특수기호를 제거하고 소문자로 정규화합니다.
 */
export const normalize = (str: string): string => {
  return str.replace(/[\s\-_&/.,·]+/g, '').toLowerCase();
};

/**
 * 검색 쿼리가 초성만으로 이루어져 있는지 확인합니다.
 */
export const isOnlyChosung = (str: string): boolean => {
  return /^[ㄱ-ㅎ]+$/.test(str.replace(/\s+/g, ''));
};

/**
 * 도구와 검색어 간의 관련도 점수를 계산합니다.
 */
export const calculateRelevanceScore = (tool: ToolItem, rawQuery: string): number => {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return 0;

  const normalizedQuery = normalize(query);
  const normalizedTitle = normalize(tool.title);
  const normalizedDesc = normalize(tool.description);
  const normalizedCategory = normalize(tool.categoryLabel);
  const normalizedKeywords = tool.keywords.map(normalize);

  let score = 0;

  // 1. 초성 검색 처리 (예: 'ㅇㅊ' -> '연차', 'ㅅㄷㄹ' -> '사다리')
  if (isOnlyChosung(query)) {
    const titleChosung = getChosung(tool.title);
    const normalizedTitleChosung = normalize(titleChosung);
    const keywordsChosung = tool.keywords.map((k) => normalize(getChosung(k)));

    if (normalizedTitleChosung.includes(normalizedQuery)) {
      score += 80;
    } else if (keywordsChosung.some((kc) => kc.includes(normalizedQuery))) {
      score += 60;
    }
    return score;
  }

  // 2. 제목 완전 일치 또는 정규화 제목 일치
  if (tool.title.toLowerCase() === query || normalizedTitle === normalizedQuery) {
    score += 150;
  } else if (normalizedTitle.includes(normalizedQuery)) {
    score += 100;
  }

  // 3. 키워드 일치 확인 (공백 제거 일치 포함)
  for (const keyword of tool.keywords) {
    const normK = normalize(keyword);
    if (normK === normalizedQuery) {
      score += 120;
      break;
    }
    if (normK.includes(normalizedQuery) || normalizedQuery.includes(normK)) {
      score += 70;
    }
  }

  // 4. 복합 토큰 매칭 (예: "연차 계산" 또는 "연차계산")
  // 공백 기준 토큰 분리
  const tokens = query.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const allTokensMatch = tokens.every((token) => {
      const normToken = normalize(token);
      return (
        normalizedTitle.includes(normToken) ||
        normalizedKeywords.some((k) => k.includes(normToken)) ||
        normalizedDesc.includes(normToken)
      );
    });
    if (allTokensMatch) {
      score += 90;
    }
  } else {
    // 띄어쓰기 없는 복합어 처리 (예: "연차계산", "사다리게임", "월급계산기")
    // 키워드 중 하나라도 쿼리의 앞부분이나 뒷부분에 걸치면 점수 부여
    const matchedKeywordCount = tool.keywords.filter(
      (k) => normalizedQuery.includes(normalize(k)) && normalize(k).length >= 2
    ).length;

    if (matchedKeywordCount >= 2) {
      score += 85;
    } else if (matchedKeywordCount === 1) {
      score += 45;
    }
  }

  // 5. 설명 및 카테고리 매칭
  if (normalizedDesc.includes(normalizedQuery)) {
    score += 40;
  }
  if (normalizedCategory.includes(normalizedQuery)) {
    score += 30;
  }

  return score;
};

/**
 * 쿼리에 일치하는 도구 목록을 관련도 점수 내림차순으로 반환합니다.
 */
export const searchTools = (query: string, tools: ToolItem[] = ALL_TOOLS): ToolItem[] => {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const scored = tools
    .map((tool) => ({
      tool,
      score: calculateRelevanceScore(tool, trimmed),
    }))
    .filter((item) => item.score > 0);

  scored.sort((a, b) => b.score - a.score);

  return scored.map((item) => item.tool);
};

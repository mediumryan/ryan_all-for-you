export interface ToolItem {
  id: string;
  title: string;
  path: string;
  category: string;
  categoryLabel: string;
  icon: string;
  description: string;
  keywords: string[];
  isHot?: boolean;
}

export interface ToolCategory {
  key: string;
  label: string;
  icon: string;
  description: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  { key: 'work', label: '직장 & 급여', icon: '💼', description: '연차, 급여, 주휴수당, 퇴직금 및 회의 타이머' },
  { key: 'finance', label: '금융 & 재테크', icon: '💰', description: '예적금 이자, 복리 및 대출 상환액 계산기' },
  { key: 'student', label: '학생 & 취업', icon: '🎓', description: '학점 계산, 자소서 글자수, 자격증 만료일, 만 나이' },
  { key: 'games', label: '딴짓 & 놀이터', icon: '🎮', description: '몰컴 낙서장, 반응속도, 지뢰찾기, 사다리, 점심 룰렛' },
  { key: 'utility', label: '생활 & 편의', icon: '🛠️', description: '시계, D-Day, 공휴일, 이미지 압축, QR 생성, 단위 변환' },
];

export const ALL_TOOLS: ToolItem[] = [
  // 1. 직장 & 급여
  {
    id: 'vacation',
    title: '연차 일수 & 수당 계산기',
    path: '/vacation-calculator',
    category: 'work',
    categoryLabel: '직장 & 급여',
    icon: '🏝️',
    description: '근로기준법 제60조 기준 입사일별 발생 연차와 미사용 연차수당 자동 계산',
    keywords: ['연차', '연차계산', '연차 계산', '연차 계산기', '연차일수', '연차수당', '휴가', '근로기준법', '가산연차', '직장인'],
    isHot: true,
  },
  {
    id: 'salary',
    title: '월급 & 실수령액 계산기',
    path: '/salary-calculator',
    category: 'work',
    categoryLabel: '직장 & 급여',
    icon: '💰',
    description: '4대 보험(국민연금, 건강, 고용) 및 근로소득세 공제 후 실제 통장 입금액 계산',
    keywords: ['월급', '연봉', '실수령액', '급여', '월급계산', '월급 계산', '월급 계산기', '급여계산기', '4대보험', '소득세', '급여명세서'],
    isHot: true,
  },
  {
    id: 'parttime',
    title: '주휴수당 & 알바 시급 계산기',
    path: '/parttime-calculator',
    category: 'work',
    categoryLabel: '직장 & 급여',
    icon: '⏱️',
    description: '2026년 최저시급(10,030원) 기준과 주 15시간 이상 주휴수당 자동 산출',
    keywords: ['주휴수당', '알바', '아르바이트', '최저시급', '시급계산', '시급 계산', '주휴수당계산', '파트타임'],
  },
  {
    id: 'severance',
    title: '법정 퇴직금 모의 계산기',
    path: '/severance-pay-calculator',
    category: 'work',
    categoryLabel: '직장 & 급여',
    icon: '💼',
    description: '퇴직 전 3개월 급여 기반 1일 평균임금 및 재직일수별 예상 퇴직금 산출',
    keywords: ['퇴직금', '퇴직금계산', '퇴직금 계산', '퇴직금 계산기', '평균임금', '이직', '퇴사', 'IRP', '퇴직소득세'],
  },
  {
    id: 'meeting-timer',
    title: '회의 & 발표 스피치 타이머',
    path: '/meeting-timer',
    category: 'work',
    categoryLabel: '직장 & 급여',
    icon: '🗣️',
    description: '사내 스탠드업 회의 및 조별과제 3분/5분 스피치 시간 제한 프로그레스 타이머',
    keywords: ['회의', '스탠드업', '타이머', '회의타이머', '발표', '스피치', '시간제한'],
  },

  // 2. 금융 & 재테크
  {
    id: 'savings',
    title: '예·적금 만기 이자 & 복리 계산기',
    path: '/savings-calculator',
    category: 'finance',
    categoryLabel: '금융 & 재테크',
    icon: '📈',
    description: '정기예금·적금의 단리/복리 및 일반과세(15.4%), 비과세 적용 세후 실수령 이자 계산',
    keywords: ['예금', '적금', '이자', '복리', '단리', '세후이자', '이자계산기', '이자 계산기', '예금계산기', '적금계산기', '재테크'],
    isHot: true,
  },
  {
    id: 'loan',
    title: '대출 이자 & 월 상환액 계산기',
    path: '/loan-calculator',
    category: 'finance',
    categoryLabel: '금융 & 재테크',
    icon: '🏦',
    description: '원리금균등·원금균등·만기일시상환 방식별 월 납부액과 총 이자 비교 스케줄',
    keywords: ['대출', '대출이자', '대출이자계산', '대출이자 계산', '대출계산기', '대출 계산기', '원리금균등', '원금균등', '만기일시', '주담대', '신용대출'],
    isHot: true,
  },

  // 3. 학생 & 취업
  {
    id: 'gpa',
    title: '대학생 학점·평점 계산기',
    path: '/gpa-calculator',
    category: 'student',
    categoryLabel: '학생 & 취업',
    icon: '📚',
    description: '4.5 / 4.3 만점제 선택, 전공 평점 분리, F학점 포함 여부 및 백분율 환산 점수',
    keywords: ['학점', '학점계산', '학점 계산', '학점 계산기', '평점', 'GPA', '대학생', '성적', '백분율', '수강신청'],
    isHot: true,
  },
  {
    id: 'character',
    title: '글자수 세기 & 바이트 계산기',
    path: '/character-counter',
    category: 'student',
    categoryLabel: '학생 & 취업',
    icon: '📝',
    description: '공백 포함/제외 글자수와 채용 포털용 EUC-KR(2byte) 및 UTF-8 바이트 실시간 집계',
    keywords: ['글자수', '글자수세기', '글자수 세기', '바이트', '바이트계산', '자소서', '자기소개서', '레포트', 'EUC-KR'],
    isHot: true,
  },
  {
    id: 'certificate',
    title: '어학 & 자격증 유효기간 계산기',
    path: '/certificate-calculator',
    category: 'student',
    categoryLabel: '학생 & 취업',
    icon: '📜',
    description: '토익, 토스, 오픽, 한국사 등 어학·자격증 취득일 기준 2년 만료일 및 남은 D-Day 계산',
    keywords: ['토익', '오픽', '토스', '자격증', '자격증유효기간', '유효기간', '만료일', '스펙'],
  },
  {
    id: 'age',
    title: '만 나이 & 띠/별자리 계산기',
    path: '/age-calculator',
    category: 'student',
    categoryLabel: '학생 & 취업',
    icon: '🎂',
    description: '대한민국 「만 나이 통일법」 기준 공식 나이, 12간지 띠, 별자리, 다음 생일 D-Day',
    keywords: ['만나이', '만 나이', '나이', '나이계산', '생일', '띠', '별자리', '만나이통일법'],
  },

  // 4. 딴짓 & 놀이터
  {
    id: 'doodle',
    title: '비밀 캔버스 낙서장 & 몰컴 위장기',
    path: '/doodle',
    category: 'games',
    categoryLabel: '딴짓 & 놀이터',
    icon: '🎨',
    description: '수업·업무 중 몰래 그리는 드로잉 캔버스와 긴급 엑셀/회의록 위장 모드(Boss Key)',
    keywords: ['낙서', '낙서장', '캔버스', '드로잉', '몰컴', '보스키', '엑셀위장', '그림판', '딴짓', '스케치'],
    isHot: true,
  },
  {
    id: 'reaction-time',
    title: '0.1초 반응속도 & 집중력 테스트',
    path: '/reaction-time',
    category: 'games',
    categoryLabel: '딴짓 & 놀이터',
    icon: '⚡',
    description: '번쩍이는 초록불에 0.1초 순발력 측정! 프로게이머급 피지컬인지 테스트해보세요',
    keywords: ['반응속도', '반응속도테스트', '순발력', '반응속도측정', '집중력', '피지컬', '게임'],
    isHot: true,
  },
  {
    id: 'minesweeper',
    title: '클래식 레트로 윈도우 지뢰찾기',
    path: '/minesweeper',
    category: 'games',
    categoryLabel: '딴짓 & 놀이터',
    icon: '💣',
    description: '추억의 윈도우 감성 그대로! 초급/중급/고급 난이도 무설치 웹 지뢰찾기',
    keywords: ['지뢰찾기', '마인스위퍼', '지뢰', '미니게임', '윈도우게임', '레트로게임'],
    isHot: true,
  },
  {
    id: 'ladder',
    title: '온라인 사다리 타기 게임',
    path: '/ladder-game',
    category: 'games',
    categoryLabel: '딴짓 & 놀이터',
    icon: '🪜',
    description: '커피 내기, 청소 당번, 발표 순서 정하기! 공정하고 투명한 1:1 매칭 드로잉 게임',
    keywords: ['사다리', '사다리타기', '사다리 타기', '사다리게임', '사다리 게임', '내기', '커피내기', '벌칙'],
    isHot: true,
  },
  {
    id: 'roulette',
    title: '점심 메뉴 추천 룰렛',
    path: '/lunch-roulette',
    category: 'games',
    categoryLabel: '딴짓 & 놀이터',
    icon: '🎯',
    description: '오늘 점심 뭐 먹지? 결정 장애를 해결해 주는 Canvas 물리 회전 룰렛 추첨기',
    keywords: ['점심', '룰렛', '점심룰렛', '점심 룰렛', '점심메뉴', '메뉴추천', '음식추천', '추첨'],
    isHot: true,
  },
  {
    id: 'wedding-gift',
    title: '축의금·조의금 적정선 가이드',
    path: '/wedding-gift-calculator',
    category: 'games',
    categoryLabel: '딴짓 & 놀이터',
    icon: '💌',
    description: '친분 관계 및 식사 참석 여부(호텔/일반웨딩홀)에 따른 평균 적정 경조사비 추천',
    keywords: ['축의금', '축의금계산', '축의금 계산', '조의금', '부의금', '경조사비', '결혼식', '장례식'],
  },

  // 5. 생활 & 편의
  {
    id: 'clock',
    title: '세계 시계 & 뽀모도로 타이머',
    path: '/clock',
    category: 'utility',
    categoryLabel: '생활 & 편의',
    icon: '⏰',
    description: '뉴욕, 런던, 도쿄 등 글로벌 타임존 시계, 25분 집중 뽀모도로 타이머 및 스톱워치',
    keywords: ['시계', '디지털시계', '세계시계', '세계시간', '타임존', '뽀모도로', '스톱워치'],
  },
  {
    id: 'calendar',
    title: '스마트 D-Day 플래너',
    path: '/calendar',
    category: 'utility',
    categoryLabel: '생활 & 편의',
    icon: '📅',
    description: '시험, 마감일, 월급날, 기념일 등을 브라우저에 영구 저장하는 실시간 디데이 카운터',
    keywords: ['디데이', 'D-Day', 'dday', '디데이계산기', '디데이 계산기', '달력', '기념일', '시험일', '플래너'],
  },
  {
    id: 'holidays',
    title: '연도별 공휴일 & 연차 가이드',
    path: '/holidays',
    category: 'utility',
    categoryLabel: '생활 & 편의',
    icon: '🏖️',
    description: '2026/2027 대체공휴일 포함 법정공휴일 총정리 및 황금연휴 연차 전략 가이드',
    keywords: ['공휴일', '2026공휴일', '2026 공휴일', '대체공휴일', '황금연휴', '연휴', '빨간날'],
  },
  {
    id: 'image-compressor',
    title: '이미지 용량 압축 & 포맷 변환',
    path: '/image-compressor',
    category: 'utility',
    categoryLabel: '생활 & 편의',
    icon: '🖼️',
    description: '서버 전송 없이 브라우저에서 0.1초 만에 사진 용량 압축 및 PNG/JPG/WebP 변환',
    keywords: ['이미지압축', '이미지 압축', '사진용량', '사진압축', '사진 압축', 'WebP변환', 'JPG변환', 'PNG변환'],
    isHot: true,
  },
  {
    id: 'qr',
    title: '초간단 무료 QR 코드 생성기',
    path: '/qr-generator',
    category: 'utility',
    categoryLabel: '생활 & 편의',
    icon: '📱',
    description: 'URL 링크, 와이파이 비번, 텍스트를 고화질 QR 코드로 즉시 생성하고 PNG 다운로드',
    keywords: ['QR코드', 'QR 코드', 'QR생성', '큐알', '큐알코드', '와이파이QR', 'QR코드만들기'],
  },
  {
    id: 'unit-converter',
    title: '평수 ↔ ㎡ 및 생활 단위 변환기',
    path: '/unit-converter',
    category: 'utility',
    categoryLabel: '생활 & 편의',
    icon: '📐',
    description: '아파트 평수 ↔ ㎡, 인치 ↔ cm, 파운드 ↔ kg, 화씨 ↔ 섭씨, 데이터 용량 단위 변환',
    keywords: ['단위변환', '단위 변환', '평수계산', '평수 계산', '평수', '제곱미터', '인치', 'cm', '단위계산기'],
  },
];

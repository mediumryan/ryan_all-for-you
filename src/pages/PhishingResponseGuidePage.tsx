import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const EMERGENCY_STEPS = [
  {
    num: '1단계',
    title: '즉시 비행기 탑승 모드(모바일 데이터·와이파이 차단)',
    desc: '악성 앱(.apk)이 설치되었거나 의심스러운 링크를 눌렀다면, 추가 원격 제어와 문자 탈취를 막기 위해 스마트폰 네트워크를 즉시 끊으세요.',
  },
  {
    num: '2단계',
    title: '계좌 일괄지급정지 & 여신거래 안심차단 신청',
    desc: '본인 명의 다른 휴대폰이나 가족 전화·PC를 이용해 금융결제원 "계좌정보통합관리서비스(어카운트인포)" 또는 거래 은행 고객센터를 통해 내 명의 모든 계좌를 일괄 지급정지하세요.',
  },
  {
    num: '3단계',
    title: '명의도용 방지서비스(엠세이퍼) 가입 제한 설정',
    desc: '카카오뱅크·토스·패스(PASS) 앱 또는 한국정보통신진흥협회 "엠세이퍼"에서 내 명의로 몰래 알뜰폰이 개통되지 않도록 가입 제한을 걸어두세요.',
  },
  {
    num: '4단계',
    title: '경찰(112) · 금감원(1332) 신고 및 휴대폰 초기화',
    desc: '이미 금전 피해가 발생했다면 이체 확인증과 피해 내역을 확보해 경찰서(112)에 사건사고사실확인원을 발급받고, 감염된 기기는 서비스센터 방문 또는 공장초기화를 진행하세요.',
  },
];

const PHISHING_PATTERNS = [
  '택배 주소 불일치·반송 안내, 모바일 청첩장·부고장, 건강검진 결과 통지 링크',
  '검찰·경찰·금융감독원을 사칭해 "대포통장 사건 연루, 자산 보호를 위해 이체하라"고 요구',
  '가족·지인을 사칭해 "액정이 깨져서 수리비·인증번호가 필요하다"며 원격제어 앱 설치 유도',
  '출처를 알 수 없는 .apk 파일 다운로드나 팀뷰어(TeamViewer) 등 원격제어 앱 설치 요구',
];

export const PhishingResponseGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="스미싱·보이스피싱 구별법 & 골든타임 대처" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              DIGITAL SECURITY &amp; PHISHING RESPONSE • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              스미싱·보이스피싱 구별법 &amp; 골든타임 대처 순서
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              요즘 스미싱과 보이스피싱은 지인 이름이나 실제 공공기관 양식까지 정교하게 흉내 냅니다. 대표적인 사기 수법과 함께, 실수로 의심 링크를 눌렀거나 악성 앱이 설치됐을 때 피해 확산을 막는 4단계 골든타임 대응 순서를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 대표 패턴 */}
        <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-rose-900 dark:text-rose-200">
            🚨 100% 의심해야 하는 스미싱·피싱 대표 패턴
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {PHISHING_PATTERNS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        {/* 2. 골든타임 4단계 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 악성 링크 클릭·앱 설치 의심 시 즉시 해야 할 4단계
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EMERGENCY_STEPS.map((st) => (
              <div
                key={st.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
              >
                <span className="inline-block rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                  {st.num}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{st.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="phishing-response-guide" />
    </div>
  );
};

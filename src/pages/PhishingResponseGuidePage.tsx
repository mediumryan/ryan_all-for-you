import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const PhishingResponseGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="스미싱·보이스피싱 구별법 & 골든타임 대처" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              DIGITAL SECURITY &amp; PHISHING RESPONSE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              스미싱·보이스피싱 구별법 &amp; 골든타임 대처 순서
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              “나는 절대 안 속아”라고 자신하던 사람도 막상 지인의 이름이나 실제 택배사·공공기관 문구가 찍힌 문자를 받으면 순간적으로 방심하기 쉽습니다. 요즘 피싱 범죄는 개인정보 유출 데이터를 바탕으로 피해자의 이름과 직장, 가족 관계까지 언급하며 심리적으로 몰아붙입니다. 사기 수법을 미리 알아두는 것만큼이나, 실수로 링크를 눌렀을 때 피해를 막는 골든타임 대처 순서를 몸에 익혀 두는 것이 중요합니다.
            </p>
          </header>
        </div>

        {/* 섹션 1: 왜 당할 수밖에 없을까 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 요즘 스미싱·보이스피싱이 무서운 이유: ‘정교한 일상 침투’
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            과거의 보이스피싱이 어눌한 말투로 “서울중앙지검입니다”라고 전화를 거는 수준이었다면, 최근의 스미싱과 피싱은 우리의 일상적인 불안과 기대 심리를 정확히 파고듭니다. 실제로 온라인 쇼핑이 잦은 직장인에게는 “주소지 불일치로 택배가 반송 예정입니다”라는 문자가 날아오고, 연말이나 명절 즈음에는 지인 번호로 모바일 청첩장이나 부고장 링크가 도착합니다. 최근에는 건강검진 결과 통지서나 교통범칙금 고지서, 카드 해외 결제 승인 문자를 사칭해 당황한 틈을 타 링크 클릭을 유도하는 사례가 급증하고 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            더 교묘한 수법은 ‘가족·지인 사칭 메신저 피싱’과 ‘기관 사칭 원격제어’입니다. 예를 들어 자녀를 사칭해 “엄마, 폰 액정이 깨져서 수리 맡겼는데 보험 청구 때문에 신분증 사진이랑 인증번호 좀 보내줘”라고 접근한 뒤, 화면 공유나 원격 제어 앱(팀뷰어, 애니데스크 등)을 설치하게 만드는 식입니다. 만약 문자나 메신저에 포함된 링크를 눌렀을 때 공식 앱스토어(플레이스토어·앱스토어)가 아닌 웹페이지에서 <code>.apk</code> 확장자 파일이 다운로드되거나, “보안 강화를 위해 원격 지원 앱을 깔아달라”는 요구가 나온다면 100% 사기라고 보셔도 됩니다.
          </p>
        </section>

        {/* 섹션 2: 흔한 착각과 구별법 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. “링크만 눌렀는데 털릴까?” 흔한 오해와 구별 기준
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            많은 분들이 스미싱 문자의 인터넷 주소를 실수로 한 번 누르기만 해도 곧바로 계좌에서 돈이 빠져나간다고 걱정합니다. 다행히 단순 클릭만으로 즉시 해킹이 완료되는 경우는 드뭅니다. 대부분의 피해는 링크를 누른 뒤 나타나는 가짜 페이지에 이름·주민등록번호·계좌 비밀번호를 직접 입력하거나, 화면에 뜨는 설치 파일을 눌러 악성 앱이 스마트폰에 깔렸을 때 발생합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            다만 악성 앱이 한 번 설치되면 상황은 완전히 달라집니다. 악성 앱은 스마트폰의 문자 수신 권한과 통화 가로채기 권한을 탈취해, 피해자가 112나 금융감독원, 은행 대표번호로 전화를 걸어도 사기범의 콜센터로 연결해 버립니다(일명 ‘전화 가로채기’). 또한 금융 앱에서 오는 본인인증 문자(SMS)를 사기범이 몰래 가로채 피해자 명의로 알뜰폰을 개통하고 비대면 대출까지 실행할 수 있습니다. 따라서 의심스러운 문자를 받았다면 절대 링크를 통해 확인하지 말고, 해당 택배사 앱이나 정부24·국민건강보험공단 공식 앱을 직접 열어 사실 여부를 확인하는 습관이 필요합니다.
          </p>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-rose-900 dark:text-rose-200">
              🚨 이 4가지 요구가 나오면 즉시 통화·대화를 끊으세요
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ① 검찰·경찰·금감원이라며 “자산 보호를 위해 안전 계좌로 이체하라”고 요구할 때 / ② 저금리 대환대출을 미끼로 기존 대출 상환 또는 선입금을 요구할 때 / ③ 공식 스토어가 아닌 링크로 앱(<code>.apk</code>) 설치나 원격제어 앱 설치를 유도할 때 / ④ 가족·지인이 급한 일이라며 신분증 사진과 계좌 비밀번호, 인증번호를 요구할 때.
            </p>
          </div>
        </section>

        {/* 섹션 3: 골든타임 4단계 대처 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 이미 눌렀거나 설치가 의심될 때: 피해 막는 골든타임 4단계
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            만약 실수로 악성 앱을 설치했거나 신분증 사진·계좌 정보를 넘겨버렸다면, 당황해서 스마트폰을 껐다 켰다 하는 사이 피해가 커질 수 있습니다. 아래 4단계 순서대로 차분하고 빠르게 움직여야 추가 탈취와 비대면 대출 피해를 막을 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>1단계는 네트워크 즉시 차단입니다.</strong> 악성 앱이 외부 서버와 통신하거나 문자를 가로채지 못하도록 스마트폰 상단 알림창을 내려 곧바로 ‘비행기 탑승 모드’를 켜거나 와이파이·모바일 데이터를 모두 끄세요. 이때 신고나 계좌 정지 전화를 감염된 폰으로 걸면 전화 가로채기를 당할 수 있으므로, 반드시 가족의 휴대폰이나 집 전화, PC를 이용해야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>2단계는 계좌 일괄지급정지 및 여신거래 안심차단 신청입니다.</strong> 다른 기기나 PC를 이용해 금융결제원 ‘계좌정보통합관리서비스(어카운트인포)’ 또는 거래 중인 은행 고객센터에 연락해 내 명의의 모든 계좌를 일괄 지급정지하세요. 이와 함께 주거래 은행 앱이나 영업점을 통해 ‘여신거래 안심차단’을 신청해 두면 사기범이 내 명의로 신규 대출이나 신용카드 발급을 진행하는 것을 원천 봉쇄할 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>3단계는 명의도용 알뜰폰 개통 차단입니다.</strong> 한국정보통신진흥협회(KAIT)가 운영하는 ‘엠세이퍼(명의도용방지서비스)’ 홈페이지나 카카오뱅크·토스·PASS 앱 내 명의도용 방지 메뉴에서 ‘가입제한 서비스’를 설정하세요. 내 명의로 몰래 대포폰이 개통되는 것을 막는 가장 확실한 방패입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>4단계는 경찰(112)·금감원(1332) 신고와 기기 초기화입니다.</strong> 이미 금전이 이체됐다면 이체 확인증과 통화·문자 내역을 확보해 경찰서에 ‘사건사고사실확인원’을 발급받아 은행에 제출해야 피해금 환급 절차를 밟을 수 있습니다. 마지막으로 감염된 스마트폰은 중요한 사진만 PC로 옮긴 뒤(앱 백업 금지) 서비스센터를 방문하거나 공장 초기화를 진행해 악성 코드를 완전히 제거해야 합니다.
          </p>
        </section>

        {/* 섹션 4: 마무리 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            💡 평소 미리 켜두면 좋은 예방 습관
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-7">
            피해가 터진 뒤 수습하는 것보다 미리 안전장치를 걸어두는 편이 훨씬 수월합니다. 부모님이나 어르신 스마트폰에는 ‘출처를 알 수 없는 앱 설치’ 권한을 꺼두고, 모바일 백신과 ‘시티즌코난(경찰청 공식 피싱 탐지 앱)’을 미리 설치해 두세요. 또한 지금 바로 사용하는 은행 앱에서 ‘여신거래 안심차단’과 ‘비대면 계좌개설 안심차단’을 활성화해 두면 설령 신분증 정보가 유출되더라도 대형 금융 사고로 번지는 것을 막을 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="phishing-response-guide" />
    </div>
  );
};

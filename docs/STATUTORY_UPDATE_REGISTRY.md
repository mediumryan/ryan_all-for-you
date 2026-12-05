# 📋 법령·세율·정부고시 정기 업데이트 레지스트리 (Statutory Update Registry)

> **All For You (`afyneed.com`) 유지보수 관리 가이드**  
> 본 문서는 대한민국 법령, 시행령, 고용노동부·국세청·국방부·과기정통부 고시 등에 의해 **정기적(3~6개월 또는 연간)으로 수치 변경이 발생하는 툴과 관련 소스 코드 위치**를 체계적으로 정리한 관리 대장입니다.  
> 세법 개정이나 최저임금 발표 시 본 문서를 열람하여 대상 파일을 즉시 최신화할 수 있습니다.

---

## 📅 연간 정기 업데이트 타임라인 (캘린더)

| 시기 | 담당 부처 / 기관 | 주요 변동 대상 | 영향 받는 서비스 (Route) |
|---|---|---|---|
| **매년 1월 1일** | 기획재정부 / 보건복지부 / 고용노동부 | • 최저임금 시행<br>• 4대 보험 요율 변경<br>• 실업급여 상·하한액 조정<br>• 근로소득 간이세액표 개정 | • [급여/실수령액 계산기](/salary-calculator)<br>• [주휴수당/알바시급 계산기](/parttime-calculator)<br>• [실업급여 계산기](/unemployment-calculator) |
| **매년 6~7월** | 과학기술정보통신부 / 국민연금공단 | • 차년도 월력요항(공휴일/대체공휴일) 발표<br>• 국민연금 기준소득월액 상·하한액 고시 (7월 1일 시행) | • [공휴일 & 연휴 캘린더](/holidays)<br>• [급여/실수령액 계산기](/salary-calculator) |
| **매년 8월** | 최저임금위원회 / 고용노동부 | • 차년도 최저임금 심의·확정 고시 (8월 5일경 고시) | • [주휴수당/알바시급 계산기](/parttime-calculator) 사전 반영 |
| **수시 (상·하반기)** | 국방부 / 병무청 | • 군 복무기간 조정, 계급별 진급 기간 및 병사 봉급 인상 | • [군대 전역일 계산기](/military-calculator) |
| **수시 (법률 개정)** | 국회 / 법제처 | • 근로기준법 (연차/퇴직금/주52시간)<br>• 이자제한법 (법정 최고금리 연 20%) | • [연차 계산기](/vacation-calculator)<br>• [퇴직금 계산기](/severance-calculator)<br>• [대출이자 계산기](/loan-calculator) |

---

## 🔍 서비스별 업데이트 대상 상세 명세서

### 1. 급여 & 실수령액 계산기
- **대상 파일**: [`src/pages/SalaryCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/SalaryCalculatorPage.tsx)
- **확인 주기**: 매년 1월 1일 (4대보험 & 세법), 매년 7월 1일 (국민연금 상하한선)
- **공식 출처**: 
  - 국민건강보험공단 요율 공시: [https://www.nhis.or.kr](https://www.nhis.or.kr)
  - 국세청 홈택스 근로소득 간이세액표: [https://www.hometax.go.kr](https://www.hometax.go.kr)
- **핵심 변수 & 현행 기준 (2026)**:
  ```typescript
  // 4대 보험 요율 (근로자 부담분)
  // 국민연금: 4.5% (월 상한액 617만원, 하한액 39만원) -> 매년 7월 변동
  const pensionBase = Math.min(Math.max(taxableIncome, 390000), 6170000);
  const nationalPension = Math.floor(pensionBase * 0.045);

  // 건강보험: 3.545% -> 매년 1월 변동
  const healthInsurance = Math.floor(taxableIncome * 0.03545);

  // 장기요양보험: 건강보험료의 12.95% -> 매년 1월 변동
  const careInsurance = Math.floor(healthInsurance * 0.1295);

  // 고용보험: 0.9%
  const employmentInsurance = Math.floor(taxableIncome * 0.009);

  // 식대 비과세 한도: 월 20만원 (소득세법 제12조)
  const [nonTaxable, setNonTaxable] = useState<number>(200000);
  ```

---

### 2. 2026 실업급여 모의 계산기
- **대상 파일**: [`src/pages/UnemploymentCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/UnemploymentCalculatorPage.tsx)
- **확인 주기**: 매년 1월 1일 (최저임금 연동)
- **공식 출처**: 고용보험 e-고용서비스 [https://www.ei.go.kr](https://www.ei.go.kr)
- **핵심 변수 & 현행 기준 (2026)**:
  ```typescript
  const MINIMUM_HOURLY_WAGE = 10030; // 2026년 최저시급 (원)
  const MAX_DAILY_BENEFIT = 66000;    // 1일 상한액 (고용보험법 시행령)
  
  // 1일 하한액: 최저시급의 80% × 1일 근로시간 (8시간 기준 64,192원)
  const minDailyBenefit = Math.floor(MINIMUM_HOURLY_WAGE * 0.8 * dailyHours);

  // 소정급여일수 매트릭스 (고용보험법 제50조 별표 1)
  // 1년 미만(120일) ~ 10년 이상(240/270일)
  ```

---

### 3. 주휴수당 & 알바 시급 계산기
- **대상 파일**: [`src/pages/ParttimeCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/ParttimeCalculatorPage.tsx)
- **확인 주기**: 매년 8월(결정 고시 확인), 매년 1월 1일(시행 반영)
- **공식 출처**: 고용노동부 최저임금위원회 [https://www.minimumwage.go.kr](https://www.minimumwage.go.kr)
- **핵심 변수 & 현행 기준 (2026)**:
  ```typescript
  const [hourlyWage, setHourlyWage] = useState<number>(10030); // 2026년 법정 최저시급
  
  // 주휴수당 발생 요건: 주 소정근로시간 15시간 이상 (근로기준법 제55조)
  const isEligibleForHolidayPay = weeklyRegularHours >= 15;
  ```

---

### 4. 군대 전역일 & 실시간 복무율 계산기
- **대상 파일**: [`src/pages/MilitaryCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/MilitaryCalculatorPage.tsx)
- **확인 주기**: 6개월 단위 수시 점검 (국방개혁 및 병역법 개정 여부)
- **공식 출처**: 병무청 [https://www.mma.go.kr](https://www.mma.go.kr), 대한민국 국방부 [https://www.mnd.go.kr](https://www.mnd.go.kr)
- **핵심 변수 & 현행 기준 (2026)**:
  ```typescript
  const BRANCHES: Record<MilitaryBranch, BranchConfig> = {
    army: { label: '육군 / 해병대 / 카투사', months: 18, icon: '🪖' },
    navy: { label: '해군 / 해양경찰', months: 20, icon: '⚓' },
    airforce: { label: '공군', months: 21, icon: '✈️' },
    social: { label: '사회복무요원 (공익)', months: 21, icon: '🏢' },
  };

  // 계급별 진급 기준 (육군 기준: 이등병 2개월, 일등병 6개월, 상등병 6개월, 병장 나머지)
  ```

---

### 5. 공휴일 & 황금연휴 캘린더 / 한국 스마트 달력 (공휴일 데이터 공용)
- **대상 파일**: [`src/data/koreanHolidays.ts`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/data/koreanHolidays.ts) ([`HolidaysPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/HolidaysPage.tsx), [`KoreanCalendarPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/KoreanCalendarPage.tsx) 공용 참조)
- **확인 주기**: 매년 6~7월 (과기정통부 월력요항 고시 발표 시 차년도 데이터 추가)
- **공식 출처**: 한국천문연구원 천문우주지식포털 월력요항 [https://astro.kasi.re.kr](https://astro.kasi.re.kr), 관공서의 공휴일에 관한 규정
- **핵심 변수 & 현행 기준**:
  ```typescript
  export const KOREAN_HOLIDAYS_BY_YEAR: Record<number, HolidayItem[]> = {
    2025: [ /* 2025년 공휴일 및 대체공휴일 */ ],
    2026: [ /* 2026년 공휴일 및 대체공휴일 */ ],
    2027: [ /* 2027년 공휴일 및 대체공휴일 */ ],
    // 2027년 6~7월 월력요항 고시 시 2028년 데이터 추가 필요
  };
  ```

---

### 6. 연차 일수 & 수당 계산기
- **대상 파일**: [`src/pages/VacationCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/VacationCalculatorPage.tsx)
- **확인 주기**: 수시 (근로기준법 제60조 개정 여부)
- **공식 출처**: 법제처 국가법령정보센터 (근로기준법) [https://www.law.go.kr](https://www.law.go.kr)
- **규정 기준**:
  - 1년 미만 입사자: 1개월 개근 시 1일 유급휴가 (최대 11일)
  - 1년 이상 근무자: 80% 이상 출근 시 15일 부여
  - 3년 이상 근속자: 최초 1년을 초과하는 계속근로연수 2년마다 1일 가산 (최대 25일 한도)

---

### 7. 퇴직금 & 중도정산 계산기
- **대상 파일**: [`src/pages/SeverancePayCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/SeverancePayCalculatorPage.tsx)
- **확인 주기**: 수시 (근로자퇴직급여 보장법)
- **공식 출처**: 법제처 국가법령정보센터 (근로자퇴직급여 보장법) [https://www.law.go.kr](https://www.law.go.kr)
- **산정 공식**:
  $$\text{퇴직금} = 1\text{일 평균임금} \times 30\text{일} \times \left(\frac{\text{재직일수}}{365}\right)$$
  - 1일 평균임금 = 퇴직 전 3개월간의 임금 총액 ÷ 3개월간의 총 일수
  - 통상임금이 평균임금보다 클 경우 통상임금을 기준으로 산정

---

### 8. 대출 이자 & 상환 스케줄 계산기
- **대상 파일**: [`src/pages/LoanCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/LoanCalculatorPage.tsx)
- **확인 주기**: 연 1회 점검
- **공식 출처**: 금융감독원 [https://www.fss.or.kr](https://www.fss.or.kr), 이자제한법 시행령
- **법정 기준**:
  - 법정 최고금리: 연 20% (이자제한법 제2조 제1항)
  - 상환 방식: 원리금균등, 원금균등, 만기일시상환

---

### 9. BMI 비만도 & 기초대사량 계산기
- **대상 파일**: [`src/pages/BmiCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/BmiCalculatorPage.tsx)
- **확인 주기**: 2~3년 주기 (학회 진료지침 개정 시)
- **공식 출처**: 대한비만학회(KSSO) 비만진료지침 [https://general.kosso.or.kr](https://general.kosso.or.kr)
- **판정 기준 (한국인 기준)**:
  - 저체중: < 18.5
  - 정상: 18.5 ~ 22.9
  - 비만전단계(과체중): 23.0 ~ 24.9
  - 1단계 비만: 25.0 ~ 29.9
  - 2단계 비만: 30.0 ~ 34.9
  - 3단계 고도비만: 35.0 이상

---

### 10. 연말정산 신용카드 vs 체크카드 황금비율 계산기
- **대상 파일**: [`src/pages/YearEndTaxCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/YearEndTaxCalculatorPage.tsx)
- **확인 주기**: 매년 12월~1월 (기획재정부 세법개정안 시행령)
- **공식 출처**: 국세청 홈택스 연말정산 간소화 [https://www.hometax.go.kr](https://www.hometax.go.kr), 조세특례제한법 제126조의2
- **법정 기준**:
  - 공제 문턱: 총급여의 25% 초과 지출분
  - 공제율: 신용카드 15%, 체크카드/현금영수증 30%, 전통시장/대중교통 40%
  - 기본 한도: 총급여 7,000만원 이하 300만원, 초과 250만원

---

### 11. 주택 청약 가점 계산기 (84점 만점)
- **대상 파일**: [`src/pages/HousingSubscriptionPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/HousingSubscriptionPage.tsx)
- **확인 주기**: 수시 점검 (국토교통부 주택공급에 관한 규칙 개정 시)
- **공식 출처**: 한국부동산원 청약홈 [https://www.applyhome.co.kr](https://www.applyhome.co.kr), 국토교통부 주택공급에 관한 규칙 별표1
- **가점 기준**:
  - 무주택 기간: 만 30세 이상 또는 혼인신고일 기준, 최대 32점 (15년 이상)
  - 부양가족 수: 본인 제외 기본 5점 + 1인당 5점, 최대 35점 (6명 이상)
  - 입주자저축 가입기간: 기본 1점 + 매년 1점, 최대 17점 (15년 이상)
  - 총점 84점 만점

---

### 12. 프리랜서 3.3% 원천징수 & 부가세(VAT 10%) 계산기
- **대상 파일**: [`src/pages/TaxVatCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/TaxVatCalculatorPage.tsx)
- **확인 주기**: 매년 1월 1일 (소득세법 및 부가가치세법 개정 시)
- **공식 출처**: 국세청 홈택스 [https://www.hometax.go.kr](https://www.hometax.go.kr), 소득세법·부가가치세법
- **법정 기준**:
  - 사업소득 원천징수: 3.3% (소득세 3.0% + 지방소득세 0.3%)
  - 기타소득 원천징수: 8.8% (필요경비 60% 공제 후 22% 적용 기준)
  - 부가가치세(VAT): 10%

---

### 13. 부동산 복비(중개보수) & 전·월세 전환율 계산기
- **대상 파일**: [`src/pages/RealEstateCalculatorPage.tsx`](file:///Users/ryan/Desktop/Projects/React/all-for-you/src/pages/RealEstateCalculatorPage.tsx)
- **확인 주기**: 수시 점검 (공인중개사법 시행규칙 개정 및 한국은행 기준금리 변동 시)
- **공식 출처**: 국가법령정보센터 [https://www.law.go.kr](https://www.law.go.kr) (공인중개사법 시행규칙 별표1, 주택임대차보호법 시행령 제9조)
- **법정 기준**:
  - 매매 상한요율: 5천만 미만 0.6%(한도 25만) ~ 15억 이상 0.7%
  - 임대차 상한요율: 5천만 미만 0.5%(한도 20만) ~ 15억 이상 0.6%
  - 월세 환산보증금: `보증금 + (월세 × 100)` (단, 5천만원 미만일 경우 `× 70`)
  - 법정 전월세 전환율 상한: 한국은행 기준금리 + 연 2.0%

---

## 🤖 AI 어시스턴트(Antigravity)를 통한 원클릭 갱신 가이드

법령 개정이나 신규 연도가 되었을 때 다음과 같이 요청하면 AI가 본 문서를 읽고 대상 파일들을 자동으로 분석하여 갱신합니다:

```text
"docs/STATUTORY_UPDATE_REGISTRY.md 문서를 참고해서, 
[2027년 최저임금 / 변경된 4대보험 요율 / 공휴일 데이터]를 관련 계산기들에 일괄 반영해줘."
```

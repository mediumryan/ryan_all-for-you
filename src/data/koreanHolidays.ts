export interface HolidayItem {
  date: string; // YYYY-MM-DD
  name: string;
  shortName?: string; // 달력 셀 요약 표기용
  dayOfWeek: string;
  isSubstitute?: boolean;
  vacationTip?: string;
}

const WEEKDAY_NAMES = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

/**
 * 대한민국 법정공휴일 및 대체공휴일 데이터 (우주항공청 월력요항 및 「관공서의 공휴일에 관한 규정」 기준)
 * 매년 6~7월 차년도 월력요항 발표 시 갱신 (docs/STATUTORY_UPDATE_REGISTRY.md 참고)
 */
export const KOREAN_HOLIDAYS_BY_YEAR: Record<number, HolidayItem[]> = {
  2025: [
    { date: '2025-01-01', name: '신정', shortName: '신정', dayOfWeek: '수요일' },
    { date: '2025-01-27', name: '설날 연휴 (임시공휴일)', shortName: '임시', dayOfWeek: '월요일' },
    { date: '2025-01-28', name: '설날 연휴 (전날)', shortName: '설연휴', dayOfWeek: '화요일' },
    { date: '2025-01-29', name: '설날', shortName: '설날', dayOfWeek: '수요일' },
    { date: '2025-01-30', name: '설날 연휴 (다음날)', shortName: '설연휴', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 최대 9일 연휴' },
    { date: '2025-03-01', name: '삼일절', shortName: '삼일절', dayOfWeek: '토요일' },
    { date: '2025-03-03', name: '삼일절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴' },
    { date: '2025-05-05', name: '어린이날 · 부처님오신날', shortName: '어린이', dayOfWeek: '월요일' },
    { date: '2025-05-06', name: '부처님오신날 대체공휴일', shortName: '대체', dayOfWeek: '화요일', isSubstitute: true, vacationTip: '4일 연속 연휴' },
    { date: '2025-06-03', name: '제21대 대통령 선거', shortName: '선거일', dayOfWeek: '화요일' },
    { date: '2025-06-06', name: '현충일', shortName: '현충일', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
    { date: '2025-08-15', name: '광복절', shortName: '광복절', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
    { date: '2025-10-03', name: '개천절', shortName: '개천절', dayOfWeek: '금요일' },
    { date: '2025-10-05', name: '추석 연휴 (전날)', shortName: '추석연', dayOfWeek: '일요일' },
    { date: '2025-10-06', name: '추석', shortName: '추석', dayOfWeek: '월요일' },
    { date: '2025-10-07', name: '추석 연휴 (다음날)', shortName: '추석연', dayOfWeek: '화요일' },
    { date: '2025-10-08', name: '추석 대체공휴일', shortName: '대체', dayOfWeek: '수요일', isSubstitute: true },
    { date: '2025-10-09', name: '한글날', shortName: '한글날', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 최장 10일 황금연휴' },
    { date: '2025-12-25', name: '성탄절', shortName: '성탄절', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 4일 연휴' },
  ],
  2026: [
    { date: '2026-01-01', name: '신정', shortName: '신정', dayOfWeek: '목요일', vacationTip: '1월 2일(금) 연차 사용 시 4일 연휴' },
    { date: '2026-02-16', name: '설날 연휴 (전날)', shortName: '설연휴', dayOfWeek: '월요일' },
    { date: '2026-02-17', name: '설날', shortName: '설날', dayOfWeek: '화요일' },
    { date: '2026-02-18', name: '설날 연휴 (다음날)', shortName: '설연휴', dayOfWeek: '수요일', vacationTip: '목/금 연차 시 최대 9일 황금연휴' },
    { date: '2026-03-01', name: '삼일절', shortName: '삼일절', dayOfWeek: '일요일' },
    { date: '2026-03-02', name: '삼일절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴' },
    { date: '2026-05-01', name: '노동절', shortName: '노동절', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴 (5/1~5/3)' },
    { date: '2026-05-05', name: '어린이날', shortName: '어린이', dayOfWeek: '화요일', vacationTip: '5월 4일(월) 연차 시 노동절(5/1)부터 5일 연휴' },
    { date: '2026-05-24', name: '부처님오신날', shortName: '석탄일', dayOfWeek: '일요일' },
    { date: '2026-05-25', name: '부처님오신날 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2026-06-03', name: '제9회 전국동시지방선거', shortName: '선거일', dayOfWeek: '수요일' },
    { date: '2026-06-06', name: '현충일', shortName: '현충일', dayOfWeek: '토요일' },
    { date: '2026-07-17', name: '제헌절', shortName: '제헌절', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴 (7/17~7/19)' },
    { date: '2026-08-15', name: '광복절', shortName: '광복절', dayOfWeek: '토요일' },
    { date: '2026-08-17', name: '광복절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴' },
    { date: '2026-09-24', name: '추석 연휴 (전날)', shortName: '추석연', dayOfWeek: '목요일' },
    { date: '2026-09-25', name: '추석', shortName: '추석', dayOfWeek: '금요일' },
    { date: '2026-09-26', name: '추석 연휴 (다음날)', shortName: '추석연', dayOfWeek: '토요일', vacationTip: '연휴가 토요일에 끝나 대체공휴일 없음 (9/28 정상 근무)' },
    { date: '2026-10-03', name: '개천절', shortName: '개천절', dayOfWeek: '토요일' },
    { date: '2026-10-05', name: '개천절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2026-10-09', name: '한글날', shortName: '한글날', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
    { date: '2026-12-25', name: '성탄절', shortName: '성탄절', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
  ],
  2027: [
    { date: '2027-01-01', name: '신정', shortName: '신정', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
    { date: '2027-02-06', name: '설날 연휴 (전날)', shortName: '설연휴', dayOfWeek: '토요일' },
    { date: '2027-02-07', name: '설날', shortName: '설날', dayOfWeek: '일요일' },
    { date: '2027-02-08', name: '설날 연휴 (다음날)', shortName: '설연휴', dayOfWeek: '월요일' },
    { date: '2027-02-09', name: '설날 대체공휴일', shortName: '대체', dayOfWeek: '화요일', isSubstitute: true, vacationTip: '설 연휴 4일 (2/6~2/9)' },
    { date: '2027-03-01', name: '삼일절', shortName: '삼일절', dayOfWeek: '월요일', vacationTip: '3일 연속 연휴' },
    { date: '2027-05-01', name: '노동절', shortName: '노동절', dayOfWeek: '토요일', vacationTip: '5/3(월) 대체공휴일과 이어 3일 연휴' },
    { date: '2027-05-03', name: '노동절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴 (5/1~5/3)' },
    { date: '2027-05-05', name: '어린이날', shortName: '어린이', dayOfWeek: '수요일', vacationTip: '5월 4일(화) 연차 시 5월 1일~5일 5일 연휴' },
    { date: '2027-05-13', name: '부처님오신날', shortName: '석탄일', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 4일 연휴' },
    { date: '2027-06-06', name: '현충일', shortName: '현충일', dayOfWeek: '일요일' },
    { date: '2027-07-17', name: '제헌절', shortName: '제헌절', dayOfWeek: '토요일', vacationTip: '7/19(월) 대체공휴일과 이어 3일 연휴' },
    { date: '2027-07-19', name: '제헌절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴 (7/17~7/19)' },
    { date: '2027-08-15', name: '광복절', shortName: '광복절', dayOfWeek: '일요일' },
    { date: '2027-08-16', name: '광복절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2027-09-14', name: '추석 연휴 (전날)', shortName: '추석연', dayOfWeek: '화요일' },
    { date: '2027-09-15', name: '추석', shortName: '추석', dayOfWeek: '수요일' },
    { date: '2027-09-16', name: '추석 연휴 (다음날)', shortName: '추석연', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 6일 연휴' },
    { date: '2027-10-03', name: '개천절', shortName: '개천절', dayOfWeek: '일요일' },
    { date: '2027-10-04', name: '개천절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2027-10-09', name: '한글날', shortName: '한글날', dayOfWeek: '토요일' },
    { date: '2027-10-11', name: '한글날 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2027-12-25', name: '성탄절', shortName: '성탄절', dayOfWeek: '토요일' },
    { date: '2027-12-27', name: '성탄절 대체공휴일', shortName: '대체', dayOfWeek: '월요일', isSubstitute: true },
  ],
};

export function formatDateKey(year: number, monthIndexZeroBased: number, day: number): string {
  const m = String(monthIndexZeroBased + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function getWeekdayName(year: number, monthIndexZeroBased: number, day: number): string {
  const date = new Date(year, monthIndexZeroBased, day);
  return WEEKDAY_NAMES[date.getDay()];
}

export function getHolidayMapForYear(year: number): Map<string, HolidayItem> {
  const list = KOREAN_HOLIDAYS_BY_YEAR[year] ?? [];
  const map = new Map<string, HolidayItem>();
  for (const item of list) {
    map.set(item.date, item);
  }
  return map;
}

export function getAllHolidaysMap(): Map<string, HolidayItem> {
  const map = new Map<string, HolidayItem>();
  for (const list of Object.values(KOREAN_HOLIDAYS_BY_YEAR)) {
    for (const item of list) {
      map.set(item.date, item);
    }
  }
  return map;
}

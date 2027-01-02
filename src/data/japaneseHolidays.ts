/**
 * 日本の「国民の祝日」「振替休日」「国民の休日」算出ユーティリティ
 * 内閣府「国民の祝日について」の規則に基づき、年ごとの祝日一覧を生成する。
 */

export interface JapaneseHoliday {
  dateStr: string; // YYYY-MM-DD
  month: number;
  day: number;
  weekday: number; // 0:日 .. 6:土
  name: string;
  kind: 'shukujitsu' | 'furikae' | 'kokumin';
}

const WEEKDAY_JA = ['日', '月', '火', '水', '木', '金', '土'];

export function formatDateStr(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function getWeekdayLabel(weekday: number): string {
  return WEEKDAY_JA[weekday] ?? '';
}

/** 第N月曜日の日付(day)を返す */
function getNthMonday(year: number, month: number, nth: number): number {
  const firstDayWeekday = new Date(year, month - 1, 1).getDay();
  const offsetToMonday = (1 - firstDayWeekday + 7) % 7;
  return 1 + offsetToMonday + (nth - 1) * 7;
}

/** 春分の日（1980〜2099年対応の略算式） */
function getVernalEquinoxDay(year: number): number {
  return Math.floor(20.8431 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
}

/** 秋分の日（1980〜2099年対応の略算式） */
function getAutumnalEquinoxDay(year: number): number {
  return Math.floor(23.2488 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
}

/** 指定年の国民の祝日・振替休日・国民の休日を日付順で返す */
export function getJapaneseHolidays(year: number): JapaneseHoliday[] {
  const holidayMap = new Map<string, JapaneseHoliday>();

  const addHoliday = (month: number, day: number, name: string, kind: JapaneseHoliday['kind']) => {
    const dateStr = formatDateStr(year, month, day);
    const weekday = new Date(year, month - 1, day).getDay();
    holidayMap.set(dateStr, { dateStr, month, day, weekday, name, kind });
  };

  // 1. 固定祝日・ハッピーマンデー・春分/秋分
  addHoliday(1, 1, '元日', 'shukujitsu');
  addHoliday(1, getNthMonday(year, 1, 2), '成人の日', 'shukujitsu');
  addHoliday(2, 11, '建国記念の日', 'shukujitsu');
  addHoliday(2, 23, '天皇誕生日', 'shukujitsu');
  addHoliday(3, getVernalEquinoxDay(year), '春分の日', 'shukujitsu');
  addHoliday(4, 29, '昭和の日', 'shukujitsu');
  addHoliday(5, 3, '憲法記念日', 'shukujitsu');
  addHoliday(5, 4, 'みどりの日', 'shukujitsu');
  addHoliday(5, 5, 'こどもの日', 'shukujitsu');
  addHoliday(7, getNthMonday(year, 7, 3), '海の日', 'shukujitsu');
  addHoliday(8, 11, '山の日', 'shukujitsu');
  addHoliday(9, getNthMonday(year, 9, 3), '敬老の日', 'shukujitsu');
  addHoliday(9, getAutumnalEquinoxDay(year), '秋分の日', 'shukujitsu');
  addHoliday(10, getNthMonday(year, 10, 2), 'スポーツの日', 'shukujitsu');
  addHoliday(11, 3, '文化の日', 'shukujitsu');
  addHoliday(11, 23, '勤労感謝の日', 'shukujitsu');

  // 2. 振替休日（祝日が日曜日にあたるとき、その日後において最も近い国民の祝日でない日）
  const baseHolidays = Array.from(holidayMap.values());
  for (const h of baseHolidays) {
    if (h.weekday === 0) {
      const nextDate = new Date(year, h.month - 1, h.day + 1);
      while (holidayMap.has(formatDateStr(nextDate.getFullYear(), nextDate.getMonth() + 1, nextDate.getDate()))) {
        nextDate.setDate(nextDate.getDate() + 1);
      }
      if (nextDate.getFullYear() === year) {
        addHoliday(nextDate.getMonth() + 1, nextDate.getDate(), '振替休日', 'furikae');
      }
    }
  }

  // 3. 国民の休日（前日と翌日がともに国民の祝日である平日）
  for (let m = 1; m <= 12; m++) {
    const daysInMonth = new Date(year, m, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
      const curStr = formatDateStr(year, m, d);
      const curWeekday = new Date(year, m - 1, d).getDay();
      if (curWeekday === 0 || holidayMap.has(curStr)) continue;

      const prev = new Date(year, m - 1, d - 1);
      const next = new Date(year, m - 1, d + 1);
      const prevH = holidayMap.get(formatDateStr(prev.getFullYear(), prev.getMonth() + 1, prev.getDate()));
      const nextH = holidayMap.get(formatDateStr(next.getFullYear(), next.getMonth() + 1, next.getDate()));
      if (prevH?.kind === 'shukujitsu' && nextH?.kind === 'shukujitsu') {
        addHoliday(m, d, '国民の休日', 'kokumin');
      }
    }
  }

  return Array.from(holidayMap.values()).sort((a, b) => a.dateStr.localeCompare(b.dateStr));
}

export interface LongWeekendInfo {
  title: string;
  startStr: string;
  endStr: string;
  days: number;
}

/** 土日・祝日がつながる3連休以上の期間を抽出する */
export function getJapaneseLongWeekends(year: number): LongWeekendInfo[] {
  const holidaySet = new Set(getJapaneseHolidays(year).map((h) => h.dateStr));
  const results: LongWeekendInfo[] = [];

  let streakStart: Date | null = null;
  let streakDays = 0;

  const isOff = (dt: Date) => {
    const w = dt.getDay();
    const s = formatDateStr(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
    return w === 0 || w === 6 || holidaySet.has(s);
  };

  const endOfYear = new Date(year, 11, 31);
  for (let dt = new Date(year, 0, 1); dt <= endOfYear; dt.setDate(dt.getDate() + 1)) {
    if (isOff(dt)) {
      if (!streakStart) streakStart = new Date(dt);
      streakDays++;
    } else {
      if (streakStart && streakDays >= 3) {
        const endDt = new Date(dt);
        endDt.setDate(endDt.getDate() - 1);
        results.push({
          title: `${streakDays}連休`,
          startStr: `${streakStart.getMonth() + 1}/${streakStart.getDate()}(${getWeekdayLabel(streakStart.getDay())})`,
          endStr: `${endDt.getMonth() + 1}/${endDt.getDate()}(${getWeekdayLabel(endDt.getDay())})`,
          days: streakDays,
        });
      }
      streakStart = null;
      streakDays = 0;
    }
  }

  if (streakStart && streakDays >= 3) {
    results.push({
      title: `${streakDays}連休`,
      startStr: `${streakStart.getMonth() + 1}/${streakStart.getDate()}(${getWeekdayLabel(streakStart.getDay())})`,
      endStr: `12/31(${getWeekdayLabel(endOfYear.getDay())})`,
      days: streakDays,
    });
  }

  return results;
}

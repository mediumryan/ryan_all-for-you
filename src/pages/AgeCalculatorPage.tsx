import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

const ZODIAC_ANIMALS = [
  { name: '원숭이띠', icon: '🐵' },
  { name: '닭띠', icon: '🐔' },
  { name: '개띠', icon: '🐶' },
  { name: '돼지띠', icon: '🐷' },
  { name: '쥐띠', icon: '🐭' },
  { name: '소띠', icon: '🐮' },
  { name: '호랑이띠', icon: '🐯' },
  { name: '토끼띠', icon: '🐰' },
  { name: '용띠', icon: '🐲' },
  { name: '뱀띠', icon: '🐍' },
  { name: '말띠', icon: '🐴' },
  { name: '양띠', icon: '🐑' },
];

const CONSTELLATIONS = [
  { name: '염소자리', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, icon: '♑' },
  { name: '물병자리', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, icon: '♒' },
  { name: '물고기자리', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, icon: '♓' },
  { name: '양자리', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, icon: '♈' },
  { name: '황소자리', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, icon: '♉' },
  { name: '쌍둥이자리', startMonth: 5, startDay: 21, endMonth: 6, endDay: 21, icon: '♊' },
  { name: '게자리', startMonth: 6, startDay: 22, endMonth: 7, endDay: 22, icon: '♋' },
  { name: '사자자리', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, icon: '♌' },
  { name: '처녀자리', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, icon: '♍' },
  { name: '천칭자리', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, icon: '♎' },
  { name: '전갈자리', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, icon: '♏' },
  { name: '사수자리', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, icon: '♐' },
];

export const AgeCalculatorPage = () => {
  const [birthDateStr, setBirthDateStr] = useState('2000-01-01');
  const [refDateStr, setRefDateStr] = useState(() => new Date().toISOString().split('T')[0]);

  const birthDate = new Date(birthDateStr);
  const refDate = new Date(refDateStr);

  // 총 살아온 일수
  const diffTime = Math.max(0, refDate.getTime() - birthDate.getTime());
  const livedDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  // 만 나이 계산
  let manAge = refDate.getFullYear() - birthDate.getFullYear();
  const monthDiff = refDate.getMonth() - birthDate.getMonth();
  const dayDiff = refDate.getDate() - birthDate.getDate();

  const isBirthdayPassed = monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0);
  if (!isBirthdayPassed) {
    manAge -= 1;
  }
  manAge = Math.max(0, manAge);

  // 연 나이: 기준연도 - 출생연도
  const yeonAge = Math.max(0, refDate.getFullYear() - birthDate.getFullYear());

  // 다음 생일까지 남은 D-Day
  const thisYearBirthday = new Date(refDate.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (thisYearBirthday < refDate) {
    thisYearBirthday.setFullYear(refDate.getFullYear() + 1);
  }
  const nextBirthdayDiff = Math.ceil(
    (thisYearBirthday.getTime() - refDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  // 12간지(띠): year % 12 (원숭이띠가 0)
  const zodiac = ZODIAC_ANIMALS[birthDate.getFullYear() % 12];

  // 별자리 계산
  const birthMonth = birthDate.getMonth() + 1;
  const birthDay = birthDate.getDate();

  const constellation =
    CONSTELLATIONS.find((c) => {
      if (c.startMonth === 12 && birthMonth === 12 && birthDay >= 22) return true;
      if (c.startMonth === 12 && birthMonth === 1 && birthDay <= 19) return true;
      if (birthMonth === c.startMonth && birthDay >= c.startDay) return true;
      if (birthMonth === c.endMonth && birthDay <= c.endDay) return true;
      return false;
    }) || CONSTELLATIONS[0];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
            LEGAL AGE & ZODIAC CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            만 나이 & 띠/별자리 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            대한민국 「만 나이 통일법」 기준 정확한 법적 만 나이와 띠, 별자리, 다음 생일 D-Day를 확인하세요.
          </p>
        </div>

        {/* 날짜 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              생년월일
            </label>
            <input
              type="date"
              value={birthDateStr}
              onChange={(e) => setBirthDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              계산 기준일
            </label>
            <input
              type="date"
              value={refDateStr}
              onChange={(e) => setRefDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-700 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold">
                법적 만 나이 (공식 행정 기준)
              </span>
              <div className="mt-1 font-mono text-4xl sm:text-5xl font-black text-amber-300">
                만 {manAge}
                <span className="text-xl font-normal text-rose-100 ml-1">세</span>
              </div>
              <div className="text-xs text-rose-200 mt-1">
                {isBirthdayPassed ? '올해 생일 지남' : '올해 생일 아직 안 지남'}
              </div>
            </div>

            <div className="sm:border-l sm:border-rose-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold">
                연 나이 & 살아온 일수
              </span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold">
                {yeonAge}세
              </div>
              <div className="text-xs text-rose-200 mt-1">
                태어난 지 <span className="font-bold text-white">{livedDays.toLocaleString()}</span>일째
              </div>
            </div>

            <div className="sm:border-l sm:border-rose-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold">
                다음 생일까지
              </span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-white">
                {nextBirthdayDiff === 0 ? '오늘 생일입니다! 🎉' : `D-${nextBirthdayDiff}`}
              </div>
              <div className="text-xs text-rose-200 mt-1">
                다음 생일: {thisYearBirthday.toLocaleDateString('ko-KR')}
              </div>
            </div>
          </div>
        </div>

        {/* 띠 & 별자리 카드 */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-4xl">{zodiac.icon}</div>
            <div>
              <div className="text-xs text-slate-500">12간지 동물 띠</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">
                {zodiac.name} ({birthDate.getFullYear()}년생)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-4xl">{constellation.icon}</div>
            <div>
              <div className="text-xs text-slate-500">황도 12궁 서양 별자리</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white">
                {constellation.name}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="만 나이 계산기 하단 배너" />

      {/* SEO & 법률 설명 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 대한민국 「만 나이 통일법」 안내
        </h2>
        <p>
          2023년 6월 28일부터 시행된 행정기본법 및 민법 개정에 따라 모든 공문서, 계약서, 법령상의 나이는 원칙적으로
          {' '}<strong>'만 나이'</strong>로 통일되었습니다.
        </p>
        <p>
          출생일 기준 0세로 시작하여 매년 생일에 1세씩 증가하는 계산법이며, 초등학교 입학 연령, 병역 판정 검사 등 일부
          법률에 한해 연 나이(현재연도 - 출생연도)가 예외적으로 적용됩니다.
        </p>
      </article>
    </div>
  );
};

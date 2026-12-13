import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type Gender = 'male' | 'female';
type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active';

export const BmiCalculatorPage = () => {
  const [gender, setGender] = useState<Gender>('male');
  const [age, setAge] = useState<number>(28);
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(70);
  const [activity, setActivity] = useState<ActivityLevel>('moderate');

  // BMI 계산: 체중(kg) / (키(m) * 키(m))
  const heightInMeters = height / 100;
  const bmi = heightInMeters > 0 ? Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10 : 0;

  // 대한비만학회 기준 판정
  const getBmiStatus = (val: number) => {
    if (val < 18.5) return { label: '저체중', color: 'text-blue-500', bg: 'bg-blue-50 border-blue-200 dark:bg-blue-950/40', percent: 15 };
    if (val < 23.0) return { label: '정상 체중', color: 'text-emerald-500', bg: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40', percent: 45 };
    if (val < 25.0) return { label: '비만 전단계 (과체중)', color: 'text-amber-500', bg: 'bg-amber-50 border-amber-200 dark:bg-amber-950/40', percent: 70 };
    if (val < 30.0) return { label: '1단계 비만', color: 'text-orange-500', bg: 'bg-orange-50 border-orange-200 dark:bg-orange-950/40', percent: 85 };
    return { label: '2단계 고도 비만', color: 'text-rose-500', bg: 'bg-rose-50 border-rose-200 dark:bg-rose-950/40', percent: 98 };
  };

  const bmiStatus = getBmiStatus(bmi);

  // 미플린-세인트 지어 공식 (Mifflin-St Jeor) 기초대사량(BMR) 계산
  let bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161));
  bmr = Math.max(0, bmr);

  // 활동대사량(TDEE) 승수
  const activityMultipliers: Record<ActivityLevel, number> = {
    sedentary: 1.2, // 좌식 생활 (운동 거의 안 함)
    light: 1.375, // 가벼운 활동 (주 1~3회)
    moderate: 1.55, // 보통 활동 (주 3~5회)
    active: 1.725, // 적극적 활동 (주 6~7회)
  };

  const tdee = Math.round(bmr * activityMultipliers[activity]);
  // 다이어트 권장 칼로리 (TDEE - 500 kcal)
  const dietCalorie = Math.max(bmr, tdee - 500);

  // 표준 체중 계산 (브로카 변법)
  const standardWeight = Math.round((height - 100) * (gender === 'male' ? 0.9 : 0.85) * 10) / 10;
  const weightDiff = Math.round((weight - standardWeight) * 10) / 10;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            HEALTH & CALORIE CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            BMI 비만도 & 기초대사량(BMR) 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            대한비만학회 기준 체질량지수(BMI), 표준체중, 기초대사량 및 하루 유지 칼로리(TDEE)를 실시간 산출합니다.
          </p>
        </div>

        {/* 신체 정보 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* 성별 선택 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">성별</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGender('male')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  gender === 'male'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                남성
              </button>
              <button
                type="button"
                onClick={() => setGender('female')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  gender === 'female'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                여성
              </button>
            </div>
          </div>

          {/* 나이 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">나이 (만 나이)</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          {/* 키 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">신장 (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          {/* 체중 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">체중 (kg)</label>
            <input
              type="number"
              step={0.5}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          {/* 활동 수준 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">평소 활동량</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value as ActivityLevel)}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="sedentary">좌식 생활 (운동 거의 안 함)</option>
              <option value="light">가벼운 활동 (주 1~3회 운동)</option>
              <option value="moderate">보통 활동 (주 3~5회 운동)</option>
              <option value="active">적극적 활동 (주 6~7회 운동)</option>
            </select>
          </div>
        </div>

        {/* 결과 카드 대시보드 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. BMI 체질량지수 카드 */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-100 font-semibold">
                체질량지수 (BMI)
              </span>
              <div className="mt-2 font-mono text-4xl sm:text-5xl font-black text-amber-300">
                {bmi} <span className="text-xl font-normal text-white">kg/㎡</span>
              </div>
              <div className="mt-2 text-sm font-bold text-white">
                판정: <span className="underline">{bmiStatus.label}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-emerald-400/30 pt-3 text-xs text-emerald-100">
              한국 표준 체중: <strong>{standardWeight} kg</strong> ({weightDiff > 0 ? `+${weightDiff}kg 초과` : `${weightDiff}kg`})
            </div>
          </div>

          {/* 2. 기초대사량 (BMR) 카드 */}
          <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase text-slate-500">
                기초대사량 (BMR)
              </span>
              <div className="mt-2 font-mono text-3xl sm:text-4xl font-black text-slate-800 dark:text-slate-100">
                {bmr.toLocaleString()} <span className="text-base font-normal text-slate-500">kcal</span>
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                숨만 쉬어도 생명 유지를 위해 신체가 24시간 동안 기본적으로 소비하는 최소 에너지량입니다.
              </p>
            </div>

            <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:text-slate-400 dark:border-slate-700">
              미플린-세인트 지어 공식 기반
            </div>
          </div>

          {/* 3. 일일 총 소비 칼로리 (TDEE) & 다이어트 가이드 */}
          <div className="rounded-2xl bg-slate-50 p-6 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">
                하루 유지 칼로리 (TDEE)
              </span>
              <div className="mt-2 font-mono text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400">
                {tdee.toLocaleString()} <span className="text-base font-normal text-slate-500">kcal</span>
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                현재 체중을 변함없이 유지하기 위해 하루에 섭취해야 하는 총 열량입니다.
              </p>
            </div>

            <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-600 dark:text-slate-400 dark:border-slate-700 font-medium">
              💡 건강 감량 권장 섭취량: <strong>{dietCalorie.toLocaleString()} kcal</strong>
            </div>
          </div>
        </div>

        {/* 비만도 기준 안내 테이블 */}
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <table className="w-full text-left">
            <thead className="bg-slate-50 uppercase text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">분류</th>
                <th className="px-4 py-3">BMI 범위</th>
                <th className="px-4 py-3">비고 (대한비만학회 진단 기준)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr className={bmi < 18.5 ? 'bg-blue-50/60 dark:bg-blue-950/40 font-bold' : ''}>
                <td className="px-4 py-2.5">저체중</td>
                <td className="px-4 py-2.5 font-mono">18.5 미만</td>
                <td className="px-4 py-2.5">영양 공급 및 근육량 증량 권장</td>
              </tr>
              <tr className={bmi >= 18.5 && bmi < 23.0 ? 'bg-emerald-50/60 dark:bg-emerald-950/40 font-bold' : ''}>
                <td className="px-4 py-2.5">정상 체중</td>
                <td className="px-4 py-2.5 font-mono">18.5 ~ 22.9</td>
                <td className="px-4 py-2.5">가장 건강한 표준 체중 구간</td>
              </tr>
              <tr className={bmi >= 23.0 && bmi < 25.0 ? 'bg-amber-50/60 dark:bg-amber-950/40 font-bold' : ''}>
                <td className="px-4 py-2.5">비만 전단계 (과체중)</td>
                <td className="px-4 py-2.5 font-mono">23.0 ~ 24.9</td>
                <td className="px-4 py-2.5">식단 조절 및 유산소 운동 권장</td>
              </tr>
              <tr className={bmi >= 25.0 && bmi < 30.0 ? 'bg-orange-50/60 dark:bg-orange-950/40 font-bold' : ''}>
                <td className="px-4 py-2.5">1단계 비만</td>
                <td className="px-4 py-2.5 font-mono">25.0 ~ 29.9</td>
                <td className="px-4 py-2.5">체중 감량 목표 설정 필요</td>
              </tr>
              <tr className={bmi >= 30.0 ? 'bg-rose-50/60 dark:bg-rose-950/40 font-bold' : ''}>
                <td className="px-4 py-2.5">2단계 이상 고도 비만</td>
                <td className="px-4 py-2.5 font-mono">30.0 이상</td>
                <td className="px-4 py-2.5">전문 의료 상담 및 식습관 개선 필요</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <ToolGuideArticle toolId="bmi" />

      <AdBanner format="horizontal-responsive" label="BMI 계산기 하단 배너" />
    </div>
  );
};

import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface CertificatePreset {
  name: string;
  validYears: number;
}

const PRESETS: CertificatePreset[] = [
  { name: 'TOEIC (토익)', validYears: 2 },
  { name: 'OPIc (오픽)', validYears: 2 },
  { name: 'TOEIC Speaking (토스)', validYears: 2 },
  { name: 'TOEFL (토플)', validYears: 2 },
  { name: 'TEPS (텝스)', validYears: 2 },
  { name: '한국사능력검정시험 (공공기관 인정)', validYears: 5 },
  { name: '컴퓨터활용능력 (평생)', validYears: 0 },
];

export const CertificateCalculatorPage = () => {
  const [certName, setCertName] = useState('TOEIC (토익)');
  const [obtainedDateStr, setObtainedDateStr] = useState('2024-07-15');
  const [validYears, setValidYears] = useState<number>(2);

  const obtainedDate = new Date(obtainedDateStr);
  const isLifetime = validYears === 0;

  // 만료일 계산
  const expiryDate = new Date(obtainedDate);
  if (!isLifetime) {
    expiryDate.setFullYear(obtainedDate.getFullYear() + validYears);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  const isExpired = !isLifetime && diffDays < 0;

  const handleSelectPreset = (p: CertificatePreset) => {
    setCertName(p.name);
    setValidYears(p.validYears);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
            CERTIFICATE EXPIRATION TRACKER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            어학 & 자격증 유효기간 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            토익, 오픽, 한국사 등 자격증 취득일자 기준 만료일과 남은 유효기간 D-Day를 확인하세요.
          </p>
        </div>

        {/* 빠른 프리셋 */}
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="text-xs text-slate-400 self-center mr-1">주요 자격증:</span>
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectPreset(p)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 hover:border-purple-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* 폼 입력 */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              자격증 / 시험 명칭
            </label>
            <input
              type="text"
              value={certName}
              onChange={(e) => setCertName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              응시/취득 일자
            </label>
            <input
              type="date"
              value={obtainedDateStr}
              onChange={(e) => setObtainedDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              유효 기간
            </label>
            <select
              value={validYears}
              onChange={(e) => setValidYears(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <option value={1}>1년</option>
              <option value={2}>2년 (어학성적 표준)</option>
              <option value={3}>3년</option>
              <option value={5}>5년 (공공기관 사이버국가고시센터 연장)</option>
              <option value={0}>평생 (만료 없음)</option>
            </select>
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-800 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-purple-200 font-semibold">
                자격증 만료 여부
              </span>
              <div className="mt-1">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isLifetime
                      ? 'bg-emerald-400 text-emerald-950'
                      : isExpired
                      ? 'bg-rose-200 text-rose-900'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {isLifetime ? '✓ 평생 자격' : isExpired ? '✕ 유효기간 만료' : '✓ 유효한 성적'}
                </span>
              </div>
            </div>

            <div className="sm:border-l sm:border-purple-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-purple-200 font-semibold">
                성적 만료일
              </span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-white">
                {isLifetime ? '영구 유효' : expiryDate.toLocaleDateString('ko-KR')}
              </div>
            </div>

            <div className="sm:border-l sm:border-purple-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-purple-200 font-semibold">
                남은 유효 기간
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
                {isLifetime ? '무기한' : isExpired ? `만료됨 (D+${Math.abs(diffDays)})` : `D-${diffDays}`}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="certificate" />

      <AdBanner format="horizontal-responsive" label="자격증 계산기 하단 배너" />
    </div>
  );
};

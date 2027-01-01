import React from 'react';
import { useLocation } from 'react-router-dom';

type AdFormat = 'leaderboard' | 'rectangle' | 'skyscraper' | 'horizontal-responsive';

interface AdBannerProps {
  slotId?: string;
  format?: AdFormat;
  className?: string;
  label?: string;
}

const formatDimensions: Record<AdFormat, { width: string; minHeight: string; desc: string; descJa: string }> = {
  leaderboard: {
    width: 'w-full max-w-[728px]',
    minHeight: 'min-h-[90px]',
    desc: '728 × 90 (상단/하단 리더보드)',
    descJa: '728 × 90（上部/下部リーダーボード）',
  },
  rectangle: {
    width: 'w-full max-w-[336px]',
    minHeight: 'min-h-[280px]',
    desc: '300 × 250 또는 336 × 280 (본문 사이드/중간)',
    descJa: '300 × 250 または 336 × 280（本文サイド/中央）',
  },
  skyscraper: {
    width: 'w-[160px] lg:w-[300px]',
    minHeight: 'min-h-[600px]',
    desc: '160 × 600 또는 300 × 600 (사이드바 고정형)',
    descJa: '160 × 600 または 300 × 600（サイドバー固定型）',
  },
  'horizontal-responsive': {
    width: 'w-full',
    minHeight: 'min-h-[100px]',
    desc: '반응형 인피드 / 콘텐츠 하단 광고',
    descJa: 'レスポンシブ インフィード / コンテンツ下部広告',
  },
};

export const AdBanner: React.FC<AdBannerProps> = ({
  slotId,
  format = 'horizontal-responsive',
  className = '',
  label,
}) => {
  const { pathname } = useLocation();
  const isJa = pathname === '/ja' || pathname.startsWith('/ja/');

  // 애드센스 승인 심사 중 빈 "SPONSORED" 더미 박스가 저품질 콘텐츠로 오인되는 것을 방지
  if (import.meta.env.VITE_ENABLE_AD_PLACEHOLDERS !== 'true') {
    return null;
  }

  const { width, minHeight, desc, descJa } = formatDimensions[format];
  const displayLabel = label ?? (isJa ? '広告エリア（Google AdSense）' : '광고 영역 (Google AdSense)');

  return (
    <div
      className={`mx-auto flex flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-2 text-center text-xs text-slate-500 transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400 ${width} ${minHeight} ${className}`}
      style={{ minHeight }}
      aria-label={isJa ? 'スポンサー広告エリア' : '스폰서 광고 영역'}
    >
      <div className="flex flex-col items-center gap-1">
        <span className="rounded bg-slate-200 px-2 py-0.5 font-medium tracking-wide text-slate-600 text-[10px] uppercase dark:bg-slate-700 dark:text-slate-300">
          SPONSORED
        </span>
        <span className="font-semibold text-slate-600 dark:text-slate-300">{displayLabel}</span>
        <span className="text-[11px] text-slate-400 dark:text-slate-500">
          {isJa
            ? `規格: ${descJa} ${slotId ? `| スロット: ${slotId}` : ''}`
            : `규격: ${desc} ${slotId ? `| 슬롯: ${slotId}` : ''}`}
        </span>
      </div>
    </div>
  );
};

import React from 'react';
import { useLocation } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  iconSize?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  iconSize = 'md',
  showText = true,
}) => {
  const { pathname } = useLocation();
  const isJa = pathname === '/ja' || pathname.startsWith('/ja/');

  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Dynamic Vector Icon */}
      <div className={`relative shrink-0 ${sizeMap[iconSize]} transition-transform duration-200 group-hover:scale-105`}>
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="header-afy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="60%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="header-sparkle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
            <filter id="header-shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#1e1b4b" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* Squircle base */}
          <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#header-afy-grad)" />
          <rect x="2.5" y="2.5" width="59" height="59" rx="15.5" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />

          {/* Monogram A */}
          <g filter="url(#header-shadow)">
            <path
              d="M32 13L16.5 49H24.5L28.2 39.5H35.8L39.5 49H47.5L32 13ZM32 24.2L34.6 33.2H29.4L32 24.2Z"
              fill="#FFFFFF"
            />
          </g>

          {/* Sparkle Accent */}
          <path
            d="M48 10C48 13.5 50.5 16 54 16C50.5 16 48 18.5 48 22C48 18.5 45.5 16 42 16C45.5 16 48 13.5 48 10Z"
            fill="url(#header-sparkle-grad)"
          />
          <circle cx="48" cy="16" r="1.2" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Typography with Sub-badge */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
              All For You
            </span>
            <span className="hidden sm:inline-block rounded-full bg-indigo-100 px-1.5 py-0.2 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
              AFY
            </span>
          </div>
          <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 leading-none">
            {isJa ? 'オールインワン便利ツール' : '올인원 필수 웹 툴킷'}
          </span>
        </div>
      )}
    </div>
  );
};

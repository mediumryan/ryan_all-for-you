import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', label: '홈' },
  { path: '/ladder-game', label: '사다리 게임' },
  { path: '/lunch-roulette', label: '점심 룰렛' },
  { path: '/vacation-calculator', label: '연차' },
  { path: '/salary-calculator', label: '실수령액' },
  { path: '/parttime-calculator', label: '주휴수당' },
  { path: '/severance-pay-calculator', label: '퇴직금' },
  { path: '/gpa-calculator', label: '학점 계산' },
  { path: '/age-calculator', label: '만 나이' },
  { path: '/qr-generator', label: 'QR 생성' },
  { path: '/character-counter', label: '글자수' },
  { path: '/clock', label: '세계 시계' },
  { path: '/calendar', label: 'D-Day' },
  { path: '/holidays', label: '공휴일' },
];

export const Header = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 overflow-hidden">
          <NavLink to="/" className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm font-black">
              A
            </span>
            <span className="hidden sm:inline font-extrabold tracking-tight">All For You</span>
          </NavLink>

          <nav className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none text-nowrap">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors shrink-0 ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden xl:flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400">
            올인원 웹 툴킷
          </span>
        </div>
      </div>
    </header>
  );
};

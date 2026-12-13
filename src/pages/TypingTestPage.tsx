import { useState, useRef } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface QuoteItem {
  id: number;
  text: string;
  author: string;
  category: string;
}

const SAMPLE_QUOTES: QuoteItem[] = [
  {
    id: 1,
    text: '죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를, 잎새에 이는 바람에도 나는 괴로워했다.',
    author: '윤동주, <서시>',
    category: '문학',
  },
  {
    id: 2,
    text: '내가 그의 이름을 불러주기 전에는 그는 다만 하나의 몸짓에 지나지 않았다.',
    author: '김춘수, <꽃>',
    category: '문학',
  },
  {
    id: 3,
    text: '가장 중요한 것은 눈에 보이지 않아. 마음으로 보아야만 분명하게 볼 수 있어.',
    author: '생텍쥐페리, <어린 왕자>',
    category: '명언',
  },
  {
    id: 4,
    text: '시작이 반이다. 아무리 어려운 일이라도 결심하고 첫발을 내딛는 순간 이미 절반은 달성된 것이다.',
    author: '한국 속담',
    category: '속담',
  },
  {
    id: 5,
    text: '단순함이 궁극의 정교함이다. 복잡함을 걷어내고 본질에 집중할 때 비로소 위대함이 드러난다.',
    author: '스티브 잡스',
    category: '명언',
  },
  {
    id: 6,
    text: '오늘 걷지 않으면 내일은 뛰어야 한다. 주어진 하루에 최선을 다하는 것이 미래를 바꾸는 유일한 방법이다.',
    author: '동기부여 격언',
    category: '자기계발',
  },
  {
    id: 7,
    text: '실패란 넘어지는 것이 아니라, 넘어진 자리에 그대로 머물러 있는 것이다.',
    author: '메리 픽포드',
    category: '명언',
  },
];

// 한글 글자당 자모 타수 계산 (초성/중성/종성 분해)
const countKoreanKeystrokes = (text: string): number => {
  let strokes = 0;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i) - 0xac00;
    if (code >= 0 && code <= 11171) {
      // 한글 음절 (초성 1 + 중성 1~2 + 종성 0~2)
      const jong = code % 28;
      strokes += 2 + (jong > 0 ? 1 : 0);
    } else {
      strokes += 1; // 영문, 숫자, 공백, 기호
    }
  }
  return strokes;
};

export const TypingTestPage = () => {
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const [userInput, setUserInput] = useState<string>('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [currentCpm, setCurrentCpm] = useState<number>(0); // 분당 타수
  const [accuracy, setAccuracy] = useState<number>(100);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [bestCpm, setBestCpm] = useState<number>(() => {
    const saved = localStorage.getItem('afy_typing_best');
    return saved ? Number(saved) : 0;
  });

  const inputRef = useRef<HTMLInputElement | null>(null);
  const currentQuote = SAMPLE_QUOTES[quoteIndex];

  // 새 문장으로 전환 또는 리셋
  const handleNextQuote = () => {
    const nextIdx = (quoteIndex + 1) % SAMPLE_QUOTES.length;
    setQuoteIndex(nextIdx);
    setUserInput('');
    setStartTime(null);
    setCurrentCpm(0);
    setAccuracy(100);
    setIsFinished(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  // 실시간 타이핑 처리
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (isFinished) return;

    if (!startTime && val.length > 0) {
      setStartTime(performance.now());
    }

    setUserInput(val);

    // 타수 & 정확도 계산
    const now = performance.now();
    const elapsedMinutes = startTime ? (now - startTime) / 60000 : 0.01;
    const strokes = countKoreanKeystrokes(val);
    const calculatedCpm = Math.round(strokes / Math.max(elapsedMinutes, 0.02));
    setCurrentCpm(calculatedCpm);

    // 정확도 계산
    let correctCount = 0;
    for (let i = 0; i < val.length; i++) {
      if (val[i] === currentQuote.text[i]) {
        correctCount++;
      }
    }
    const acc = val.length > 0 ? Math.round((correctCount / val.length) * 100) : 100;
    setAccuracy(acc);

    // 문장 완성 확인
    if (val.length >= currentQuote.text.length) {
      setIsFinished(true);
      if (calculatedCpm > bestCpm) {
        setBestCpm(calculatedCpm);
        localStorage.setItem('afy_typing_best', String(calculatedCpm));
      }
    }
  };

  // 타자 등급 판정
  const getTypingRank = (cpm: number) => {
    if (cpm >= 600) return { title: '⚡ 신의 손 (600타 이상)', desc: '빛의 속도로 키보드를 지배하는 마스터급 타자 실력입니다!', color: 'text-amber-500' };
    if (cpm >= 450) return { title: '🚀 프로 타이피스트 (450~600타)', desc: '문서 작성과 메신저 대화를 눈 깜짝할 사이에 끝내는 고수입니다.', color: 'text-emerald-500' };
    if (cpm >= 300) return { title: '💼 능숙한 직장인 (300~450타)', desc: '업무와 학업에 전혀 지장 없는 가장 깔끔하고 안정적인 속도입니다.', color: 'text-blue-500' };
    if (cpm >= 200) return { title: '🌱 성장 중인 연습생 (200~300타)', desc: '조금만 더 독수리 타법을 교정하면 속도가 빠르게 상승할 잠재력이 있습니다.', color: 'text-indigo-500' };
    return { title: '🐢 느긋한 산책자 (200타 미만)', desc: '천천히 오타 없이 정확하게 치는 것이 가장 좋은 연습입니다.', color: 'text-slate-500' };
  };

  const rank = getTypingRank(currentCpm);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              KOREAN TYPING SPEED & ACCURACY TEST
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              한글 타자 속도 측정 & 명언 연습기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              명언과 문학 구절을 타이핑하며 실시간 분당 타수(CPM)와 정확도를 측정해보세요!
            </p>
          </div>

          <div className="flex items-center gap-2">
            {bestCpm > 0 && (
              <span className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300">
                ⭐ 최고 기록: {bestCpm} 타/분
              </span>
            )}
            <button
              onClick={handleNextQuote}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              🔄 다른 문장
            </button>
          </div>
        </div>

        {/* 실시간 타수 & 정확도 계측기 바 */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase">현재 타수</span>
            <div className="mt-1 font-mono text-2xl font-black text-emerald-600 dark:text-emerald-400">
              {currentCpm} <span className="text-xs font-normal">타/분</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase">정확도</span>
            <div className="mt-1 font-mono text-2xl font-black text-indigo-600 dark:text-indigo-400">
              {accuracy} <span className="text-xs font-normal">%</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase">입력 진척도</span>
            <div className="mt-1 font-mono text-2xl font-black text-slate-800 dark:text-slate-100">
              {Math.min(100, Math.round((userInput.length / currentQuote.text.length) * 100))}%
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase">문장 출처</span>
            <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
              {currentQuote.author}
            </div>
          </div>
        </div>

        {/* 제시 문장 디스플레이 (글자별 일치 여부 하이라이트) */}
        <div className="mt-6 rounded-2xl bg-slate-50 p-6 sm:p-8 border border-slate-200 dark:bg-slate-800/50 dark:border-slate-700">
          <div className="text-base sm:text-xl font-medium leading-relaxed tracking-wide select-none">
            {currentQuote.text.split('').map((char, idx) => {
              const userChar = userInput[idx];
              let colorClass = 'text-slate-400 dark:text-slate-500';

              if (userChar !== undefined) {
                colorClass = userChar === char ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-rose-600 bg-rose-100 rounded dark:bg-rose-950 font-bold';
              }

              const isCursor = idx === userInput.length;

              return (
                <span
                  key={idx}
                  className={`${colorClass} ${isCursor ? 'border-b-2 border-indigo-600 animate-pulse' : ''}`}
                >
                  {char}
                </span>
              );
            })}
          </div>
        </div>

        {/* 사용자 타이핑 입력창 */}
        <div className="mt-4">
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={handleInputChange}
            disabled={isFinished}
            placeholder={isFinished ? '문장이 완성되었습니다!' : '위 문장을 그대로 따라 타이핑하세요...'}
            className="w-full rounded-xl border border-slate-300 p-4 text-base sm:text-lg focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-200/50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            autoFocus
          />
        </div>

        {/* 결과 완료 모달/배너 */}
        {isFinished && (
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white shadow-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-in fade-in">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-100 font-bold">
                🎉 타자 측정 완료!
              </span>
              <h3 className="mt-1 text-2xl font-black">
                {currentCpm} 타/분 (정확도 {accuracy}%)
              </h3>
              <p className="mt-1 text-xs text-emerald-100 font-medium">
                {rank.title} - {rank.desc}
              </p>
            </div>

            <button
              onClick={handleNextQuote}
              className="rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-emerald-800 shadow hover:bg-emerald-50 transition active:scale-95"
            >
              다음 문장 도전하기 ➔
            </button>
          </div>
        )}
      </div>

      <ToolGuideArticle toolId="typing-test" />

      <AdBanner format="horizontal-responsive" label="타자 연습기 하단 배너" />
    </div>
  );
};

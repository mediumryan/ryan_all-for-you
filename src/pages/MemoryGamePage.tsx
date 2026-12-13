import { useState, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface CardItem {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const PANTRY_EMOJIS = ['☕', '🍩', '🥪', '💻', '🎧', '🖨️', '📊', '📑', '📱', '⏰'];

export const MemoryGamePage = () => {
  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'hard'>('normal');
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [seconds, setSeconds] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isVictory, setIsVictory] = useState<boolean>(false);
  const [isBossMode, setIsBossMode] = useState<boolean>(false);

  // 난이도별 쌍 개수
  const pairCounts = { easy: 6, normal: 8, hard: 10 };
  const currentPairs = pairCounts[difficulty];

  // 게임 초기화
  const initGame = () => {
    const selectedEmojis = PANTRY_EMOJIS.slice(0, currentPairs);
    const deck = [...selectedEmojis, ...selectedEmojis];

    // Fisher-Yates 셔플
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    setCards(
      deck.map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }))
    );
    setFlippedIndices([]);
    setMoves(0);
    setSeconds(0);
    setIsPlaying(false);
    setIsVictory(false);
  };

  useEffect(() => {
    initGame();
  }, [difficulty]);

  // 타이머
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying && !isVictory) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, isVictory]);

  // 카드 클릭 핸들러
  const handleCardClick = (index: number) => {
    if (isVictory) return;
    if (cards[index].isFlipped || cards[index].isMatched) return;
    if (flippedIndices.length >= 2) return;

    if (!isPlaying) setIsPlaying(true);

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;

      if (cards[firstIdx].emoji === cards[secondIdx].emoji) {
        // 일치한 경우
        setTimeout(() => {
          setCards((prev) => {
            const updated = [...prev];
            updated[firstIdx].isMatched = true;
            updated[secondIdx].isMatched = true;
            return updated;
          });
          setFlippedIndices([]);

          // 모든 카드가 매칭되었는지 확인
          const allMatched = newCards.every(
            (c, idx) => c.isMatched || idx === firstIdx || idx === secondIdx
          );
          if (allMatched) {
            setIsVictory(true);
          }
        }, 350);
      } else {
        // 불일치 시 다시 뒤집기
        setTimeout(() => {
          setCards((prev) => {
            const updated = [...prev];
            updated[firstIdx].isFlipped = false;
            updated[secondIdx].isFlipped = false;
            return updated;
          });
          setFlippedIndices([]);
        }, 800);
      }
    }
  };

  const matchedCount = cards.filter((c) => c.isMatched).length / 2;

  if (isBossMode) {
    return (
      <div className="rounded-2xl border border-slate-300 bg-white p-6 font-mono text-sm dark:border-slate-700 dark:bg-slate-900 shadow-sm">
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            [재고_자산_수불부_및_탕비실_비품_관리내역.xlsx]
          </span>
          <button
            onClick={() => setIsBossMode(false)}
            className="rounded bg-slate-100 px-3 py-1 text-xs text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400"
          >
            복귀 (Esc)
          </button>
        </div>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          - 탕비실 원두커피 3박스 입고 완료.<br />
          - 복사용지 A4 10박스 및 형광펜 세트 수령 확인.<br />
          - 익월 비품 예산안 승인 품의 진행 중.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              OFFICE MEMORY MATCHING GAME
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              탕비실 이모지 짝맞추기 게임
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              커피, 도넛, 노트북 등 직장인 필수 아이템의 짝을 찾아 기억력을 테스트하세요.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBossMode(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition"
            >
              <span>💼</span>
              <span>보스키</span>
            </button>
            <button
              onClick={initGame}
              className="rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow transition"
            >
              다시 시작
            </button>
          </div>
        </div>

        {/* 상단 컨트롤 바 (난이도 선택 및 스코어) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-3 dark:border-slate-800">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl dark:bg-slate-800 text-xs font-bold">
            <button
              onClick={() => setDifficulty('easy')}
              className={`rounded-lg px-3 py-1.5 transition ${
                difficulty === 'easy'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              쉬움 (12장)
            </button>
            <button
              onClick={() => setDifficulty('normal')}
              className={`rounded-lg px-3 py-1.5 transition ${
                difficulty === 'normal'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              보통 (16장)
            </button>
            <button
              onClick={() => setDifficulty('hard')}
              className={`rounded-lg px-3 py-1.5 transition ${
                difficulty === 'hard'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              어려움 (20장)
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1">
              <span>⏱️</span>
              <span>{Math.floor(seconds / 60)}분 {seconds % 60}초</span>
            </span>
            <span className="flex items-center gap-1">
              <span>🔄</span>
              <span>{moves}회 시도</span>
            </span>
            <span className="flex items-center gap-1">
              <span>🎯</span>
              <span>{matchedCount} / {currentPairs} 쌍</span>
            </span>
          </div>
        </div>

        {/* 카드 그리드 영역 (모바일 최적화 aspect-square) */}
        <div className="mt-8 flex justify-center">
          <div
            className={`grid gap-2.5 sm:gap-3.5 w-full max-w-lg ${
              difficulty === 'easy'
                ? 'grid-cols-4'
                : difficulty === 'normal'
                ? 'grid-cols-4'
                : 'grid-cols-4 sm:grid-cols-5'
            }`}
          >
            {cards.map((card, idx) => {
              const showFace = card.isFlipped || card.isMatched;

              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(idx)}
                  disabled={card.isMatched || card.isFlipped}
                  className={`aspect-square flex items-center justify-center rounded-2xl text-2xl sm:text-3xl font-bold select-none transition-all duration-300 transform active:scale-95 shadow-sm border ${
                    card.isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-60 dark:bg-emerald-950/40 dark:border-emerald-800'
                      : showFace
                      ? 'bg-white border-amber-400 text-slate-900 rotate-y-180 dark:bg-slate-800 dark:border-amber-500 dark:text-white shadow-md'
                      : 'bg-gradient-to-br from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 border-amber-400 text-white shadow'
                  }`}
                >
                  {showFace ? card.emoji : '❓'}
                </button>
              );
            })}
          </div>
        </div>

        {/* 클리어 축하 모달 */}
        {isVictory && (
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white text-center shadow-lg animate-fade-in">
            <span className="text-4xl animate-bounce inline-block">🎉</span>
            <h3 className="mt-2 text-xl font-black">모든 짝을 찾았습니다!</h3>
            <p className="mt-1 text-xs text-emerald-100">
              기록: <strong>{moves}회 시도</strong>, 소요 시간: <strong>{seconds}초</strong>
            </p>
            <button
              onClick={initGame}
              className="mt-4 rounded-xl bg-white px-5 py-2 text-xs font-bold text-emerald-700 shadow hover:bg-emerald-50 transition"
            >
              한 판 더 플레이하기
            </button>
          </div>
        )}
      </div>

      <ToolGuideArticle toolId="memory-game" />

      <AdBanner slotId="memory-game-footer" />
    </div>
  );
};

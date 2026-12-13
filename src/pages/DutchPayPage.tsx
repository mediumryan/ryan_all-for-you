import { useState, useMemo } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface Participant {
  id: string;
  name: string;
}

interface ExpenseRound {
  id: string;
  title: string;
  amount: number;
  attendeeIds: string[];
}

type RoundingMode = 'exact' | 'ceil100' | 'ceil1000' | 'floor100';

const DEFAULT_PARTICIPANTS: Participant[] = [
  { id: 'p1', name: '김대리' },
  { id: 'p2', name: '박과장' },
  { id: 'p3', name: '이주임' },
  { id: 'p4', name: '최사원' },
];

const DEFAULT_ROUNDS: ExpenseRound[] = [
  { id: 'r1', title: '1차 식사 (고기집)', amount: 128000, attendeeIds: ['p1', 'p2', 'p3', 'p4'] },
  { id: 'r2', title: '2차 카페/음료', amount: 24000, attendeeIds: ['p1', 'p3', 'p4'] },
];

function applyRounding(value: number, mode: RoundingMode): number {
  if (mode === 'ceil100') return Math.ceil(value / 100) * 100;
  if (mode === 'ceil1000') return Math.ceil(value / 1000) * 1000;
  if (mode === 'floor100') return Math.floor(value / 100) * 100;
  return Math.round(value);
}

export const DutchPayPage = () => {
  const [participants, setParticipants] = useState<Participant[]>(DEFAULT_PARTICIPANTS);
  const [rounds, setRounds] = useState<ExpenseRound[]>(DEFAULT_ROUNDS);
  const [newMemberName, setNewMemberName] = useState<string>('');
  const [roundingMode, setRoundingMode] = useState<RoundingMode>('ceil100');
  const [bankAccount, setBankAccount] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // 인원 추가 (IME 안전 form submit)
  const handleAddParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newMemberName.trim();
    if (!trimmed) return;

    const newId = `p-${Date.now()}`;
    setParticipants((prev) => [...prev, { id: newId, name: trimmed }]);
    // 새로 추가된 인원을 기존 차수에는 기본 미참석으로 두거나 사용자가 바로 체크 가능
    setNewMemberName('');
  };

  const handleRemoveParticipant = (id: string) => {
    if (participants.length <= 1) return;
    setParticipants((prev) => prev.filter((p) => p.id !== id));
    setRounds((prev) =>
      prev.map((r) => ({
        ...r,
        attendeeIds: r.attendeeIds.filter((aid) => aid !== id),
      }))
    );
  };

  // 차수(항목) 추가/삭제/수정
  const handleAddRound = () => {
    const nextNum = rounds.length + 1;
    setRounds((prev) => [
      ...prev,
      {
        id: `r-${Date.now()}`,
        title: `${nextNum}차 추가 내역`,
        amount: 0,
        attendeeIds: participants.map((p) => p.id),
      },
    ]);
  };

  const handleRemoveRound = (id: string) => {
    if (rounds.length <= 1) return;
    setRounds((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRound = (id: string, patch: Partial<ExpenseRound>) => {
    setRounds((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const toggleAttendee = (roundId: string, participantId: string) => {
    setRounds((prev) =>
      prev.map((r) => {
        if (r.id !== roundId) return r;
        const exists = r.attendeeIds.includes(participantId);
        return {
          ...r,
          attendeeIds: exists
            ? r.attendeeIds.filter((id) => id !== participantId)
            : [...r.attendeeIds, participantId],
        };
      })
    );
  };

  // 정산 계산
  const settlement = useMemo(() => {
    const rawTotals = new Map<string, number>();
    const attendedTitles = new Map<string, string[]>();

    for (const p of participants) {
      rawTotals.set(p.id, 0);
      attendedTitles.set(p.id, []);
    }

    let totalExpense = 0;
    for (const r of rounds) {
      const validAttendees = r.attendeeIds.filter((id) => rawTotals.has(id));
      totalExpense += r.amount;
      if (validAttendees.length === 0 || r.amount <= 0) continue;

      const perHead = r.amount / validAttendees.length;
      for (const id of validAttendees) {
        rawTotals.set(id, (rawTotals.get(id) ?? 0) + perHead);
        attendedTitles.get(id)?.push(r.title || '항목');
      }
    }

    const perPerson = participants.map((p) => {
      const exactAmount = rawTotals.get(p.id) ?? 0;
      const finalAmount = applyRounding(exactAmount, roundingMode);
      return {
        ...p,
        exactAmount: Math.round(exactAmount),
        finalAmount,
        attended: attendedTitles.get(p.id) ?? [],
      };
    });

    const collectedTotal = perPerson.reduce((sum, item) => sum + item.finalAmount, 0);
    const diff = collectedTotal - totalExpense;

    return {
      totalExpense,
      collectedTotal,
      diff,
      perPerson,
    };
  }, [participants, rounds, roundingMode]);

  // 카톡 공유용 텍스트 생성
  const kakaoMessage = useMemo(() => {
    const lines = [
      `[정산 안내] 총 지출 ${settlement.totalExpense.toLocaleString()}원`,
      '',
      ...rounds.map((r) => `• ${r.title}: ${r.amount.toLocaleString()}원 (${r.attendeeIds.length}명)`),
      '',
      '--- 1인당 입금 금액 ---',
      ...settlement.perPerson.map(
        (p) => `👤 ${p.name}: ${p.finalAmount.toLocaleString()}원 (${p.attended.length}건)`
      ),
    ];

    if (bankAccount.trim()) {
      lines.push('', `💳 입금 계좌: ${bankAccount.trim()}`);
    }
    return lines.join('\n');
  }, [settlement, rounds, bankAccount]);

  const handleCopyKakao = () => {
    navigator.clipboard.writeText(kakaoMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            SPLIT BILL & DUTCH PAY CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            회식·모임 차등 N빵 더치페이 정산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            1차·2차 차수별로 실제 참석한 인원만 체크해 정확히 나누고, 카카오톡 공지용 메시지를 한 번에 복사하세요.
          </p>
        </div>

        {/* 1. 참여 멤버 관리 */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            1️⃣ 모임 참석자 ({participants.length}명)
          </h2>

          <form onSubmit={handleAddParticipant} className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="member-name-input" className="sr-only">
              참석자 이름 입력
            </label>
            <input
              id="member-name-input"
              type="text"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              placeholder="이름 입력 (예: 홍길동)"
              enterKeyHint="done"
              className="flex-1 min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-600 px-5 py-2 text-xs font-bold text-white shadow-sm transition shrink-0"
            >
              + 인원 추가
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2">
            {participants.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <span>{p.name}</span>
                {participants.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveParticipant(p.id)}
                    aria-label={`${p.name} 삭제`}
                    className="ml-0.5 text-slate-400 hover:text-rose-500 font-bold px-1"
                  >
                    ✕
                  </button>
                )}
              </span>
            ))}
          </div>
        </section>

        {/* 2. 차수별 결제 내역 */}
        <section className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              2️⃣ 차수/항목별 지출 및 참석 체크
            </h2>
            <button
              type="button"
              onClick={handleAddRound}
              className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
            >
              + 차수 추가
            </button>
          </div>

          {rounds.map((round, index) => (
            <div
              key={round.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-6">
                  <label
                    htmlFor={`round-title-${round.id}`}
                    className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
                  >
                    항목명 ({index + 1}차)
                  </label>
                  <input
                    id={`round-title-${round.id}`}
                    type="text"
                    value={round.title}
                    onChange={(e) => updateRound(round.id, { title: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor={`round-amount-${round.id}`}
                    className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
                  >
                    결제 금액 (원)
                  </label>
                  <input
                    id={`round-amount-${round.id}`}
                    type="number"
                    inputMode="numeric"
                    value={round.amount || ''}
                    onChange={(e) => updateRound(round.id, { amount: Math.max(0, Number(e.target.value)) })}
                    step={1000}
                    placeholder="0"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleRemoveRound(round.id)}
                    disabled={rounds.length <= 1}
                    className="w-full sm:w-auto min-h-[44px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-rose-950/30"
                  >
                    삭제
                  </button>
                </div>
              </div>

              {/* 해당 차수 참석자 토글 */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-500">
                    참석자 선택 ({round.attendeeIds.length}명 참여 · 1인당{' '}
                    <strong className="text-slate-800 dark:text-slate-200 font-mono">
                      {round.attendeeIds.length > 0
                        ? Math.round(round.amount / round.attendeeIds.length).toLocaleString()
                        : 0}
                      원
                    </strong>
                    )
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateRound(round.id, {
                        attendeeIds:
                          round.attendeeIds.length === participants.length
                            ? []
                            : participants.map((p) => p.id),
                      })
                    }
                    className="text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {round.attendeeIds.length === participants.length ? '전체 해제' : '전체 선택'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {participants.map((p) => {
                    const checked = round.attendeeIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => toggleAttendee(round.id, p.id)}
                        aria-pressed={checked}
                        className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-bold transition border ${
                          checked
                            ? 'border-amber-500 bg-amber-500 text-white shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {checked ? '✓ ' : ''}
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 3. 자투리 처리 & 입금 계좌 옵션 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/30">
            <label htmlFor="rounding-mode" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              자투리(원 단위) 처리 방식
            </label>
            <select
              id="rounding-mode"
              value={roundingMode}
              onChange={(e) => setRoundingMode(e.target.value as RoundingMode)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="exact">1원 단위 정확히</option>
              <option value="ceil100">100원 단위 올림 (총무 손해 방지 추천)</option>
              <option value="ceil1000">1,000원 단위 올림 (깔끔 정산)</option>
              <option value="floor100">100원 단위 버림 (총무 할인)</option>
            </select>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/30">
            <label htmlFor="bank-account-input" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              입금 계좌번호 (선택, 카톡 복사용)
            </label>
            <input
              id="bank-account-input"
              type="text"
              value={bankAccount}
              onChange={(e) => setBankAccount(e.target.value)}
              placeholder="예: 카카오뱅크 3333-01-xxxx 홍길동"
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* 4. 최종 정산 결과 & 카톡 복사 */}
        <section className="mt-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 sm:p-7 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700 pb-4">
            <div>
              <span className="text-xs text-amber-300 font-semibold">최종 정산 결과</span>
              <div className="mt-1 text-2xl sm:text-3xl font-black font-mono">
                총 지출 {settlement.totalExpense.toLocaleString()}원
              </div>
              <p className="mt-1 text-xs text-slate-400">
                수금 예정 합계: {settlement.collectedTotal.toLocaleString()}원{' '}
                {settlement.diff !== 0 &&
                  `(${settlement.diff > 0 ? `+${settlement.diff.toLocaleString()}원 남음` : `${settlement.diff.toLocaleString()}원 부족`})`}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyKakao}
              className="min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-md transition active:scale-95 shrink-0"
            >
              {copied ? '✅ 카톡 정산 문구 복사 완료!' : '💬 카톡 정산 내역 복사하기'}
            </button>
          </div>

          <div aria-live="polite" className="sr-only">
            {copied ? '카카오톡 정산 내역이 클립보드에 복사되었습니다.' : ''}
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {settlement.perPerson.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm"
              >
                <div>
                  <div className="font-bold text-sm text-white">{p.name}</div>
                  <div className="text-[11px] text-slate-300 truncate max-w-[180px]">
                    {p.attended.length > 0 ? p.attended.join(', ') : '참여 항목 없음'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-amber-300 font-mono">
                    {p.finalAmount.toLocaleString()}원
                  </div>
                  {p.finalAmount !== p.exactAmount && (
                    <div className="text-[10px] text-slate-400 font-mono">
                      원금 {p.exactAmount.toLocaleString()}원
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ToolGuideArticle toolId="dutch-pay" />

      <AdBanner slotId="dutch-pay-footer" />
    </div>
  );
};

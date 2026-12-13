import { useState } from 'react';
import { Link } from 'react-router-dom';

const CONTACT_EMAIL = 'contact@afyneed.com';

export const ContactPage = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <header className="border-b border-slate-100 pb-6 dark:border-slate-800">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          CONTACT & FEEDBACK
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          문의하기 및 오류 제보
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          All For You(`afyneed.com`)를 이용하시면서 발견한 계산 수치 오류, 최신 법령 반영 요청, 버그 제보, 신규 기능 제안, 그리고 웹 페이지 제작 및 협업 문의까지 언제든 편하게 연락해 주세요.
        </p>
      </header>

      <section className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 sm:p-6 dark:border-indigo-900/50 dark:bg-indigo-950/30">
        <h2 className="text-base font-bold text-indigo-950 dark:text-indigo-100">
          운영자 공식 이메일
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=[All For You 문의] `}
            className="text-lg sm:text-xl font-black font-mono text-indigo-700 hover:underline dark:text-indigo-300"
          >
            {CONTACT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-1.5 text-xs font-bold text-white transition"
          >
            {copied ? '✅ 복사 완료' : '이메일 복사'}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=[오류제보] `}
            className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
          >
            🐛 [오류제보] 메일 쓰기
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=[기능제안] `}
            className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
          >
            💡 [기능제안] 메일 쓰기
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=[제작·협업문의] `}
            className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
          >
            🤝 [제작·협업문의] 메일 쓰기
          </a>
        </div>
        <p className="mt-2.5 text-xs text-indigo-800/80 dark:text-indigo-300/80">
          제목에 말머리(`[오류제보]`, `[기능제안]`, `[제작·협업문의]`)를 달아주시면 영업일 기준 1~3일 이내에 더욱 빠르게 확인하여 답변드립니다.
        </p>
      </section>

      <section className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          문의 유형별 안내 사항
        </h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong>[오류제보] 계산식·법령 제보</strong>: 해당하는 도구 URL, 입력하신 값, 예상하신 결과와 관련 법령/고시 출처
          </li>
          <li>
            <strong>[오류제보] 화면/동작 버그</strong>: 사용 중인 기기(PC / 모바일 iOS·Android) 및 브라우저 종류(Chrome, Safari 등)
          </li>
          <li>
            <strong>[기능제안] 신규 도구 요청</strong>: 직장 생활이나 학업 중 자주 필요하지만 웹에서 찾기 어려웠던 계산기·유틸리티 아이디어
          </li>
          <li>
            <strong>[제작·협업문의] 웹 페이지 제작 &amp; 제휴</strong>: 맞춤형 웹 도구·랜딩 페이지 제작 의뢰, 콘텐츠 제휴 및 기타 비즈니스 협업 문의 (원하시는 기능 개요와 일정을 함께 적어주세요)
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 space-y-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
          자주 묻는 운영 안내
        </h2>
        <p>
          • 본 사이트는 별도의 회원가입 및 로그인 기능을 운영하지 않으며, 입력하신 급여·문서·이미지 데이터를 서버에 저장하지 않습니다.
        </p>
        <p>
          • 자세한 개인정보 및 쿠키 처리 기준은{' '}
          <Link to="/privacy" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            개인정보처리방침
          </Link>{' '}
          및{' '}
          <Link to="/terms" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            이용약관
          </Link>
          에서 확인하실 수 있습니다.
        </p>
      </section>
    </article>
  );
};

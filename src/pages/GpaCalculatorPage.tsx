import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

interface Course {
  id: string;
  name: string;
  credits: number;
  grade: string;
  isMajor: boolean;
}

const GRADE_VALUES_45: Record<string, number> = {
  'A+': 4.5,
  'A0': 4.0,
  'B+': 3.5,
  'B0': 3.0,
  'C+': 2.5,
  'C0': 2.0,
  'D+': 1.5,
  'D0': 1.0,
  'F': 0.0,
};

const GRADE_VALUES_43: Record<string, number> = {
  'A+': 4.3,
  'A0': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B0': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C0': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D0': 1.0,
  'D-': 0.7,
  'F': 0.0,
};

const INITIAL_COURSES: Course[] = [
  { id: '1', name: '전공필수 1', credits: 3, grade: 'A+', isMajor: true },
  { id: '2', name: '전공선택 1', credits: 3, grade: 'A0', isMajor: true },
  { id: '3', name: '전공선택 2', credits: 3, grade: 'B+', isMajor: true },
  { id: '4', name: '교양필수', credits: 2, grade: 'A+', isMajor: false },
  { id: '5', name: '교양선택 1', credits: 2, grade: 'B0', isMajor: false },
  { id: '6', name: '실용영어 (P/F)', credits: 2, grade: 'P', isMajor: false },
];

export const GpaCalculatorPage = () => {
  const [scale, setScale] = useState<'4.5' | '4.3'>('4.5');
  const [includeF, setIncludeF] = useState(true);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);

  const gradeTable = scale === '4.5' ? GRADE_VALUES_45 : GRADE_VALUES_43;

  const handleAddCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name: `과목 ${courses.length + 1}`,
      credits: 3,
      grade: 'A0',
      isMajor: false,
    };
    setCourses([...courses, newCourse]);
  };

  const handleRemoveCourse = (id: string) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const handleUpdateCourse = (id: string, field: keyof Course, value: any) => {
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  // GPA 계산
  let totalAppliedCredits = 0;
  let totalEarnedCredits = 0;
  let totalPoints = 0;
  let totalGpaCredits = 0;

  let majorPoints = 0;
  let majorGpaCredits = 0;

  courses.forEach((c) => {
    totalAppliedCredits += c.credits;

    if (c.grade === 'P') {
      totalEarnedCredits += c.credits;
      return;
    }

    if (c.grade === 'NP') {
      return;
    }

    if (c.grade === 'F') {
      if (includeF) {
        totalGpaCredits += c.credits;
        if (c.isMajor) majorGpaCredits += c.credits;
      }
      return;
    }

    // 일반 학점 취득
    const point = gradeTable[c.grade] ?? 0;
    totalEarnedCredits += c.credits;
    totalPoints += point * c.credits;
    totalGpaCredits += c.credits;

    if (c.isMajor) {
      majorPoints += point * c.credits;
      majorGpaCredits += c.credits;
    }
  });

  const totalGpa = totalGpaCredits > 0 ? (totalPoints / totalGpaCredits).toFixed(2) : '0.00';
  const majorGpa = majorGpaCredits > 0 ? (majorPoints / majorGpaCredits).toFixed(2) : '0.00';

  // 백분율 환산 추정 공식 (4.5 기준: 60 + (GPA - 1) * 40 / 3.5)
  const numTotalGpa = parseFloat(totalGpa);
  const maxScale = scale === '4.5' ? 4.5 : 4.3;
  const percentage = Math.min(100, Math.max(0, 60 + ((numTotalGpa - 1) * 40) / (maxScale - 1))).toFixed(1);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
              COLLEGE GPA CALCULATOR
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              대학생 학점 & 평점 계산기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              전공 및 전체 평점(GPA), 백분율 환산 점수를 실시간으로 계산합니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800 text-xs font-medium">
              <button
                onClick={() => setScale('4.5')}
                className={`rounded-md px-3 py-1.5 transition ${
                  scale === '4.5'
                    ? 'bg-white text-purple-700 shadow-sm dark:bg-slate-700 dark:text-purple-300 font-bold'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                4.5 만점
              </button>
              <button
                onClick={() => setScale('4.3')}
                className={`rounded-md px-3 py-1.5 transition ${
                  scale === '4.3'
                    ? 'bg-white text-purple-700 shadow-sm dark:bg-slate-700 dark:text-purple-300 font-bold'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                4.3 만점
              </button>
            </div>
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-800 p-6 text-white shadow-md">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <span className="text-xs text-purple-200">전체 평점 (GPA)</span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-black text-amber-300">
                {totalGpa}
                <span className="text-sm font-normal text-purple-200 ml-1">/ {scale}</span>
              </div>
            </div>

            <div className="border-l border-purple-500/40">
              <span className="text-xs text-purple-200">전공 평점</span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-black text-white">
                {majorGpa}
                <span className="text-sm font-normal text-purple-200 ml-1">/ {scale}</span>
              </div>
            </div>

            <div className="border-l border-purple-500/40">
              <span className="text-xs text-purple-200">백분율 환산점수</span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-black text-emerald-300">
                {percentage}
                <span className="text-sm font-normal text-purple-200 ml-1">점</span>
              </div>
            </div>

            <div className="border-l border-purple-500/40">
              <span className="text-xs text-purple-200">취득 / 신청 학점</span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-white">
                {totalEarnedCredits} / {totalAppliedCredits}
                <span className="text-sm font-normal text-purple-200 ml-1">학점</span>
              </div>
            </div>
          </div>
        </div>

        {/* 옵션 바 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeF}
              onChange={(e) => setIncludeF(e.target.checked)}
              className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
            />
            <span>F학점 포함하여 계산 (취업/이력서 제출용)</span>
          </label>

          <button
            onClick={handleAddCourse}
            className="rounded-lg bg-purple-50 px-3.5 py-1.5 font-bold text-purple-700 hover:bg-purple-100 dark:bg-purple-950/60 dark:text-purple-300 transition"
          >
            + 과목 추가
          </button>
        </div>

        {/* 과목 리스트 테이블 */}
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-semibold">과목명</th>
                <th className="px-4 py-3 font-semibold">학점</th>
                <th className="px-4 py-3 font-semibold">성적 등급</th>
                <th className="px-4 py-3 font-semibold">전공 여부</th>
                <th className="px-4 py-3 font-semibold text-center">삭제</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {courses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-2.5">
                    <input
                      type="text"
                      value={course.name}
                      onChange={(e) => handleUpdateCourse(course.id, 'name', e.target.value)}
                      className="w-full rounded border border-slate-200 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                    />
                  </td>
                  <td className="px-4 py-2.5">
                    <select
                      value={course.credits}
                      onChange={(e) => handleUpdateCourse(course.id, 'credits', Number(e.target.value))}
                      className="rounded border border-slate-200 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                    >
                      {[1, 2, 3, 4, 5].map((cr) => (
                        <option key={cr} value={cr}>
                          {cr} 학점
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-2.5">
                    <select
                      value={course.grade}
                      onChange={(e) => handleUpdateCourse(course.id, 'grade', e.target.value)}
                      className="rounded border border-slate-200 px-2 py-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
                    >
                      {Object.keys(gradeTable).map((gr) => (
                        <option key={gr} value={gr}>
                          {gr} ({gradeTable[gr]})
                        </option>
                      ))}
                      <option value="P">P (Pass, 평점제외)</option>
                      <option value="NP">NP (Non-Pass)</option>
                    </select>
                  </td>
                  <td className="px-4 py-2.5">
                    <label className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                      <input
                        type="checkbox"
                        checked={course.isMajor}
                        onChange={(e) => handleUpdateCourse(course.id, 'isMajor', e.target.checked)}
                        className="rounded border-slate-300 text-purple-600"
                      />
                      <span>전공과목</span>
                    </label>
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <button
                      onClick={() => handleRemoveCourse(course.id)}
                      className="text-slate-300 hover:text-rose-500 transition text-sm"
                      title="과목 삭제"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="학점 계산기 하단 추천 광고" />

      {/* SEO & 이용 안내 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 취업 서류 작성 시 학점 입력 주의사항
        </h2>
        <p>
          대부분의 국내 대기업 및 공기업 채용 서류 전형에서는 <strong>F학점을 포함한 성적 증명서 기준 평점</strong>을 기재하도록
          요구합니다. 졸업 사정 시에는 F학점을 재수강하여 지우더라도, 채용 시스템에 따라 원성적이 반영될 수 있으니
          'F학점 포함' 체크박스를 활용해 양쪽 점수를 모두 확인해보세요.
        </p>
      </article>
    </div>
  );
};

"use client";

type ExamResult = {
  examId: string;
  examTitle: string;
  passingScore: number;
  bestScore: number | null;
  bestAttemptId: string | null;
  passed: boolean;
};

type Props = {
  courseTitle: string;
  attendedCount: number;
  totalLectures: number;
  examResults: ExamResult[];
  totalScore: number | null;
  courseCompleted: boolean;
  passingAttemptId: string | null;
};

export default function CourseProgress({
  courseTitle,
  attendedCount,
  totalLectures,
  examResults,
  totalScore,
  courseCompleted,
  passingAttemptId,
}: Props) {
  const attendancePercent = totalLectures > 0 ? Math.round((attendedCount / totalLectures) * 100) : 0;

  return (
    <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b border-zinc-200 bg-[#EDE7F6]">
        <h2 className="text-sm font-semibold text-zinc-900">My Progress — {courseTitle}</h2>
      </div>

      <div className="p-5 space-y-5">
        {/* Attendance Row */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">Attendance</h3>
            <span className="text-xs font-medium text-zinc-600">{attendedCount} / {totalLectures} lectures</span>
          </div>
          <div className="h-3 bg-zinc-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                attendancePercent === 100 ? "bg-[#40BF93]" : "bg-[#7C3AED]"
              }`}
              style={{ width: `${attendancePercent}%` }}
            />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            {attendancePercent === 100 ? "All lectures attended" : `${attendancePercent}% complete`}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-100" />

        {/* Exam Marks Table */}
        {examResults.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-zinc-700 uppercase tracking-wider mb-3">Exam Results</h3>
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-zinc-50 text-zinc-500">
                    <th className="text-left px-4 py-2.5 font-medium">Exam</th>
                    <th className="text-center px-4 py-2.5 font-medium">Passing</th>
                    <th className="text-center px-4 py-2.5 font-medium">Score</th>
                    <th className="text-center px-4 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {examResults.map((result) => (
                    <tr key={result.examId} className="hover:bg-zinc-50">
                      <td className="px-4 py-3 text-zinc-900 font-medium">{result.examTitle}</td>
                      <td className="px-4 py-3 text-center text-zinc-500">{result.passingScore}%</td>
                      <td className="px-4 py-3 text-center">
                        {result.bestScore !== null ? (
                          <span className="font-semibold text-zinc-900">{result.bestScore}%</span>
                        ) : (
                          <span className="text-zinc-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {result.bestScore === null ? (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-400 text-[10px] font-medium">
                            Not taken
                          </span>
                        ) : result.passed ? (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-[#E0F2F1] text-[#10B981] text-[10px] font-medium">
                            Passed
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-red-50 text-red-500 text-[10px] font-medium">
                            Failed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Total Score */}
        {totalScore !== null && (
          <>
            <div className="border-t border-zinc-100" />
            <div className="flex items-center justify-between bg-zinc-50 rounded-xl px-5 py-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-900">Total Average Score</h3>
                <p className="text-xs text-zinc-500 mt-0.5">Average across all exams taken</p>
              </div>
              <div className="text-right">
                <span className={`text-3xl font-extrabold ${
                  totalScore >= 90 ? "text-[#40BF93]" : totalScore >= 60 ? "text-[#F59E0B]" : "text-red-500"
                }`}>
                  {totalScore}%
                </span>
                <p className="text-[10px] text-zinc-400 mt-0.5">
                  {totalScore >= 90 ? "Distinction" : totalScore >= 75 ? "Merit" : totalScore >= 60 ? "Pass" : "Below passing"}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Certificate Section */}
        <div className="border-t border-zinc-100" />
        <div className="text-center">
          {courseCompleted && passingAttemptId ? (
            <div>
              <div className="w-16 h-16 bg-[#FFF8E1] rounded-2xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-[#C8961E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="font-bold text-zinc-900">Course Completed!</h3>
              <p className="text-xs text-zinc-500 mt-1 mb-4">
                Congratulations! You have completed all lectures and passed all exams.
              </p>
              <a
                href={`/api/certificates/${passingAttemptId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C8961E] hover:bg-[#A67B15] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Certificate of Completion
              </a>
            </div>
          ) : (
            <div>
              <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-8 h-8 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-zinc-900">Certificate of Completion</h3>
              <p className="text-xs text-zinc-500 mt-1">
                Complete all lectures and pass all exams to earn your certificate.
              </p>
              <div className="mt-3 space-y-1 text-xs text-zinc-400">
                <p className="flex items-center justify-center gap-1.5">
                  {attendedCount === totalLectures ? (
                    <svg className="w-3.5 h-3.5 text-[#40BF93]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  ) : (
                    <svg className="w-3.5 h-3.5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={2} /></svg>
                  )}
                  Attend all {totalLectures} lectures ({attendedCount}/{totalLectures})
                </p>
                <p className="flex items-center justify-center gap-1.5">
                  {examResults.every(r => r.passed) && examResults.length > 0 ? (
                    <svg className="w-3.5 h-3.5 text-[#40BF93]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  ) : (
                    <svg className="w-3.5 h-3.5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={2} /></svg>
                  )}
                  Pass all {examResults.length} exam{examResults.length !== 1 ? "s" : ""} ({examResults.filter(r => r.passed).length}/{examResults.length})
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

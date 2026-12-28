export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: { course: { select: { title: true, semester: true } } },
  });

  const attempts = await prisma.examAttempt.findMany({
    where: { userId: user.id },
    include: {
      exam: {
        select: { title: true, course: { select: { title: true } } },
      },
    },
    orderBy: { startedAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1a2332]">Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account and view your progress</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden mb-6">
        <div className="h-24 bg-gradient-to-r from-[#1a2332] to-[#2d4052]" />
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-8 mb-6">
            <div className="w-16 h-16 bg-[#c8961e] rounded-xl flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow-sm">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-semibold text-[#1a2332]">{user.name}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
          </div>
          <ProfileForm user={user} />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Courses */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-[#1a2332] mb-4">Enrolled Courses</h3>
          {enrollments.length === 0 ? (
            <p className="text-sm text-gray-500">No enrollments yet.</p>
          ) : (
            <div className="space-y-3">
              {enrollments.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#1a2332]/5 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-[#1a2332]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-[#1a2332]">{e.course.title}</span>
                  </div>
                  <span className="text-xs text-gray-400">Sem {e.course.semester}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exam History */}
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-[#1a2332] mb-4">Exam History</h3>
          {attempts.length === 0 ? (
            <p className="text-sm text-gray-500">No exams taken yet.</p>
          ) : (
            <div className="space-y-3">
              {attempts.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
                >
                  <div>
                    <span className="text-sm font-medium text-[#1a2332]">{a.exam.title}</span>
                    <span className="text-xs text-gray-400 ml-2">{a.exam.course.title}</span>
                  </div>
                  <span
                    className={`text-sm font-semibold px-2 py-0.5 rounded-md ${
                      a.status === "FLAGGED"
                        ? "bg-red-50 text-red-600"
                        : (a.score ?? 0) >= 60
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {a.status === "FLAGGED" ? "Flagged" : `${a.score}%`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

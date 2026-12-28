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
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-[#d4a017] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p className="text-gray-500">{user.email}</p>
              </div>
            </div>
            <ProfileForm user={user} />
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <h3 className="font-semibold text-lg mb-4">My Courses</h3>
            {enrollments.length === 0 ? (
              <p className="text-gray-500 text-sm">No enrollments yet.</p>
            ) : (
              <div className="space-y-2">
                {enrollments.map((e) => (
                  <div
                    key={e.id}
                    className="flex justify-between items-center py-2 border-b border-gray-50"
                  >
                    <span className="text-sm">{e.course.title}</span>
                    <span className="text-xs text-gray-400">
                      Semester {e.course.semester}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-lg mb-4">Exam History</h3>
            {attempts.length === 0 ? (
              <p className="text-gray-500 text-sm">No exams taken yet.</p>
            ) : (
              <div className="space-y-3">
                {attempts.map((a) => (
                  <div
                    key={a.id}
                    className="flex justify-between items-center py-2 border-b border-gray-50"
                  >
                    <div>
                      <span className="text-sm font-medium">
                        {a.exam.title}
                      </span>
                      <span className="text-xs text-gray-400 ml-2">
                        {a.exam.course.title}
                      </span>
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        a.status === "FLAGGED"
                          ? "text-red-500"
                          : (a.score ?? 0) >= 60
                          ? "text-green-600"
                          : "text-red-500"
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
    </div>
  );
}

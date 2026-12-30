export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

const cardGradients = [
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-rose-500",
  "from-sky-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-violet-500 to-purple-600",
];

const cardIcons = ["📖", "🗣️", "⚖️", "📜", "📚", "🌙"];

export default async function CoursesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const courses = await prisma.course.findMany({
    where: { isActive: true },
    include: {
      _count: { select: { lectures: true, enrollments: true } },
      enrollments: { where: { userId: user.id } },
    },
    orderBy: { semester: "asc" },
  });

  const semesters = [...new Set(courses.map((c) => c.semester))].sort();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary">Courses</h1>
        <p className="text-sm text-muted mt-1">
          Browse and enroll in available courses
        </p>
      </div>

      {semesters.map((sem) => (
        <div key={sem} className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-1.5 h-6 bg-primary rounded-full" />
            <h2 className="text-lg font-semibold text-secondary">
              Semester {sem}
            </h2>
            <span className="text-xs text-muted bg-primary-light px-2.5 py-0.5 rounded-full">
              {courses.filter((c) => c.semester === sem).length} courses
            </span>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {courses
              .filter((c) => c.semester === sem)
              .map((course, i) => {
                const isEnrolled = course.enrollments.length > 0;
                return (
                  <Link
                    key={course.id}
                    href={`/courses/${course.id}`}
                    className="bg-white rounded-2xl border border-purple-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className={`h-36 bg-gradient-to-br ${cardGradients[i % cardGradients.length]} flex items-center justify-center relative`}>
                      <span className="text-5xl opacity-30">{cardIcons[i % cardIcons.length]}</span>
                      {isEnrolled && (
                        <div className="absolute top-3 right-3 px-2.5 py-1 bg-white text-emerald-600 text-xs font-semibold rounded-full flex items-center gap-1 shadow-md">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Enrolled
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-secondary group-hover:text-primary transition">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted mt-2 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-50">
                        <div className="flex items-center gap-3 text-xs text-muted">
                          <span className="flex items-center gap-1">
                            ⏱️ {course._count.lectures} lectures
                          </span>
                          <span className="flex items-center gap-1">
                            👥 {course._count.enrollments}
                          </span>
                        </div>
                        {!isEnrolled && (
                          course.price > 0 ? (
                            <span className="text-sm font-semibold text-primary">
                              ${(course.price / 100).toFixed(2)}
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-success bg-success-light px-2.5 py-1 rounded-full">
                              Free
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      ))}

      {courses.length === 0 && (
        <div className="bg-white rounded-2xl border border-purple-100 p-12 text-center">
          <span className="text-4xl mb-3 block">📚</span>
          <p className="text-muted">No courses available yet.</p>
        </div>
      )}
    </div>
  );
}

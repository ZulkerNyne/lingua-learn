"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  description: string | null;
  semester: number;
  price: number;
  lectureCount: number;
  enrollmentCount: number;
  isEnrolled: boolean;
}

const cardGradients = [
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-rose-500",
  "from-sky-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-violet-500 to-purple-600",
];

const cardIcons = ["📖", "🗣️", "⚖️", "📜", "📚", "🌙"];

export default function CoursesClient({ courses, semesters }: { courses: Course[]; semesters: number[] }) {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-secondary">Courses</h1>
        <p className="text-sm text-muted mt-1">Browse and enroll in available courses</p>
      </motion.div>

      {semesters.map((sem) => (
        <div key={sem} className="mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-3 mb-5"
          >
            <div className="w-1.5 h-6 bg-gradient-to-b from-primary to-pink-500 rounded-full" />
            <h2 className="text-lg font-semibold text-secondary">Semester {sem}</h2>
            <span className="text-xs text-primary bg-primary-light px-2.5 py-0.5 rounded-full font-medium">
              {courses.filter((c) => c.semester === sem).length} courses
            </span>
          </motion.div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {courses
              .filter((c) => c.semester === sem)
              .map((course, i) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <Link
                    href={`/courses/${course.id}`}
                    className="block bg-white rounded-2xl border border-purple-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group h-full"
                  >
                    <div className={`h-36 bg-gradient-to-br ${cardGradients[i % cardGradients.length]} flex items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-[-20%] right-[-20%] w-32 h-32 border-2 border-white/30 rounded-full" />
                        <div className="absolute bottom-[-10%] left-[-10%] w-24 h-24 border-2 border-white/20 rounded-full" />
                      </div>
                      <span className="text-5xl opacity-40 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">{cardIcons[i % cardIcons.length]}</span>
                      {course.isEnrolled && (
                        <div className="absolute top-3 right-3 px-2.5 py-1 bg-white text-emerald-600 text-xs font-semibold rounded-full flex items-center gap-1 shadow-lg">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Enrolled
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-secondary group-hover:text-primary transition">{course.title}</h3>
                      <p className="text-sm text-muted mt-2 line-clamp-2 leading-relaxed">{course.description}</p>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-50">
                        <div className="flex items-center gap-3 text-xs text-muted">
                          <span className="flex items-center gap-1">⏱️ {course.lectureCount} lectures</span>
                          <span className="flex items-center gap-1">👥 {course.enrollmentCount}</span>
                        </div>
                        {!course.isEnrolled && (
                          course.price > 0 ? (
                            <span className="text-sm font-semibold text-primary">${(course.price / 100).toFixed(2)}</span>
                          ) : (
                            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">Free</span>
                          )
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      ))}

      {courses.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl border border-purple-100 p-12 text-center"
        >
          <span className="text-4xl mb-3 block">📚</span>
          <p className="text-muted">No courses available yet.</p>
        </motion.div>
      )}
    </div>
  );
}

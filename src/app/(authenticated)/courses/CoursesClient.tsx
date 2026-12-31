"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  description: string | null;
  semester: number;
  price: number;
  imageUrl: string | null;
  lectureCount: number;
  enrollmentCount: number;
  isEnrolled: boolean;
}

const cardColors = ["#FFF8E1", "#EDE7F6", "#FCE4EC", "#E0F2F1", "#E3F2FD", "#FFF3E0"];
const iconColors = ["#F59E0B", "#7C3AED", "#EC4899", "#10B981", "#3B82F6", "#F97316"];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0, 0, 0.2, 1] as const },
  }),
};

export default function CoursesClient({ courses, semesters }: { courses: Course[]; semesters: number[] }) {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
        <h1 className="text-2xl font-extrabold text-zinc-900">Academy</h1>
        <p className="text-sm text-zinc-500 mt-1">Browse and enroll in available courses</p>
      </motion.div>

      {semesters.map((sem) => (
        <div key={sem} className="mb-10">
          <motion.div initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35 }}
            className="flex items-center gap-3 mb-5">
            <div className="w-1 h-6 bg-[#40BF93] rounded-full" />
            <h2 className="text-base font-bold text-zinc-900">Semester {sem}</h2>
            <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 border-l-2 border-emerald-500 font-medium">
              {courses.filter((c) => c.semester === sem).length} courses
            </span>
          </motion.div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {courses.filter((c) => c.semester === sem).map((course, i) => (
              <motion.div key={course.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link href={`/courses/${course.id}`}
                  className="block bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full">
                  <div className="h-40 flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: course.imageUrl ? undefined : cardColors[i % cardColors.length] }}>
                    {course.imageUrl ? (
                      <Image src={course.imageUrl} alt={course.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <svg className="w-16 h-16 opacity-30 group-hover:scale-110 transition-transform duration-500" style={{ color: iconColors[i % iconColors.length] }} fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    )}
                    {course.isEnrolled && (
                      <div className="absolute top-3 right-3 px-2 py-1 bg-white text-emerald-700 text-xs font-semibold flex items-center gap-1 shadow-sm border border-zinc-100">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        Enrolled
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-zinc-900 group-hover:text-[#40BF93] transition">{course.title}</h3>
                    <p className="text-sm text-zinc-500 mt-2 line-clamp-2 leading-relaxed">{course.description}</p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100">
                      <div className="flex items-center gap-3 text-xs text-zinc-400">
                        <span>{course.lectureCount} lectures</span>
                        <span>{course.enrollmentCount} students</span>
                      </div>
                      {!course.isEnrolled && (
                        course.price > 0 ? (
                          <span className="text-sm font-bold text-zinc-900">${(course.price / 100).toFixed(2)}</span>
                        ) : (
                          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 border-l-2 border-emerald-500">Free</span>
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
        <div className="bg-white rounded-2xl border border-zinc-200 p-12 text-center">
          <p className="text-zinc-400">No courses available yet.</p>
        </div>
      )}
    </div>
  );
}

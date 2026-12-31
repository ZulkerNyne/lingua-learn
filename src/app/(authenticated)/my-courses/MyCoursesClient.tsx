"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0, 0, 0.2, 1] as const },
  }),
};

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  lectureCount: number;
  examCount: number;
  semester: number;
  status: string;
  enrolledAt: string;
  colorIndex: number;
  price: number;
  isFree: boolean;
  imageUrl: string | null;
}

const categoryLabels: Record<string, string> = {
  language: "Language",
  quran: "Quran",
  "islamic-studies": "Islamic Studies",
  aalimah: "Aalimah Program",
};

const cardGradients = [
  "from-purple-400 to-purple-600",
  "from-emerald-400 to-emerald-600",
  "from-amber-400 to-amber-600",
  "from-blue-400 to-blue-600",
  "from-pink-400 to-pink-600",
  "from-teal-400 to-teal-600",
];

const tabs = ["All", "Active", "Completed"];

export default function MyCoursesClient({ courses }: { courses: Course[] }) {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All"
    ? courses
    : activeTab === "Active"
    ? courses.filter((c) => c.status !== "COMPLETED")
    : courses.filter((c) => c.status === "COMPLETED");

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-extrabold text-zinc-900">My Courses</h1>
        <p className="text-sm text-zinc-500 mt-1">Courses you are currently enrolled in</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mt-6 mb-6 bg-zinc-100 rounded-xl p-1 w-fit">
        {tabs.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === tab ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
            }`}>
            {tab}
            {tab === "Active" && (
              <span className="ml-1.5 w-2 h-2 rounded-full bg-amber-400 inline-block" />
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-zinc-200 p-16 text-center">
          <div className="w-16 h-16 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <p className="text-zinc-500 text-sm mb-4">No {activeTab.toLowerCase()} courses found</p>
          <Link href="/courses" className="inline-block px-5 py-2.5 bg-zinc-900 text-white rounded-xl text-sm font-semibold hover:bg-zinc-800 transition">
            Browse Academy
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((course, i) => (
            <motion.div key={course.id} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
              <Link href={`/courses/${course.id}`}
                className="flex items-stretch bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:border-[#40BF93]/40 hover:shadow-lg transition-all group">
                {/* Course thumbnail */}
                <div className={`w-32 sm:w-40 shrink-0 ${course.imageUrl ? '' : `bg-gradient-to-br ${cardGradients[course.colorIndex % cardGradients.length]}`} flex items-center justify-center relative overflow-hidden`}>
                  {course.imageUrl ? (
                    <Image src={course.imageUrl} alt={course.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <>
                      <div className="absolute inset-0 opacity-20">
                        <svg viewBox="0 0 200 200" className="w-full h-full">
                          <circle cx="30" cy="30" r="50" fill="white" opacity="0.3" />
                          <circle cx="170" cy="170" r="80" fill="white" opacity="0.15" />
                        </svg>
                      </div>
                      <svg className="w-10 h-10 text-white relative z-10" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-bold text-zinc-900 group-hover:text-[#40BF93] transition text-base">{course.title}</h3>
                      <span className={`px-2 py-0.5 text-[11px] font-semibold shrink-0 border-l-2 ${
                        course.status === "COMPLETED" ? "bg-emerald-50 text-emerald-700 border-emerald-500" : "bg-violet-50 text-violet-700 border-violet-500"
                      }`}>{course.status === "COMPLETED" ? "Completed" : "Active"}</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 line-clamp-2">{course.description}</p>
                  </div>

                  <div className="flex items-center gap-4 mt-3 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-zinc-100 text-[11px] font-medium text-zinc-600">
                      {categoryLabels[course.category] || course.category}
                    </span>
                    <span className="text-[11px] text-zinc-400">{course.lectureCount} Lectures</span>
                    <span className="text-[11px] text-zinc-400">{course.examCount} Exams</span>
                    <span className="text-[11px] text-zinc-400">Semester {course.semester}</span>
                    <span className="ml-auto px-3 py-1.5 bg-[#40BF93] text-white rounded-lg text-xs font-semibold opacity-0 group-hover:opacity-100 transition">
                      View More
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

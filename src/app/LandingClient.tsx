"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
/* eslint-disable @next/next/no-img-element */

const courses = [
  { key: "arabic", title: "Arabic Grammar", sub: "Free Course", lessons: 20, color: "bg-[#67CCF6]", icon: "languages" },
  { key: "tajweed", title: "Tajweed", sub: "Paid Batch", lessons: 24, color: "bg-[#FF7D6B]", icon: "audio" },
  { key: "fard-uloom", title: "Fard Uloom", sub: "Paid Batch", lessons: 18, color: "bg-[#468FF2]", icon: "sparkles" },
  { key: "aalimah", title: "Aalimah Course", sub: "Dars-e-Nizami", lessons: 32, color: "bg-[#33C48D]", icon: "scale" },
];

const tracks = {
  student: {
    label: "New Student",
    price: "Free",
    features: [
      "Free Arabic Grammar course with YouTube lessons",
      "Personal progress tracker & lesson attendance",
      "Submit assignments & receive Muallimah feedback",
    ],
  },
  certification: {
    label: "Paid Courses",
    price: "From $49",
    features: [
      "Tajweed, Fard Uloom & Dars-e-Nizami (Aalimah)",
      "Proctored exams with fullscreen & tab-switch lock",
      "Official certificates & downloadable resources",
    ],
  },
  teacher: {
    label: "Tarbiyah Sessions",
    price: "Free",
    features: [
      "Islamic lectures, reminders & beneficial talks",
      "Free for all students — no payment required",
      "Guidance related to Deen & Islamic knowledge",
    ],
  },
};

const courseDetails: Record<string, { badge: string; title: string; desc: string }> = {
  arabic: { badge: "Free · 20 Lessons", title: "Arabic Grammar", desc: "Learn Arabic fundamentals including Nahw, Sarf, grammar rules, vocabulary, reading and writing skills. All lessons hosted on YouTube — completely free!" },
  tajweed: { badge: "Paid · 24 Lessons", title: "Tajweed", desc: "Master the rules of Quranic recitation including Makharij, articulation points, and proper pronunciation with guided demonstrations." },
  "fard-uloom": { badge: "Paid · 18 Lessons", title: "Fard Uloom", desc: "Essential Islamic knowledge covering Aqeedah, Fiqh of worship, and core obligations every Muslim should know." },
  aalimah: { badge: "Paid · 32 Lessons", title: "Dars-e-Nizami (Aalimah Course)", desc: "Comprehensive Islamic scholarship program covering Tafsir, Hadith, Fiqh, Usul, Arabic, and other classical Islamic sciences." },
  bundle: { badge: "All Courses", title: "Complete Islamic Studies", desc: "Access all courses including Arabic Grammar, Tajweed, Fard Uloom, and the Aalimah Course with assignment submission and Muallimah feedback." },
  certificates: { badge: "Exam Integrity Built In", title: "Verified Certificates & Proctored Exams", desc: "Every certification exam enforces fullscreen lock, tab-switch detection, and disabled copy/paste. Passing students earn a downloadable, verifiable certificate." },
};

function IconSVG({ name }: { name: string }) {
  switch (name) {
    case "sparkles":
      return <svg className="w-8 h-8 text-zinc-900/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" /></svg>;
    case "scale":
      return <svg className="w-8 h-8 text-zinc-900/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.97zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.97z" /></svg>;
    case "languages":
      return <svg className="w-8 h-8 text-zinc-900/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" /></svg>;
    case "audio":
      return <svg className="w-8 h-8 text-zinc-900/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" /></svg>;
    default:
      return <svg className="w-8 h-8 text-zinc-900/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>;
  }
}

export default function LandingClient() {
  const [activeTrack, setActiveTrack] = useState<"student" | "certification" | "teacher">("student");
  const [modalCourse, setModalCourse] = useState<string | null>(null);
  const [showEnroll, setShowEnroll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const track = tracks[activeTrack];
  const courseData = modalCourse ? courseDetails[modalCourse] : null;

  const filteredOut = (keywords: string) => {
    if (!searchQuery.trim()) return false;
    return !keywords.toLowerCase().includes(searchQuery.toLowerCase());
  };

  return (
    <div className="min-h-screen p-3 sm:p-6 flex items-center justify-center bg-gray-100">
      {/* Main App Shell */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[1380px] bg-white rounded-[28px] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-zinc-200/70"
      >
        {/* LEFT: Main Canvas */}
        <div className="flex-1 p-6 sm:p-10 flex flex-col justify-between">
          {/* Top Navbar */}
          <header className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-zinc-900">
              <div className="w-9 h-9 rounded-xl bg-zinc-900 text-white flex items-center justify-center">
                <svg className="w-5 h-5 text-[#40BF93]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
              </div>
              <span>LinguaLearn</span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600">
              <a href="#courses" className="hover:text-zinc-900 transition">Check Courses</a>
              <button onClick={() => setModalCourse("certificates")} className="hover:text-zinc-900 transition">Certificates</button>
              <Link href="/login" className="hover:text-zinc-900 transition">Sign In</Link>
              <Link href="/register" className="bg-zinc-900 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition">
                Enroll Now
              </Link>
            </nav>

            <Link href="/register" className="md:hidden bg-zinc-900 text-white px-4 py-2 rounded-full text-xs font-semibold">
              Enroll
            </Link>
          </header>

          {/* Hero Section */}
          <main className="my-10 lg:my-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-center max-w-2xl mx-auto mb-8"
            >
              <p className="text-sm font-semibold text-[#40BF93] mb-2 uppercase tracking-wide">Admissions Open for 2027</p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 mb-3">
                Discover Islamic Knowledge
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-700 mb-5">
                Strengthen Your Deen
              </h2>
              <p className="text-sm text-zinc-500 max-w-lg mx-auto mb-4 leading-relaxed">
                Learn, understand and <em>practice</em> Islam through structured online education, authentic knowledge and qualified teachers.
              </p>
              <p className="text-xs text-zinc-400 max-w-lg mx-auto mb-6">
                Explore our <strong className="text-zinc-600">Free</strong> and <strong className="text-zinc-600">Paid Courses</strong>, thoughtfully designed to make Islamic education accessible to students around the world.
              </p>

              <div className="flex items-center justify-center gap-3 mb-6">
                <a href="#courses" className="bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition inline-flex items-center gap-2">
                  Explore Courses <span aria-hidden>→</span>
                </a>
                <Link href="/register" className="border border-zinc-300 hover:border-zinc-400 text-zinc-700 text-sm font-semibold px-6 py-2.5 rounded-full transition">
                  Join Our Academy
                </Link>
              </div>

              <div className="flex items-center justify-center gap-6 text-xs text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#40BF93]" /> Free Courses
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#468FF2]" /> Paid Courses
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF7D6B]" /> Learn at Your Own Pace
                </span>
              </div>

              {/* Search Bar */}
              <div className="relative flex items-center bg-white border border-zinc-200 rounded-full p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-zinc-900/10 max-w-xl mx-auto mt-6">
                <svg className="w-5 h-5 text-zinc-400 ml-4 mr-2 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                <input
                  type="text"
                  placeholder="Search Arabic Grammar, Tajweed, Fard Uloom, Aalimah..."
                  className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none py-2"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition shrink-0">
                  Search
                </button>
              </div>
            </motion.div>

            {/* Bento Grid */}
            <div id="courses" className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Left 2x1 + 1x1 block */}
              <div className="md:col-span-5 grid grid-cols-2 gap-4">
                {/* Aqeedah */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  whileHover={{ y: -3, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.12)" }}
                  onClick={() => setModalCourse("aqeedah")}
                  className={`cursor-pointer rounded-3xl p-5 bg-[#67CCF6] text-zinc-900 flex flex-col justify-between min-h-[165px] relative overflow-hidden text-left transition-all ${filteredOut("aqeedah creed belief") ? "opacity-30 scale-[0.98]" : ""}`}
                >
                  <div className="flex justify-end"><IconSVG name="sparkles" /></div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Aqeedah</h3>
                    <p className="text-xs font-medium text-zinc-900/75 mt-1">Core Beliefs &amp; Creed</p>
                    <span className="inline-block mt-2.5 text-[11px] font-semibold bg-white/60 px-2.5 py-0.5 rounded-full">18 Lessons</span>
                  </div>
                </motion.button>

                {/* Fiqh */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ y: -3, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.12)" }}
                  onClick={() => setModalCourse("fiqh")}
                  className={`cursor-pointer rounded-3xl p-5 bg-[#FF7D6B] text-zinc-900 flex flex-col justify-between min-h-[165px] relative overflow-hidden text-left transition-all ${filteredOut("fiqh jurisprudence worship") ? "opacity-30 scale-[0.98]" : ""}`}
                >
                  <div className="flex justify-end"><IconSVG name="scale" /></div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Fiqh</h3>
                    <p className="text-xs font-medium text-zinc-900/75 mt-1">Jurisprudence &amp; Worship</p>
                    <span className="inline-block mt-2.5 text-[11px] font-semibold bg-white/60 px-2.5 py-0.5 rounded-full">24 Lessons</span>
                  </div>
                </motion.button>

                {/* Bundle: Hadith, Tafsir, Seerah, History */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  whileHover={{ y: -3, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.12)" }}
                  onClick={() => setModalCourse("bundle")}
                  className={`col-span-2 cursor-pointer rounded-3xl p-6 bg-[#B2E1E8] text-zinc-900 flex flex-col justify-between min-h-[160px] relative overflow-hidden text-left transition-all ${filteredOut("hadith tafsir seerah history") ? "opacity-30 scale-[0.98]" : ""}`}
                >
                  <div>
                    <h3 className="font-bold text-lg leading-snug">
                      Hadith &bull; Tafsir &bull; Seerah &bull; Islamic History
                    </h3>
                  </div>
                  <div className="flex items-end justify-between gap-3 mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-[11px] font-semibold bg-white/70 px-3 py-1 rounded-full">4 Core Subjects</span>
                      <span className="text-[11px] font-semibold bg-white/70 px-3 py-1 rounded-full">Comprehensive Curriculum</span>
                    </div>
                    <IconSVG name="book" />
                  </div>
                </motion.button>
              </div>

              {/* Center Tall Card: Certificates & Exams */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -3, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.12)" }}
                onClick={() => setModalCourse("certificates")}
                className="md:col-span-4 cursor-pointer rounded-3xl p-6 bg-[#40BF93] text-zinc-900 flex flex-col justify-between min-h-[340px] relative overflow-hidden text-left transition-all"
              >
                <div className="relative z-10">
                  <h3 className="font-bold text-xl leading-snug">
                    Earn Verified Certificates &amp; Proctored Exams
                  </h3>
                  <p className="text-xs font-medium text-zinc-900/80 mt-2 leading-relaxed">
                    Anti-cheat proctoring, fullscreen lock, tab-switch detection &amp; official certifications.
                  </p>
                </div>
                <div className="mt-4 flex items-end justify-center relative z-10">
                  <img
                    src="/illustrations/hero-cert.webp"
                    alt="Student holding verified certificate"
                    className="w-full max-h-[210px] object-contain rounded-2xl"
                  />
                </div>
              </motion.button>

              {/* Right 1x2 block */}
              <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
                {/* Arabic */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  whileHover={{ y: -3, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.12)" }}
                  onClick={() => setModalCourse("arabic")}
                  className={`cursor-pointer rounded-3xl p-5 bg-[#468FF2] text-zinc-900 flex flex-col justify-between min-h-[165px] relative overflow-hidden text-left transition-all ${filteredOut("arabic grammar vocab") ? "opacity-30 scale-[0.98]" : ""}`}
                >
                  <div className="flex justify-end"><IconSVG name="languages" /></div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Arabic</h3>
                    <p className="text-xs font-medium text-zinc-900/75 mt-1">Grammar &amp; Vocab</p>
                    <span className="inline-block mt-2.5 text-[11px] font-semibold bg-white/60 px-2.5 py-0.5 rounded-full">32 Lessons</span>
                  </div>
                </motion.button>

                {/* Tajweed */}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ y: -3, boxShadow: "0 12px 24px -8px rgba(0,0,0,0.12)" }}
                  onClick={() => setModalCourse("tajweed")}
                  className={`cursor-pointer rounded-3xl p-5 bg-[#33C48D] text-zinc-900 flex flex-col justify-between min-h-[165px] relative overflow-hidden text-left transition-all ${filteredOut("tajweed quran recitation") ? "opacity-30 scale-[0.98]" : ""}`}
                >
                  <div className="flex justify-end"><IconSVG name="audio" /></div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Tajweed</h3>
                    <p className="text-xs font-medium text-zinc-900/75 mt-1">Recitation &amp; Rules</p>
                    <span className="inline-block mt-2.5 text-[11px] font-semibold bg-white/60 px-2.5 py-0.5 rounded-full">20 Lessons</span>
                  </div>
                </motion.button>
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-zinc-500 pt-2 border-t border-zinc-100">
            <div className="flex items-center gap-4">
              <a href="#courses" className="hover:text-zinc-900 transition">Courses</a>
              <span className="text-zinc-300">|</span>
              <button onClick={() => setModalCourse("certificates")} className="hover:text-zinc-900 transition">Certificates</button>
              <span className="text-zinc-300">|</span>
              <Link href="/login" className="hover:text-zinc-900 transition">Sign In</Link>
            </div>
            <span className="text-zinc-400">&copy; 2026 LinguaLearn</span>
          </footer>
        </div>

        {/* RIGHT: Sidebar */}
        <aside className="w-full lg:w-[360px] bg-[#F6F7F8] p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-zinc-200/70">
          <div>
            <div className="flex items-center justify-between mb-5">
              <svg className="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5-3L16.5 18m0 0L12 13.5M16.5 18V4.5" /></svg>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#40BF93] bg-[#40BF93]/10 px-2.5 py-1 rounded-full">Self-Paced LMS</span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 leading-tight">
              Start Your Learning Track.
            </h2>
            <p className="text-xs font-medium text-zinc-500 mt-1.5 mb-5">Pick your learning track</p>

            {/* 3 Track Cards */}
            <div className="space-y-3">
              {/* Track 1: New Student */}
              <button
                onClick={() => setActiveTrack("student")}
                className={`w-full text-left rounded-2xl bg-[#18181B] text-white p-3.5 border-2 flex items-center justify-between gap-3 overflow-hidden h-[96px] transition-all ${activeTrack === "student" ? "border-[#18181B] shadow-[0_0_0_2px_#18181B]" : "border-transparent"}`}
              >
                <div className="pl-1">
                  <p className="text-[11px] text-zinc-400 font-medium">I am a</p>
                  <p className="text-sm font-bold leading-tight">New Student</p>
                </div>
                <img
                  src="/illustrations/hero-student.webp"
                  alt="New Student"
                  className="w-[140px] h-[74px] object-cover rounded-xl shrink-0"
                />
              </button>

              {/* Track 2: Seeking Certification */}
              <button
                onClick={() => setActiveTrack("certification")}
                className={`w-full text-left rounded-2xl bg-[#3B82F6] text-white p-3.5 border-2 flex items-center justify-between gap-3 overflow-hidden h-[96px] transition-all ${activeTrack === "certification" ? "border-[#18181B] shadow-[0_0_0_2px_#18181B]" : "border-transparent"}`}
              >
                <div className="pl-1">
                  <p className="text-[11px] text-blue-100 font-medium">Seeking</p>
                  <p className="text-sm font-bold leading-tight">Certification</p>
                </div>
                <img
                  src="/illustrations/hero-cert.webp"
                  alt="Seeking Certification"
                  className="w-[140px] h-[74px] object-cover rounded-xl shrink-0"
                />
              </button>

              {/* Track 3: Teacher / Academy */}
              <button
                onClick={() => setActiveTrack("teacher")}
                className={`w-full text-left rounded-2xl bg-[#18181B] text-white p-3.5 border-2 flex items-center justify-between gap-3 overflow-hidden h-[96px] transition-all ${activeTrack === "teacher" ? "border-[#18181B] shadow-[0_0_0_2px_#18181B]" : "border-transparent"}`}
              >
                <div className="pl-1">
                  <p className="text-[11px] text-zinc-400 font-medium">Teacher /</p>
                  <p className="text-sm font-bold leading-tight">Academy</p>
                </div>
                <img
                  src="/illustrations/hero-teacher.webp"
                  alt="Teacher and Academy"
                  className="w-[140px] h-[74px] object-cover rounded-xl shrink-0"
                />
              </button>
            </div>

            {/* Track Details */}
            <motion.div
              key={activeTrack}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6 bg-white rounded-2xl p-4 border border-zinc-200/80 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900">
                  Included in {track.label}
                </h3>
                <span className="text-xs font-bold text-[#40BF93]">{track.price}</span>
              </div>
              <ul className="space-y-2.5 text-xs text-zinc-600">
                {track.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#40BF93] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium text-zinc-500">Secure checkout via Stripe</span>
            <Link
              href="/register"
              className="bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold px-6 py-3 rounded-xl transition shadow-sm"
            >
              Enroll Now
            </Link>
          </div>
        </aside>
      </motion.div>

      {/* Course Preview Modal */}
      {modalCourse && courseData && (
        <div className="fixed inset-0 bg-zinc-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setModalCourse(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-zinc-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setModalCourse(null)} className="absolute top-5 right-5 text-zinc-400 hover:text-zinc-900">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#40BF93]/15 text-[#228B67] mb-3">
              {courseData.badge}
            </span>
            <h2 className="text-2xl font-extrabold text-zinc-900">{courseData.title}</h2>
            <p className="text-sm text-zinc-600 mt-2 leading-relaxed">{courseData.desc}</p>

            <div className="mt-5 p-4 rounded-2xl bg-zinc-50 border border-zinc-200/70 space-y-2">
              <p className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Exam Integrity &amp; Requirements</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { icon: "maximize", label: "Fullscreen Lock" },
                  { icon: "eye-off", label: "Tab Switch Detection" },
                  { icon: "clipboard", label: "Copy/Paste Disabled" },
                ].map((item) => (
                  <span key={item.label} className="text-[11px] font-medium bg-white border border-zinc-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button onClick={() => setModalCourse(null)} className="text-sm font-medium text-zinc-500 hover:text-zinc-900 px-4 py-2.5">
                Close
              </button>
              <Link
                href="/register"
                className="bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition"
              >
                Enroll via Stripe
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

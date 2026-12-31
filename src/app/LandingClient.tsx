"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
/* eslint-disable @next/next/no-img-element */

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0, 0, 0.2, 1] as const } }),
};

export default function LandingClient() {
  const [contactTab, setContactTab] = useState<"sayhi" | "quote">("sayhi");

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-900 overflow-x-hidden">

      {/* ─── NAVBAR ─── */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center">
              <svg className="w-4 h-4 text-[#40BF93]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
            </div>
            Lingua<span className="text-[#40BF93]">Learn</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <a href="#about" className="hover:text-zinc-900 transition">Our Courses</a>
            <a href="#features" className="hover:text-zinc-900 transition">How It Works</a>
            <a href="#pricing" className="hover:text-zinc-900 transition">Plans</a>
            <a href="#contact" className="hover:text-zinc-900 transition">Get in Touch</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:inline-block text-sm font-medium text-zinc-600 hover:text-zinc-900 transition">Sign In</Link>
            <Link href="/register" className="bg-[#40BF93] hover:bg-[#36a880] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">
              Begin Your Journey
            </Link>
          </div>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 pt-16 pb-10 lg:pt-24 lg:pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div initial="hidden" animate="visible" className="space-y-6">
            <motion.h1 variants={fadeUp} custom={0} className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight">
              Discover Islamic Knowledge,{" "}
              <span className="text-[#40BF93]">Strengthen Your Deen</span>
            </motion.h1>
            <motion.div variants={fadeUp} custom={1} className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {["bg-amber-400", "bg-rose-400", "bg-sky-400", "bg-emerald-400"].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-[10px] font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-xs font-semibold bg-zinc-100 px-3 py-1.5 rounded-full">500+ Students Learning Worldwide</span>
            </motion.div>
            <motion.div variants={fadeUp} custom={2} className="flex flex-wrap gap-3">
              <Link href="/register" className="bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold px-6 py-3 rounded-full transition inline-flex items-center gap-2">
                Explore Courses <span>→</span>
              </Link>
              <Link href="/register" className="border border-zinc-300 hover:border-zinc-400 text-zinc-700 text-sm font-semibold px-6 py-3 rounded-full transition inline-flex items-center gap-2">
                Join Our Academy <span>↗</span>
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} custom={3} className="flex items-start gap-3 pt-4">
              <div className="flex -space-x-2">
                {["/illustrations/hero-student.webp", "/illustrations/hero-teacher.webp", "/illustrations/hero-cert.webp"].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div>
                <p className="text-sm font-bold">
                  <span className="text-[#40BF93]">▲</span> 500+ Students
                </p>
                <p className="text-xs text-zinc-500 max-w-xs">Join a growing community of students seeking authentic Islamic knowledge from qualified teachers.</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — description + illustration collage */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="space-y-6">
            <p className="text-sm text-zinc-500 leading-relaxed max-w-md">
              Begin your journey into the Islamic sciences — from Arabic and Tajweed to Fiqh and Aqeedah — with guided lessons, qualified teachers, and a supportive learning community.
            </p>
            <div className="relative">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FFF3E0] rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-semibold text-zinc-600">Arabic Grammar</div>
                  <div className="text-2xl font-extrabold">Free</div>
                  <div className="text-[10px] text-zinc-500">20 Lessons · YouTube</div>
                </div>
                <div className="bg-[#E8F5E9] rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-semibold text-zinc-600">Tajweed</div>
                  <div className="text-2xl font-extrabold">$49</div>
                  <div className="text-[10px] text-zinc-500">24 Lessons · Certified</div>
                </div>
                <div className="bg-[#EDE7F6] rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-semibold text-zinc-600">Fard Uloom</div>
                  <div className="text-2xl font-extrabold">$49</div>
                  <div className="text-[10px] text-zinc-500">18 Lessons · Essentials</div>
                </div>
                <div className="bg-[#FCE4EC] rounded-2xl p-4 space-y-2">
                  <div className="text-xs font-semibold text-zinc-600">Aalimah Course</div>
                  <div className="text-2xl font-extrabold">$99</div>
                  <div className="text-[10px] text-zinc-500">32 Lessons · Dars-e-Nizami</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── SCROLLING MARQUEE ─── */}
      <div className="border-y border-zinc-200 bg-white py-4 overflow-hidden">
        <motion.div
          animate={{ x: [0, -1200] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex items-center gap-8 whitespace-nowrap text-sm font-medium text-zinc-700"
        >
          {[
            "Authentic Islamic Knowledge", "Proctored Exams", "Verified Certificates", "Assignment Submission",
            "Qualified Muallimah Guidance", "Video Lessons", "Tarbiyah Sessions", "Secure Enrollment",
            "Authentic Islamic Knowledge", "Proctored Exams", "Verified Certificates", "Assignment Submission",
            "Qualified Muallimah Guidance", "Video Lessons", "Tarbiyah Sessions", "Secure Enrollment",
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-3">
              <span className="text-[#40BF93]">✦</span> {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ─── FEATURES ─── */}
      <section id="features" className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-28 relative">
        <div className="absolute top-12 left-6 text-[6rem] sm:text-[8rem] font-extrabold text-zinc-100 select-none pointer-events-none leading-none">
          HOW IT WORKS
        </div>
        <div className="relative z-10">
          <div className="grid md:grid-cols-2 gap-8 mb-14">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Everything you need to study the Islamic sciences
            </motion.h2>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="text-sm text-zinc-500 leading-relaxed max-w-md">
              From enrolling in a course to earning your certificate — here is how your learning journey unfolds at LinguaLearn.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {/* Feature 1 — yellow */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
              className="bg-[#FFF8E1] rounded-3xl p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <svg className="w-5 h-5 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              </div>
              <h3 className="text-lg font-bold">Learn at Your Own Pace</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">Study Arabic Grammar for free, or enroll in Tajweed, Fard Uloom, or the full Aalimah program. Each course includes video lessons, reading materials, and guidance from your Muallimah.</p>
              <div className="bg-white rounded-2xl p-4 border border-zinc-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#40BF93]/10 flex items-center justify-center text-[#40BF93] font-bold text-sm">LL</div>
                  <div>
                    <div className="text-sm font-bold">LinguaLearn Academy</div>
                    <div className="text-[11px] text-zinc-400">4 Courses · Free & Paid</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature 2 — lavender */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="bg-[#EDE7F6] rounded-3xl p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <svg className="w-5 h-5 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
              </div>
              <h3 className="text-lg font-bold">Stay on Track with Your Studies</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">See which lessons you have completed, check your attendance, and review your scores. Submit assignments and receive personalized feedback from your Muallimah.</p>
              <div className="bg-white rounded-2xl p-4 border border-zinc-100">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold">Course Progress</div>
                  <div className="text-xs text-zinc-400">This Semester</div>
                </div>
                <div className="mt-3 flex items-end gap-1.5 h-12">
                  {[40, 65, 80, 55, 90, 70, 85].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i === 4 ? "#40BF93" : "#E5E7EB" }} />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Feature 3 — pink */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="bg-[#FCE4EC] rounded-3xl p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <svg className="w-5 h-5 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
              </div>
              <h3 className="text-lg font-bold">Earn Your Certificate with Integrity</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">Complete your course exams in a secure environment — fullscreen mode, no tab switching, and no copying. Pass your exams honestly and receive a verified certificate of completion.</p>
              <div className="bg-white rounded-2xl p-4 border border-zinc-100 flex items-center gap-3">
                <div className="flex gap-2">
                  {["Fullscreen Lock", "Tab Detection", "No Copy/Paste"].map((l) => (
                    <span key={l} className="text-[10px] font-medium bg-zinc-100 px-2 py-1 rounded-lg">{l}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Feature 4 — mint */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={3}
              className="bg-[#E0F2F1] rounded-3xl p-7 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <svg className="w-5 h-5 text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" /></svg>
              </div>
              <h3 className="text-lg font-bold">Tarbiyah Sessions & Community</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">Join free Tarbiyah sessions — Islamic lectures, reminders, and beneficial talks to nourish your soul alongside your studies. Support the academy through voluntary contributions.</p>
              <div className="bg-white rounded-2xl p-4 border border-zinc-100">
                <div className="flex items-center gap-4">
                  <img src="/illustrations/hero-student.webp" alt="" className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <div className="text-sm font-bold">Tarbiyah Sessions</div>
                    <div className="text-[11px] text-zinc-500">Free for all students</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT + STATS ─── */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Explore Our Free & Paid Courses</h2>
            <p className="text-sm text-zinc-500 mt-3 max-w-xl mx-auto leading-relaxed">
              Whether you are just beginning or continuing your studies, we have courses in Arabic, Tajweed, Fiqh, Aqeedah, Hadith, Seerah, and more — taught by qualified teachers.
            </p>
          </motion.div>

          {/* Course cards row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
            {[
              { name: "Arabic Grammar", img: "/courses/arabic-grammar.webp" },
              { name: "Tajweed", img: "/courses/tajweed.webp" },
              { name: "Fard Uloom", img: "/courses/farz-al-uloom.webp" },
              { name: "Hadith", img: "/courses/hadith.webp" },
              { name: "Fiqh", img: "/courses/fiqh.webp" },
              { name: "Arabic", img: "/courses/arabic.webp" },
              { name: "Aqeedah", img: "/courses/aqeedah.webp" },
              { name: "Seerah", img: "/courses/seerah.webp" },
              { name: "Dars-e-Nizami", img: "/courses/dars-e-nizami.webp" },
            ].map((c) => (
              <motion.div key={c.name} whileHover={{ y: -6, scale: 1.03 }} className="rounded-2xl overflow-hidden shadow-sm cursor-pointer transition-all border border-zinc-100 hover:shadow-lg group">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3 bg-white text-center">
                  <div className="text-xs font-bold text-zinc-800">{c.name}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievement banner */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
            className="bg-[#40BF93] rounded-2xl p-5 flex flex-wrap items-center justify-center gap-8 text-white mb-14">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-7.54 0" /></svg>
              <div>
                <div className="text-xs font-medium text-white/80">Achievements</div>
                <div className="text-sm font-bold">Recognized for Excellence in Islamic Education</div>
              </div>
            </div>
            <div className="w-px h-8 bg-white/30 hidden sm:block" />
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" /></svg>
              <div>
                <div className="text-xs font-medium text-white/80">Education</div>
                <div className="text-sm font-bold">Verified Certificates Upon Completion</div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 text-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <div className="text-4xl sm:text-5xl font-extrabold"><AnimatedCounter target={500} suffix="+" /></div>
              <div className="text-xs text-zinc-500 mt-2">Students Studying With Us Worldwide</div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <div className="text-4xl sm:text-5xl font-extrabold"><AnimatedCounter target={4} /></div>
              <div className="text-xs text-zinc-500 mt-2">Islamic Sciences You Can Study</div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}>
              <div className="text-4xl sm:text-5xl font-extrabold"><AnimatedCounter target={98} suffix="%" /></div>
              <div className="text-xs text-zinc-500 mt-2">Student Satisfaction Rate</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-28 relative">
        <div className="absolute top-12 left-6 text-[6rem] sm:text-[8rem] font-extrabold text-zinc-100 select-none pointer-events-none leading-none">
          PRICING
        </div>
        <div className="relative z-10">
          <div className="grid md:grid-cols-2 gap-8 mb-14">
            <div>
              <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Choose the path that suits your learning
              </motion.h2>
              <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="text-sm text-zinc-500 mt-3">
                Start with our free Arabic Grammar course, or enroll in a paid course to access exams, certificates, and Muallimah feedback.
              </motion.p>
            </div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="border border-zinc-200 rounded-2xl p-5">
              <h3 className="text-sm font-bold mb-3">Every student receives:</h3>
              <ul className="space-y-2">
                {["Free Arabic Grammar course", "Personal progress tracker", "Assignment submission & feedback", "Access to Tarbiyah sessions", "Secure online enrollment"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-zinc-600">
                    <svg className="w-4 h-4 text-[#40BF93] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { name: "Free", price: "$0.00", sub: "/forever", desc: "Begin with our free Arabic Grammar course — video lessons, no fees, no commitment. Start learning right away.", cta: "Start Learning", ctaStyle: "bg-zinc-900 text-white" },
              { name: "Individual Course", price: "$49", sub: "/course", desc: "Enroll in Tajweed, Fard Uloom, or any paid course. Includes video lessons, exams, Muallimah feedback, and a certificate.", cta: "Enroll Now", ctaStyle: "bg-[#40BF93] text-white" },
              { name: "Aalimah Program", price: "Custom", sub: "", desc: "The complete Dars-e-Nizami path covering all Islamic sciences — for those committed to in-depth study.", cta: "Enquire", ctaStyle: "border border-zinc-300 text-zinc-700" },
            ].map((plan, i) => (
              <motion.div key={plan.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
                className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg transition-shadow">
                <div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className="text-xs text-zinc-500 mt-1 mb-4 leading-relaxed">{plan.desc}</p>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-xs text-zinc-400 align-super">$</span>
                    <span className="text-3xl font-extrabold">{plan.price.replace("$", "")}</span>
                    <span className="text-xs text-zinc-400">{plan.sub}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">One-time enrollment</p>
                </div>
                <Link href="/register" className={`mt-6 inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition ${plan.ctaStyle}`}>
                  {plan.cta} <span>→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="bg-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-12 left-6 text-[6rem] sm:text-[8rem] font-extrabold text-zinc-100 select-none pointer-events-none leading-none">
          TESTIMONIALS
        </div>
        <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-extrabold text-center mb-14">
            What our students say about their journey
          </motion.h2>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
            className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
            <div className="flex justify-center">
              <img src="/illustrations/hero-student.webp" alt="Student testimonial" className="w-64 h-80 object-cover rounded-3xl shadow-lg" />
            </div>
            <div className="space-y-5">
              <p className="text-sm text-zinc-600 leading-relaxed">
                &ldquo;Alhamdulillah, studying here has completely changed how I approach seeking knowledge. The lessons are clear, the Muallimah is supportive, and the structure keeps me consistent. I feel like I am truly growing in my Deen.&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Student of Knowledge</p>
                <div className="flex gap-2">
                  <button className="w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-400 hover:text-zinc-900 transition">←</button>
                  <button className="w-8 h-8 rounded-full bg-[#40BF93] flex items-center justify-center text-white">→</button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section id="contact" className="max-w-7xl mx-auto px-6 sm:px-10 py-20 lg:py-28 relative">
        <div className="absolute top-12 left-6 text-[6rem] sm:text-[8rem] font-extrabold text-zinc-100 select-none pointer-events-none leading-none">
          CONTACT US
        </div>
        <div className="relative z-10">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-extrabold text-center mb-3">
            Have a Question? We Would Love to Hear from You
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="text-center text-sm text-zinc-500 mb-12">
            Whether you need help choosing a course, have a question about enrollment, or want to learn more — reach out to us.
          </motion.p>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
            className="grid md:grid-cols-2 gap-8 bg-white border border-zinc-200 rounded-3xl p-8 max-w-4xl mx-auto">
            <div>
              <div className="flex gap-4 mb-6">
                <button onClick={() => setContactTab("sayhi")} className={`flex items-center gap-2 text-sm font-medium ${contactTab === "sayhi" ? "text-zinc-900" : "text-zinc-400"}`}>
                  <span className={`w-3 h-3 rounded-full border-2 ${contactTab === "sayhi" ? "border-[#40BF93] bg-[#40BF93]" : "border-zinc-300"}`} />
                  Say Hi
                </button>
                <button onClick={() => setContactTab("quote")} className={`flex items-center gap-2 text-sm font-medium ${contactTab === "quote" ? "text-zinc-900" : "text-zinc-400"}`}>
                  <span className={`w-3 h-3 rounded-full border-2 ${contactTab === "quote" ? "border-[#40BF93] bg-[#40BF93]" : "border-zinc-300"}`} />
                  Get a Quote
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-zinc-700 block mb-1">Name</label>
                  <input type="text" placeholder="Name" className="w-full border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-700 block mb-1">Email*</label>
                  <input type="email" placeholder="Email" className="w-full border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-zinc-700 block mb-1">Message*</label>
                  <textarea placeholder="Message" rows={4} className="w-full border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] resize-none" />
                </div>
                <button className="w-full bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-semibold py-3 rounded-lg transition">
                  Send Message
                </button>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <img src="/illustrations/hero-cert.webp" alt="" className="w-full max-h-[300px] object-contain rounded-2xl" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 pb-10">
        <div className="bg-[#40BF93] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
            </div>
            <div className="text-white">
              <h3 className="text-lg font-bold">Stay Connected</h3>
              <p className="text-xs text-white/80">Get notified about new courses, Tarbiyah sessions, and academy updates.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 sm:w-64 bg-white/20 border border-white/30 rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30" />
            <button className="bg-white text-[#40BF93] text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-white/90 transition shrink-0">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-zinc-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 font-bold text-lg mb-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#40BF93]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
                </div>
                Lingua<span className="text-[#40BF93]">Learn</span>
              </div>
              <p className="text-xs text-zinc-500">Seek knowledge from the cradle to the grave.</p>
            </div>
            {[
              { title: "LinguaLearn", links: ["Courses", "Pricing", "About"] },
              { title: "Courses", links: ["Arabic Grammar", "Tajweed", "Fard Uloom", "Hadith", "Fiqh", "Aqeedah", "Seerah", "Dars-e-Nizami"] },
              { title: "Support", links: ["Help", "FAQ", "Contact"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-xs text-zinc-500 hover:text-zinc-900 transition">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-100 pt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-400">&copy; 2027 LinguaLearn. All rights reserved.</p>
            <p className="text-xs text-zinc-400">Designed and developed by <span className="font-medium text-zinc-600">ZulkerNyne</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}

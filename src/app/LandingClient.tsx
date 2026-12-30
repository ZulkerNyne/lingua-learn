"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
/* eslint-disable @next/next/no-img-element */
import {
  AqeedahIcon,
  FiqhIcon,
  ArabicIcon,
  HadithIcon,
  TafsirIcon,
  SeerahIcon,
  TajweedIcon,
  HistoryIcon,
} from "@/components/illustrations/CategoryIcons";

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(end / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [inView, end]);

  return <div ref={ref}>{count}{suffix}</div>;
}

function FloatingCard({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" as const }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function FAQItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button onClick={onClick} className="w-full flex items-center justify-between py-5 text-left group">
        <span className="text-base font-medium text-secondary group-hover:text-primary transition pr-4">{q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-2xl text-primary flex-shrink-0 leading-none"
        >+</motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-gray-500 text-sm leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const categories = [
  { title: "Aqeedah", desc: "Study the fundamentals of Islamic creed and belief system.", color: "bg-purple-50", hoverBorder: "hover:border-purple-300", Icon: AqeedahIcon },
  { title: "Fiqh", desc: "Islamic jurisprudence covering worship, transactions, and daily life.", color: "bg-pink-50", hoverBorder: "hover:border-pink-300", Icon: FiqhIcon },
  { title: "Arabic", desc: "Learn Arabic fundamentals including grammar, vocabulary, and reading.", color: "bg-sky-50", hoverBorder: "hover:border-sky-300", Icon: ArabicIcon },
  { title: "Hadith", desc: "Study of Prophetic traditions, authentication and categorization.", color: "bg-green-50", hoverBorder: "hover:border-green-300", Icon: HadithIcon },
  { title: "Tafsir", desc: "Quranic exegesis covering interpretation and understanding.", color: "bg-amber-50", hoverBorder: "hover:border-amber-300", Icon: TafsirIcon },
  { title: "Seerah", desc: "The biography of Prophet Muhammad (peace be upon him).", color: "bg-rose-50", hoverBorder: "hover:border-rose-300", Icon: SeerahIcon },
  { title: "Tajweed", desc: "Rules of proper Quranic recitation and pronunciation.", color: "bg-teal-50", hoverBorder: "hover:border-teal-300", Icon: TajweedIcon },
  { title: "History", desc: "Islamic civilization, contributions, and historical events.", color: "bg-indigo-50", hoverBorder: "hover:border-indigo-300", Icon: HistoryIcon },
];

const faqs = [
  { q: "Is this platform really free?", a: "Yes! All courses, lectures, and exams are completely free. We believe quality Islamic education should be accessible to everyone regardless of financial means." },
  { q: "How are the exams conducted?", a: "Exams are taken online in a secure, proctored environment. The system monitors tab switches, enforces fullscreen mode, and disables copy-paste to ensure exam integrity." },
  { q: "Do I get a certificate after passing?", a: "Yes, upon successfully passing an exam with a score of 70% or above, you can download a personalized certificate with a unique verification ID." },
  { q: "What subjects are available?", a: "We offer courses in Aqeedah, Fiqh, Arabic Language, Hadith Sciences, Tafsir, Seerah, Tajweed, and Islamic History — all taught by qualified instructors." },
  { q: "Can I access the platform on mobile?", a: "Yes, the platform is fully responsive and works on all devices including phones, tablets, and desktop computers." },
];

const testimonials = [
  { name: "Fatimah Z.", role: "Student, Aqeedah", text: "The structured curriculum made learning so much easier. The proctored exams gave my certificate real credibility.", avatar: "F" },
  { name: "Ahmed K.", role: "Student, Arabic", text: "Finally a platform that takes Islamic education seriously. The exam system is fair and the content is excellent.", avatar: "A" },
  { name: "Mariam S.", role: "Student, Fiqh", text: "I love how I can track my progress across all courses. The certificate I earned helped me in my career.", avatar: "M" },
];

const steps = [
  { num: "01", title: "Create Account", desc: "Sign up for free in under a minute with just your name and email." },
  { num: "02", title: "Enroll in Courses", desc: "Browse our catalog and enroll in courses that interest you." },
  { num: "03", title: "Watch & Learn", desc: "Access video lectures, readings, and downloadable resources at your pace." },
  { num: "04", title: "Take Exams", desc: "Complete proctored exams and earn certificates upon passing." },
];

export default function LandingClient() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar with glassmorphism on scroll */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-primary to-purple-700 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-primary/30">
              L
            </div>
            <span className="text-lg font-bold text-secondary tracking-tight">LinguaLearn</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-secondary hover:text-primary transition">Home</Link>
            <Link href="/courses" className="text-sm font-medium text-gray-500 hover:text-primary transition">Courses</Link>
            <Link href="#about" className="text-sm font-medium text-gray-500 hover:text-primary transition">About</Link>
            <Link href="#how-it-works" className="text-sm font-medium text-gray-500 hover:text-primary transition">How It Works</Link>
            <Link href="#faq" className="text-sm font-medium text-gray-500 hover:text-primary transition">FAQ</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition">Log In</Link>
            <Link href="/register" className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-primary to-purple-700 text-white rounded-xl hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300">
              Get Started Free
            </Link>
          </div>
        </div>
      </motion.nav>

      <main className="flex-1">
        {/* ═══════════════════════ HERO ═══════════════════════ */}
        <section className="relative overflow-hidden min-h-[calc(100vh-4rem)]">
          {/* Background gradient mesh */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-50 via-white to-pink-50" />
            <div className="absolute top-20 right-20 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-100/20 rounded-full blur-3xl" />
            {/* Decorative dots grid */}
            <div className="absolute top-32 left-16 grid grid-cols-4 gap-3 opacity-20">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
              ))}
            </div>
            <div className="absolute bottom-32 right-16 grid grid-cols-3 gap-3 opacity-15">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              ))}
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left — Text content */}
              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/5 border border-primary/10 rounded-full mb-6"
                >
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium text-primary">Now enrolling for 2027 semester</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-secondary leading-[1.1] mb-6"
                >
                  Master Islamic
                  <br />
                  Sciences{" "}
                  <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Online
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-base lg:text-lg text-gray-500 leading-relaxed mb-8 max-w-md"
                >
                  A structured learning platform with certified exams, expert-led courses, and a path from beginner to scholar.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="flex flex-wrap items-center gap-4 mb-10"
                >
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-primary to-purple-700 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-0.5 transform transition-all duration-300"
                  >
                    Start Learning Free
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Link>
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-secondary font-semibold rounded-xl border border-gray-200 hover:border-primary/30 hover:bg-purple-50/50 transition-all duration-300"
                  >
                    Browse Courses
                  </Link>
                </motion.div>

                {/* Trust indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex -space-x-2">
                    {["bg-purple-500", "bg-pink-500", "bg-sky-500", "bg-amber-500"].map((bg, i) => (
                      <div key={i} className={`w-8 h-8 rounded-full ${bg} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                        {["F", "A", "M", "K"][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400">Trusted by <span className="text-secondary font-semibold">500+</span> students</p>
                  </div>
                </motion.div>
              </div>

              {/* Right — Illustration with floating UI cards */}
              <div className="relative flex justify-center items-center">
                {/* Main illustration */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" as const }}
                  className="relative z-10"
                >
                  <img src="/illustrations/learning.svg" alt="Student learning" className="w-full max-w-md xl:max-w-lg drop-shadow-2xl" />
                </motion.div>

                {/* Floating card — Course progress */}
                <FloatingCard className="absolute top-4 -left-4 lg:top-8 lg:-left-8 z-20" delay={0.8}>
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl shadow-black/5 border border-white/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Course Progress</p>
                        <p className="text-sm font-bold text-secondary">78% Complete</p>
                      </div>
                    </div>
                    <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "78%" }}
                        transition={{ delay: 1.5, duration: 1, ease: "easeOut" as const }}
                        className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                      />
                    </div>
                  </div>
                </FloatingCard>

                {/* Floating card — Live students */}
                <FloatingCard className="absolute bottom-8 -right-4 lg:bottom-12 lg:-right-8 z-20" delay={1.2}>
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl shadow-black/5 border border-white/50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-700 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Active Learners</p>
                        <p className="text-sm font-bold text-secondary">127 online now</p>
                      </div>
                    </div>
                  </div>
                </FloatingCard>

                {/* Floating card — Exam score */}
                <FloatingCard className="absolute top-1/2 -right-2 lg:-right-12 z-20" delay={1.0}>
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl shadow-black/5 border border-white/50">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🎓</span>
                      <div>
                        <p className="text-xs text-gray-400">Exam Score</p>
                        <p className="text-lg font-bold text-green-500">92%</p>
                      </div>
                    </div>
                  </div>
                </FloatingCard>

                {/* Decorative ring behind illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[400px] h-[400px] border-2 border-dashed border-primary/10 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════ BRANDS / TRUST BAR ═══════════════════════ */}
        <section className="py-8 bg-gray-50/50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-40">
              {["Accredited Curriculum", "Certified Instructors", "Global Community", "Lifetime Access"].map((item) => (
                <span key={item} className="text-sm font-semibold text-secondary tracking-wider uppercase">{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ CATEGORIES ═══════════════════════ */}
        <section className="py-20 lg:py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">Our Courses</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">Explore Islamic Sciences</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Choose from our carefully curated courses taught by qualified scholars and instructors.</p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href="/courses"
                    className={`block ${cat.color} rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-transparent ${cat.hoverBorder} h-full relative overflow-hidden`}
                  >
                    {/* Decorative circle */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-white/30 rounded-full" />
                    <div className="relative">
                      <div className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform duration-300">
                        <cat.Icon className="w-full h-full" />
                      </div>
                      <h3 className="text-base font-bold text-secondary mb-2 group-hover:text-primary transition">{cat.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{cat.desc}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ HOW IT WORKS ═══════════════════════ */}
        <section id="how-it-works" className="py-20 lg:py-24 px-6 bg-gradient-to-b from-purple-50/50 via-white to-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="max-w-7xl mx-auto relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">How It Works</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">Start Learning in 4 Steps</h2>
              <p className="text-gray-500 max-w-xl mx-auto">From sign-up to certification — your journey is straightforward.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="relative group"
                >
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-40px)] h-px bg-gradient-to-r from-primary/20 to-transparent" />
                  )}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300 relative">
                    <span className="text-5xl font-bold bg-gradient-to-br from-primary/10 to-purple-100/50 bg-clip-text text-transparent absolute top-4 right-4">{step.num}</span>
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-purple-700 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold text-lg">{step.num}</span>
                    </div>
                    <h3 className="text-lg font-bold text-secondary mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ STATS ═══════════════════════ */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-[#2d1b69] to-primary" />
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl" />
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
          </div>
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: 6, suffix: "+", label: "Available Courses", icon: "📚" },
                { value: 30, suffix: "+", label: "Video Lectures", icon: "🎥" },
                { value: 500, suffix: "+", label: "Students Enrolled", icon: "👨‍🎓" },
                { value: 24, suffix: "/7", label: "Access Anytime", icon: "🌐" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="text-center"
                >
                  <span className="text-3xl mb-3 block">{stat.icon}</span>
                  <div className="text-3xl lg:text-5xl font-bold text-white mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ FEATURES ═══════════════════════ */}
        <section id="about" className="py-20 lg:py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left — Illustration */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-pink-50 rounded-3xl -rotate-3 scale-105" />
                <div className="relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 lg:p-12">
                  <img src="/illustrations/education.svg" alt="Education" className="w-full max-w-sm mx-auto drop-shadow-xl" />
                </div>
              </motion.div>

              {/* Right — Feature list */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">Why LinguaLearn?</span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-6">Everything You Need to Succeed</h2>
                  <p className="text-gray-500 mb-10">A complete learning platform built specifically for Islamic education, with tools that help you learn effectively and prove your knowledge.</p>
                </motion.div>

                <div className="space-y-6">
                  {[
                    { icon: "📚", title: "Structured Curriculum", desc: "Semester-based courses with lectures, readings, and downloadable resources.", gradient: "from-purple-500 to-indigo-500" },
                    { icon: "🛡️", title: "Proctored Exams", desc: "Secure exam environment with anti-cheat measures and fullscreen enforcement.", gradient: "from-pink-500 to-rose-500" },
                    { icon: "📊", title: "Track Progress", desc: "Personal dashboard with enrollment status, scores, and downloadable certificates.", gradient: "from-sky-500 to-cyan-500" },
                  ].map((f, i) => (
                    <motion.div
                      key={f.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15, duration: 0.5 }}
                      className="flex gap-5 p-5 rounded-2xl hover:bg-purple-50/50 transition-colors group"
                    >
                      <div className={`w-14 h-14 bg-gradient-to-br ${f.gradient} rounded-2xl flex items-center justify-center text-2xl shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        {f.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-secondary mb-1">{f.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════ TESTIMONIALS ═══════════════════════ */}
        <section className="py-20 lg:py-24 px-6 bg-gradient-to-b from-white to-purple-50/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">Testimonials</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">What Our Students Say</h2>
              <p className="text-gray-500 max-w-xl mx-auto">Hear from students who have transformed their Islamic knowledge through our platform.</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative"
                >
                  {/* Quote mark */}
                  <div className="absolute top-6 right-6 text-5xl font-serif text-primary/10 leading-none">&ldquo;</div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-purple-700 rounded-full flex items-center justify-center text-white font-bold text-sm">{t.avatar}</div>
                    <div>
                      <p className="text-sm font-semibold text-secondary">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ FAQ ═══════════════════════ */}
        <section id="faq" className="py-20 lg:py-24 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <span className="inline-block text-sm font-semibold text-primary bg-primary/5 px-4 py-1.5 rounded-full mb-4">FAQ</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-500">Got questions? We&apos;ve got answers.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50/50 rounded-2xl p-6 lg:p-8 border border-gray-100"
            >
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} isOpen={openFAQ === i} onClick={() => setOpenFAQ(openFAQ === i ? null : i)} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════ CTA ═══════════════════════ */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-purple-600 to-purple-800 p-10 lg:p-16 text-center"
            >
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "30px 30px" }} />
              <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
                <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto">Join hundreds of students already learning. Create your free account and begin today.</p>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  Create Free Account
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════ FOOTER ═══════════════════════ */}
      <footer className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 bg-gradient-to-br from-primary to-purple-700 rounded-xl flex items-center justify-center font-bold text-white">L</div>
                <span className="font-bold text-white text-lg">LinguaLearn</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                A structured Islamic learning platform with proctored exams and progress tracking.
              </p>
              <div className="flex gap-3">
                {["X", "In", "YT"].map((s) => (
                  <div key={s} className="w-9 h-9 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center text-white/40 hover:text-white text-xs font-bold transition cursor-pointer">{s}</div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
              <div className="space-y-3">
                <Link href="/courses" className="block text-sm text-white/40 hover:text-white/70 transition">Browse Courses</Link>
                <Link href="/register" className="block text-sm text-white/40 hover:text-white/70 transition">Create Account</Link>
                <Link href="/login" className="block text-sm text-white/40 hover:text-white/70 transition">Sign In</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Features</h4>
              <div className="space-y-3">
                <span className="block text-sm text-white/40">Video Lectures</span>
                <span className="block text-sm text-white/40">Proctored Exams</span>
                <span className="block text-sm text-white/40">Certificates</span>
                <span className="block text-sm text-white/40">Progress Tracking</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
              <div className="space-y-3">
                <span className="block text-sm text-white/40">Privacy Policy</span>
                <span className="block text-sm text-white/40">Terms of Service</span>
                <span className="block text-sm text-white/40">Cookie Policy</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/30">&copy; 2026 LinguaLearn. All rights reserved.</p>
            <p className="text-sm text-white/20">Built with purpose for the Muslim community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

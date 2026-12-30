"use client";

import { motion, useInView } from "framer-motion";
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

const features = [
  {
    title: "Structured Curriculum",
    desc: "Semester-based courses organized with lectures, readings, and downloadable resources.",
    gradient: "from-purple-500 to-indigo-500",
    bg: "bg-purple-50",
    icon: "📚",
  },
  {
    title: "Proctored Exams",
    desc: "Secure exam environment with anti-cheat measures including tab detection and fullscreen mode.",
    gradient: "from-pink-500 to-rose-500",
    bg: "bg-pink-50",
    icon: "🛡️",
  },
  {
    title: "Track Progress",
    desc: "Personal dashboard with enrollment status, upcoming exams, scores, and certificates.",
    gradient: "from-sky-500 to-cyan-500",
    bg: "bg-sky-50",
    icon: "📊",
  },
];

export default function LandingClient() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Top Nav — Oxzon style with centered links */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white sticky top-0 z-50 border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center font-bold text-white shadow-md">
              L
            </div>
            <span className="text-lg font-bold text-secondary tracking-tight">
              LinguaLearn
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-secondary hover:text-primary transition">Home</Link>
            <Link href="/courses" className="text-sm font-medium text-gray-500 hover:text-primary transition">Categories</Link>
            <Link href="#about" className="text-sm font-medium text-gray-500 hover:text-primary transition">About</Link>
            <Link href="#contact" className="text-sm font-medium text-gray-500 hover:text-primary transition">Contact Us</Link>
            <Link href="#" className="text-sm font-medium text-gray-500 hover:text-primary transition">Blogs</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition">Log In</Link>
            <Link href="/register" className="px-5 py-2 text-sm font-medium bg-white text-secondary rounded-full hover:bg-primary hover:text-white transition border border-gray-200 hover:border-primary">
              Get Started
            </Link>
          </div>
        </div>
      </motion.nav>

      <main className="flex-1">
        {/* Hero — Oxzon-style with large illustration on right */}
        <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="relative z-10">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-4xl lg:text-5xl xl:text-6xl font-bold text-secondary leading-tight mb-6"
                >
                  Get Free
                  <br />
                  <span className="text-primary">Education</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="text-base lg:text-lg text-gray-500 leading-relaxed mb-8 max-w-md"
                >
                  Get Free Education And high quality Islamic educational system to help you advance in your knowledge. Learn Aqeedah, Fiqh, Arabic, and more.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transform duration-300"
                  >
                    Learn More
                  </Link>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" as const }}
                className="flex justify-center relative"
              >
                <img src="/illustrations/learning.svg" alt="Student learning" className="w-full max-w-lg xl:max-w-xl drop-shadow-2xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories — Oxzon-style with vertical label and illustrated cards */}
        <section className="py-16 lg:py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-8 lg:gap-12">
              {/* Vertical "Categories" label like Oxzon */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="hidden lg:flex items-start pt-4"
              >
                <div className="flex items-center gap-3" style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}>
                  <div className="w-1.5 h-8 bg-gradient-to-b from-primary to-pink-500 rounded-full" />
                  <span className="text-2xl font-bold text-secondary tracking-wider">Categories</span>
                </div>
              </motion.div>

              {/* Mobile/tablet header */}
              <div className="lg:hidden mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-gradient-to-b from-primary to-pink-500 rounded-full" />
                  <h2 className="text-2xl font-bold text-secondary">Categories</h2>
                </div>
              </div>

              {/* Category cards grid */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                      className={`block ${cat.color} rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group border border-transparent ${cat.hoverBorder} h-full`}
                    >
                      <div className="w-full aspect-square max-w-[100px] mb-4 group-hover:scale-105 transition-transform duration-300">
                        <cat.Icon className="w-full h-full" />
                      </div>
                      <h3 className="text-base font-bold text-secondary mb-2 group-hover:text-primary transition">{cat.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{cat.desc}</p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-gradient-to-r from-secondary via-[#2d1b69] to-primary py-14 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: 6, suffix: "+", label: "Available Courses" },
                { value: 30, suffix: "+", label: "Video Lectures" },
                { value: 500, suffix: "+", label: "Students Enrolled" },
                { value: 24, suffix: "/7", label: "Access Anytime" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-5xl font-bold text-white mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-6 bg-gradient-to-b from-purple-50/50 to-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">
                Everything You Need to Succeed
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                A complete learning platform built for Islamic education
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className={`${f.bg} rounded-3xl p-8 border border-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group`}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${f.gradient} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-secondary mb-3 group-hover:text-primary transition">
                    {f.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary/5 via-pink-50 to-sky-50 rounded-3xl p-8 lg:p-16 flex flex-col lg:flex-row items-center gap-8 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
              <div className="relative flex-1 text-center lg:text-left">
                <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-4">
                  Ready to Start Your Journey?
                </h2>
                <p className="text-gray-500 text-lg mb-8 max-w-lg">
                  Create your free account and begin learning today. Join our community of students seeking knowledge.
                </p>
                <Link
                  href="/register"
                  className="inline-block px-8 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-dark transition shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 transform duration-300"
                >
                  Create Free Account
                </Link>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="relative flex-1 flex justify-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <img src="/illustrations/education.svg" alt="Study group" className="w-full max-w-sm drop-shadow-xl" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-sm text-white">L</div>
                <span className="font-semibold text-white">LinguaLearn</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed">
                A structured Islamic learning platform with proctored exams and progress tracking.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Platform</h4>
              <div className="space-y-2">
                <Link href="/courses" className="block text-sm text-white/40 hover:text-white/70 transition">Courses</Link>
                <Link href="/register" className="block text-sm text-white/40 hover:text-white/70 transition">Register</Link>
                <Link href="/login" className="block text-sm text-white/40 hover:text-white/70 transition">Sign In</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Features</h4>
              <div className="space-y-2">
                <span className="block text-sm text-white/40">Video Lectures</span>
                <span className="block text-sm text-white/40">Proctored Exams</span>
                <span className="block text-sm text-white/40">Certificates</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white mb-3">Legal</h4>
              <div className="space-y-2">
                <span className="block text-sm text-white/40">Privacy Policy</span>
                <span className="block text-sm text-white/40">Terms of Service</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-6 text-center">
            <p className="text-sm text-white/30">&copy; 2026 LinguaLearn. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import HeroStudent from "@/components/illustrations/HeroStudent";
import StudyGroup from "@/components/illustrations/StudyGroup";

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
  { title: "Aqeedah", desc: "Study the fundamentals of Islamic creed and belief system.", color: "bg-purple-100", iconBg: "bg-gradient-to-br from-purple-500 to-indigo-600", icon: "📖" },
  { title: "Fiqh", desc: "Islamic jurisprudence covering worship, transactions, and daily life.", color: "bg-pink-100", iconBg: "bg-gradient-to-br from-pink-500 to-rose-500", icon: "⚖️" },
  { title: "Arabic", desc: "Learn Arabic fundamentals including grammar, vocabulary, and reading.", color: "bg-sky-100", iconBg: "bg-gradient-to-br from-sky-500 to-cyan-500", icon: "🗣️" },
  { title: "Hadith", desc: "Study of Prophetic traditions, authentication and categorization.", color: "bg-green-100", iconBg: "bg-gradient-to-br from-green-500 to-emerald-500", icon: "📜" },
  { title: "Tafsir", desc: "Quranic exegesis covering interpretation and understanding.", color: "bg-amber-100", iconBg: "bg-gradient-to-br from-amber-500 to-orange-500", icon: "📚" },
  { title: "Seerah", desc: "The biography of Prophet Muhammad (peace be upon him).", color: "bg-rose-100", iconBg: "bg-gradient-to-br from-rose-500 to-red-500", icon: "🌙" },
  { title: "Tajweed", desc: "Rules of proper Quranic recitation and pronunciation.", color: "bg-teal-100", iconBg: "bg-gradient-to-br from-teal-500 to-emerald-600", icon: "🎙️" },
  { title: "History", desc: "Islamic civilization, contributions, and historical events.", color: "bg-indigo-100", iconBg: "bg-gradient-to-br from-indigo-500 to-violet-600", icon: "🏛️" },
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
      {/* Top Nav */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-purple-100"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center font-bold text-white shadow-md">
              L
            </div>
            <span className="text-lg font-semibold text-secondary tracking-tight">
              LinguaLearn
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-secondary hover:text-primary transition">Home</Link>
            <Link href="/courses" className="text-sm font-medium text-muted hover:text-primary transition">Categories</Link>
            <Link href="#about" className="text-sm font-medium text-muted hover:text-primary transition">About</Link>
            <Link href="#contact" className="text-sm font-medium text-muted hover:text-primary transition">Contact Us</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-secondary hover:text-primary transition">Log In</Link>
            <Link href="/register" className="px-5 py-2 text-sm font-medium bg-primary text-white rounded-full hover:bg-primary-dark transition shadow-md shadow-primary/20 hover:shadow-lg hover:-translate-y-0.5 transform">
              Get Started
            </Link>
          </div>
        </div>
      </motion.nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
          <div className="absolute inset-0">
            <motion.div
              animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 left-20 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ x: [0, -15, 0], y: [0, 20, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 right-20 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ x: [0, 10, 0], y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-40 right-40 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm text-primary font-medium mb-6 shadow-sm"
                >
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  Now enrolling for 2027 semester
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-4xl lg:text-6xl font-bold text-secondary leading-tight mb-6"
                >
                  Get Free
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-pink-500">Islamic Education</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="text-lg text-muted leading-relaxed mb-8 max-w-lg"
                >
                  Get free education and high quality Islamic courses to help you advance in your knowledge. Learn Aqeedah, Fiqh, Arabic, and more.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="flex flex-wrap gap-4"
                >
                  <Link
                    href="/register"
                    className="px-8 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 transform duration-300"
                  >
                    Learn More
                  </Link>
                  <Link
                    href="/courses"
                    className="px-8 py-3.5 bg-white text-secondary font-semibold rounded-full hover:bg-purple-50 transition border border-purple-200 hover:border-primary/40 hover:shadow-md hover:-translate-y-1 transform duration-300"
                  >
                    Browse Courses
                  </Link>
                </motion.div>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.85, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
                className="flex justify-center"
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <HeroStudent className="w-full max-w-md drop-shadow-2xl" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-20 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-12"
            >
              <div className="w-1.5 h-10 bg-gradient-to-b from-primary to-pink-500 rounded-full" />
              <div>
                <h2 className="text-3xl font-bold text-secondary">Categories</h2>
                <p className="text-muted text-sm mt-1">Explore our diverse range of Islamic courses</p>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href="/courses"
                    className={`block ${cat.color} rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-transparent hover:border-white`}
                  >
                    <div className={`w-12 h-12 ${cat.iconBg} rounded-xl flex items-center justify-center text-xl mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      {cat.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-secondary mb-2 group-hover:text-primary transition">{cat.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{cat.desc}</p>
                  </Link>
                </motion.div>
              ))}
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
              <p className="text-muted text-lg max-w-2xl mx-auto">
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
                  <p className="text-muted leading-relaxed">{f.desc}</p>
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
                <p className="text-muted text-lg mb-8 max-w-lg">
                  Create your free account and begin learning today. Join our community of students seeking knowledge.
                </p>
                <Link
                  href="/register"
                  className="inline-block px-8 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1 transform duration-300"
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
                  <StudyGroup className="w-full max-w-sm drop-shadow-xl" />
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

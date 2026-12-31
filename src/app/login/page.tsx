"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error); return; }
      router.push("/dashboard");
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left — Illustration panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#2D8B72] relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute bottom-32 right-16 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full bg-white/10" />
        </div>
        <div className="relative z-10 max-w-lg px-8">
          <img
            src="/illustrations/login-hijabi.webp"
            alt="Student with key and laptop"
            className="w-full h-auto max-h-[500px] object-contain drop-shadow-2xl"
          />
          <div className="text-center mt-8">
            <h2 className="text-2xl font-bold text-white">Welcome Back!</h2>
            <p className="text-white/80 text-sm mt-2 leading-relaxed">
              Continue your journey in Islamic knowledge. Your courses, exams, and certificates are waiting for you.
            </p>
          </div>
        </div>
      </div>

      {/* Right — Login form */}
      <div className="flex-1 flex items-center justify-center bg-[#FAFAFA] px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-6">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 text-white flex items-center justify-center">
                <svg className="w-4 h-4 text-[#40BF93]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              </div>
              Lingua<span className="text-[#40BF93]">Learn</span>
            </Link>
            <h1 className="text-2xl font-extrabold text-zinc-900">Assalamu Alaikum!</h1>
            <p className="text-sm text-zinc-500 mt-1">Enter your credentials to access your account</p>
          </div>

          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm border border-red-100">
                  <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">Email address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] transition" required />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1.5">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
                  className="w-full px-4 py-2.5 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] transition" required />
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-lg font-semibold text-sm transition disabled:opacity-50">
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-zinc-500 mt-5">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#40BF93] font-medium hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

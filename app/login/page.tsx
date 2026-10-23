"use client";

import React, { useState, useEffect } from "react";
import { Link, useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { Shield, Lock, User, ArrowRight, Eye, EyeOff, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useTransitionRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("Airbots@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if already authenticated
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          router.replace("/portal");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      router.push("/portal");
    } catch (err: any) {
      setError(err.message || "An unexpected login error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080e10] text-[#f0f2f5] flex flex-col justify-between selection:bg-[#e05638] selection:text-white relative overflow-hidden">
      {/* Background Architectural Grid & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#1c2228_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#e05638]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#38bdf8]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Bar Navigation */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <Link href="/" className="inline-flex items-center gap-2.5 text-[#9ca3af] hover:text-[#f0f2f5] text-xs font-mono tracking-wider transition-colors">
          <ArrowLeft className="w-4 h-4 text-[#e05638]" />
          <span>RETURN TO AIRBOTS FOUNDRY</span>
        </Link>
        <div className="flex items-center gap-2 text-xs font-mono text-[#9ca3af]">
          <span className="w-2 h-2 rounded-full bg-[#10b981]" />
          <span>ROOM B-321 SECURE GATEWAY</span>
        </div>
      </header>

      {/* Main Login Module */}
      <main className="w-full max-w-md mx-auto px-6 py-10 relative z-10 my-auto">
        <div className="bg-[#121518]/95 border border-[#2c3238] rounded-2xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
          {/* Logo & Headline */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 bg-[#181c20] border border-[#2c3238] flex items-center justify-center p-2 shadow-inner">
              <Image
                src="/images/airbots-logo-circle.png"
                alt="AIRBOTS Emblem"
                width={56}
                height={56}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
              Members Portal
            </h1>
            <p className="font-mono text-xs text-[#9ca3af] mt-1.5 uppercase tracking-wider">
              Hardware Foundry &amp; Robotics Division
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-[#3b1212]/80 border border-[#ef4444]/40 text-[#fca5a5] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#ef4444] flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider block mb-1.5">
                Username / Operative ID
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. faculty_admin or lead_coordinator"
                  className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg py-2.5 pl-10 pr-4 text-sm text-[#f0f2f5] placeholder-[#5a626a] outline-none transition-colors font-mono"
                />
                <User className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider block mb-1.5">
                Secure Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#181c20] border border-[#2c3238] focus:border-[#e05638] rounded-lg py-2.5 pl-10 pr-10 text-sm text-[#f0f2f5] placeholder-[#5a626a] outline-none transition-colors font-mono"
                />
                <Lock className="w-4 h-4 text-[#9ca3af] absolute left-3.5 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-[#9ca3af] hover:text-[#f0f2f5] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <span className="font-mono text-[10px] text-[#9ca3af] block mt-1">
                Evaluation Passcode: <code className="text-[#f0f2f5] bg-[#181c20] px-1 py-0.5 rounded">Airbots@2026</code>
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-lg bg-[#e05638] hover:bg-[#d0492c] text-white font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-[#e05638]/20 flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
            >
              {loading ? (
                <span>AUTHENTICATING CREDENTIALS...</span>
              ) : (
                <>
                  <span>ACCESS MEMBERS PORTAL</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Note */}
          <div className="mt-6 pt-5 border-t border-[#22262a] text-center">
            <p className="font-sans text-xs text-[#9ca3af]">
              New recruit seeking verification? Complete your domain challenge on the{" "}
              <Link href="/cadre-intake" className="text-[#e05638] hover:underline font-medium">
                Recruitment Intake Dossier
              </Link>.
            </p>
          </div>
        </div>
      </main>

      {/* Footer Colophon */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-6 text-center text-xs font-mono text-[#9ca3af]">
        AIRBOTS · Department of Electronics &amp; Instrumentation Engineering · VNRVJIET Hyderabad
      </footer>
    </div>
  );
}

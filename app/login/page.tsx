"use client";

import React, { useState, useEffect } from "react";
import { Link, useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { Eye, EyeOff, AlertCircle, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useTransitionRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected login error occurred.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-[#050401] flex flex-col justify-between selection:bg-[#FC5130] selection:text-[#EAE8E1]">
      <header className="w-full max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#303036] hover:text-[#050401] text-sm font-sans transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Back to AIRBOTS</span>
        </Link>
        <div className="flex items-center gap-2 text-xs font-mono text-[#303036]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FC5130]" aria-hidden="true" />
          <span>Room B-321 Portal</span>
        </div>
      </header>

      <main className="w-full max-w-sm mx-auto px-6 py-12 my-auto">
        <div className="mb-8">
          <div className="w-12 h-12 rounded-full overflow-hidden mb-5 bg-[#E0DDD4] border border-[#050401]/15">
            <Image
              src="/images/airbots-logo-circle.png"
              alt="AIRBOTS logo"
              width={48}
              height={48}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <h1 className="font-heading font-semibold text-2xl sm:text-3xl text-[#050401] tracking-tight">
            Members portal sign in
          </h1>
          <p className="font-sans text-sm text-[#303036] mt-2">
            Use your assigned AIRBOTS operative ID and password
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 p-3 rounded-none bg-[#FC5130]/12 border border-[#FC5130]/50 text-[#991b1b] text-sm flex items-center gap-2 font-medium"
          >
            <AlertCircle className="w-4 h-4 text-[#ef4444] flex-shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="login-username" className="font-sans text-xs font-medium text-[#050401] block mb-1.5">
              Username
            </label>
            <input
              id="login-username"
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Operative ID"
              className="w-full bg-[#E0DDD4] border border-[#050401]/20 focus:border-[#FC5130] rounded-lg py-2.5 px-3.5 text-sm text-[#050401] placeholder-[#6b7280] outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="font-sans text-xs font-medium text-[#050401] block mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-[#E0DDD4] border border-[#050401]/20 focus:border-[#FC5130] rounded-lg py-2.5 pl-3.5 pr-11 text-sm text-[#050401] placeholder-[#6b7280] outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#303036] hover:text-[#050401] transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-[#FC5130] hover:bg-[#e04224] disabled:opacity-60 disabled:cursor-not-allowed text-[#050401] font-sans text-sm font-medium transition-colors"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </main>

      <footer className="w-full max-w-5xl mx-auto px-6 py-6 text-xs font-sans text-[#303036]">
        AIRBOTS, Dept. of EIE, VNRVJIET
      </footer>
    </div>
  );
}

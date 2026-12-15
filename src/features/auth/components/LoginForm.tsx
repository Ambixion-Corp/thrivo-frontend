"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    login({
      id: "mock_user_1",
      name: "Satoshi Nakamoto",
      email: email || "founder@startup.com",
      role: "founder",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80",
    });
    router.push("/feed");
  };

  const handleGoogleLogin = () => {
    login({
      id: "mock_user_1",
      name: "Satoshi Nakamoto",
      email: "founder@startup.com",
      role: "founder",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80",
    });
    router.push("/feed");
  };

  return (
    <div className="w-full space-y-3 sm:space-y-4">
      <button
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center gap-2.5 bg-white text-black py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold hover:bg-zinc-200 transition-colors shadow-sm"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="w-4 h-4 sm:w-5 sm:h-5"
        >
          <path
            fill="#FFC107"
            d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
          />
          <path
            fill="#FF3D00"
            d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
          />
          <path
            fill="#4CAF50"
            d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
          />
          <path
            fill="#1976D2"
            d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
          />
        </svg>
        Continue with Google
      </button>

      <div className="relative my-2 sm:my-3">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-white/10" />
        </div>
        <div className="relative flex justify-center text-[10px] sm:text-xs uppercase font-bold tracking-widest">
          <span className="bg-[#0A0A0A] px-2.5 text-zinc-500">
            Or continue with email
          </span>
        </div>
      </div>

      <form className="space-y-2.5 sm:space-y-3" onSubmit={handleLogin}>
        <div className="space-y-1">
          <label
            htmlFor="email"
            className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="founder@startup.com"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/50 focus:border-[#38BDF8]/50 transition-all placeholder:text-zinc-600"
            required
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
            >
              Password
            </label>
            <a
              href="#"
              className="text-[11px] text-zinc-400 hover:text-[#38BDF8] transition-colors"
            >
              Forgot password?
            </a>
          </div>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/50 focus:border-[#38BDF8]/50 transition-all placeholder:text-zinc-600"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 mt-3 sm:mt-4 shadow-lg flex items-center justify-center"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}

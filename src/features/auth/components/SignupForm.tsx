"use client";

import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { UserRole } from "@/features/feed/types";
import {
  ArrowRight,
  Briefcase,
  Building2,
  User,
  Megaphone,
} from "lucide-react";

export function SignupForm() {
  const login = useAuthStore((state) => state.login);
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const roles = [
    {
      id: "founder",
      title: "Founder",
      icon: <Building2 className="w-5 h-5" />,
      desc: "Build startups and raise capital",
    },
    {
      id: "investor",
      title: "Investor",
      icon: <Briefcase className="w-5 h-5" />,
      desc: "Fund the next big thing",
    },
    {
      id: "creator",
      title: "Creator",
      icon: <Megaphone className="w-5 h-5" />,
      desc: "Monetize your audience",
    },
    {
      id: "consumer",
      title: "Consumer",
      icon: <User className="w-5 h-5" />,
      desc: "Discover new products",
    },
  ];

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    login({
      id: "mock_user_new",
      name: `${firstName} ${lastName}`,
      email: email,
      role: selectedRole,
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80",
    });

    router.push("/feed");
  };

  return (
    <div className="w-full">
      {step === 1 && (
        <div className="space-y-3 sm:space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <button className="w-full flex items-center justify-center gap-2.5 bg-white text-black py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold hover:bg-zinc-200 transition-colors shadow-sm">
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
            Sign up with Google
          </button>

          <div className="relative my-2 sm:my-3">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-[10px] sm:text-xs uppercase font-bold tracking-widest">
              <span className="bg-[#0A0A0A] px-2.5 text-zinc-500">
                Or create an account
              </span>
            </div>
          </div>

          <form className="space-y-2.5 sm:space-y-3" onSubmit={handleNextStep}>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label
                  htmlFor="firstName"
                  className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Satoshi"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/50 focus:border-[#38BDF8]/50 transition-all placeholder:text-zinc-600"
                  required
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="lastName"
                  className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Nakamoto"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/50 focus:border-[#38BDF8]/50 transition-all placeholder:text-zinc-600"
                  required
                />
              </div>
            </div>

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
              <label
                htmlFor="password"
                className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider"
              >
                Password
              </label>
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
              className="w-full rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 mt-3 sm:mt-4 flex items-center justify-center gap-2 group"
            >
              Continue
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      )}

      {step === 2 && (
        <form
          onSubmit={handleSignup}
          className="space-y-4 sm:space-y-5 animate-in fade-in slide-in-from-right-4 duration-300"
        >
          <div className="text-center mb-3 sm:mb-4">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              How will you use Unify?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              Select your primary role. You can always change this later.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {roles.map((role) => (
              <label
                key={role.id}
                className={`relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border cursor-pointer transition-all duration-200 group overflow-hidden ${
                  selectedRole === role.id
                    ? "border-[#38BDF8] bg-[#38BDF8]/10 shadow-[0_0_15px_rgba(56,189,248,0.15)]"
                    : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value={role.id}
                  className="sr-only"
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  checked={selectedRole === role.id}
                />

                <div
                  className={`mb-2 p-2 rounded-lg transition-colors duration-200 ${
                    selectedRole === role.id
                      ? "bg-[#38BDF8]/20 text-[#38BDF8]"
                      : "bg-white/10 text-zinc-300 group-hover:text-white"
                  }`}
                >
                  {role.icon}
                </div>

                <span
                  className={`font-bold text-xs sm:text-sm mb-0.5 ${
                    selectedRole === role.id
                      ? "text-white"
                      : "text-zinc-300 group-hover:text-white"
                  }`}
                >
                  {role.title}
                </span>

                <span
                  className={`text-[10px] font-medium text-center line-clamp-1 ${
                    selectedRole === role.id
                      ? "text-[#38BDF8]"
                      : "text-zinc-500"
                  }`}
                >
                  {role.desc}
                </span>

                {/* Active glow */}
                {selectedRole === role.id && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#38BDF8]/10 to-transparent pointer-events-none" />
                )}
              </label>
            ))}
          </div>

          <div className="flex gap-2.5 mt-4 sm:mt-5">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 sm:px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white text-xs sm:text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={!selectedRole}
              className="flex-1 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black py-2.5 text-xs sm:text-sm font-extrabold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
            >
              Complete Signup
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

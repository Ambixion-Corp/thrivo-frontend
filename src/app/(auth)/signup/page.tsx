import { AuthCard } from "@/features/auth/components/AuthCard";
import { SignupForm } from "@/features/auth/components/SignupForm";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="flex flex-col items-center justify-center space-y-3 w-full">
      <Link
        href="/"
        className="flex items-center gap-2 mb-1 group hover:scale-105 transition-transform shrink-0"
      >
        <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] flex items-center justify-center font-black text-black text-base shadow-lg shadow-[#38BDF8]/20">
          U
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          Unify
        </span>
      </Link>

      <AuthCard
        title="Create an account"
        description="Join the ultimate startup ecosystem today."
        footerText="Already have an account?"
        footerLinkText="Log in"
        footerLinkHref="/login"
      >
        <SignupForm />
      </AuthCard>
    </div>
  );
}

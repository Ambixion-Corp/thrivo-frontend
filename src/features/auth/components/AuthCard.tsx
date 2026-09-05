import { ReactNode } from "react";
import Link from "next/link";

interface AuthCardProps {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLinkHref: string;
}

export function AuthCard({
  title,
  description,
  children,
  footerText,
  footerLinkText,
  footerLinkHref,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-[420px] mx-auto p-5 sm:p-7 rounded-3xl bg-card/60 backdrop-blur-xl border border-border shadow-2xl relative overflow-hidden">
      {/* Decorative subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-[#38BDF8]/10 blur-[80px] rounded-full -z-10" />

      <div className="text-center mb-4 sm:mb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground mb-1">
          {title}
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {children}

      <div className="mt-4 sm:mt-5 text-center text-xs sm:text-sm text-muted-foreground">
        {footerText}{" "}
        <Link
          href={footerLinkHref}
          className="font-semibold text-[#38BDF8] hover:text-[#60A5FA] transition-colors"
        >
          {footerLinkText}
        </Link>
      </div>
    </div>
  );
}

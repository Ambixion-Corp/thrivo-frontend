"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { PlusCircle, Search } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: "add" | "search";
  illustration?: ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  icon = "add",
  illustration,
}: EmptyStateProps) {
  const Icon = icon === "add" ? PlusCircle : Search;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[60vh] px-4 text-center animate-in fade-in zoom-in-95 duration-500">
      {/* Visual / Illustration Area */}
      <div className="relative mb-8 flex items-center justify-center">
        {illustration ? (
          illustration
        ) : (
          <div className="w-32 h-32 rounded-3xl bg-secondary border border-border flex items-center justify-center relative shadow-2xl before:absolute before:inset-0 before:bg-gradient-to-tr before:from-primary/20 before:to-primary/20 before:rounded-3xl before:blur-xl">
            <Icon
              className="w-12 h-12 text-muted-foreground relative z-10"
              strokeWidth={1.5}
            />
          </div>
        )}
      </div>

      {/* Copy */}
      <div className="max-w-md space-y-3 mb-8">
        <h3 className="text-2xl font-bold tracking-tight text-foreground drop-shadow-md">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground font-medium leading-relaxed">
          {description}
        </p>
      </div>

      {/* Massive CTA */}
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-4 px-8 font-bold tracking-wide text-black bg-white hover:scale-105 active:scale-95 transition-transform transition-opacity shadow-sm"
        >
          <span className="absolute inset-0 bg-gradient-to-tr from-primary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative z-10 group-hover:text-black flex items-center gap-2">
            <Icon className="w-5 h-5" />
            {actionLabel}
          </span>
        </Link>
      )}
    </div>
  );
}

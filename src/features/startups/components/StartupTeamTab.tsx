"use client";

import Image from "next/image";
import Link from "next/link";
import { StartupProfile } from "../types";
import { Users, Award, ArrowUpRight } from "lucide-react";

interface StartupTeamTabProps {
  startup: StartupProfile;
}

// Custom inline SVG icons for social platforms
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function StartupTeamTab({ startup }: StartupTeamTabProps) {
  const { team, advisors } = startup;

  return (
    <div className="space-y-10">
      {/* 1. Founding Team Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" /> Founding Team &
            Leadership
          </h2>
          <span className="text-xs text-muted-foreground font-medium">
            {team?.length || 0} Key Members
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {team && team.length > 0 ? (
            team.map((member) => (
              <div
                key={member.founderId || member.name}
                className="glass-panel p-6 rounded-3xl border border-border space-y-4 hover:border-primary/30 transition-transform transition-opacity duration-300 group"
              >
                {/* Member Header */}
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div className="relative h-16 w-16 rounded-2xl p-[1.5px] bg-gradient-to-tr from-primary to-primary shrink-0 shadow-lg">
                    <div className="h-full w-full rounded-2xl bg-background overflow-hidden relative">
                      {member.avatarUrl ? (
                        <Image
                          src={member.avatarUrl}
                          alt={member.name}
                          width={64}
                          height={64}
                          className="object-cover h-full w-full"
                        />
                      ) : (
                        <span className="text-2xl font-bold text-foreground flex items-center justify-center h-full">
                          {member.name.charAt(0)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Name & Role */}
                  <div className="flex-1 space-y-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-foreground truncate group-hover:text-primary transition-opacity">
                        {member.name}
                      </h3>
                      {member.founderId && (
                        <Link
                          href={`/founders/${member.founderId}`}
                          className="text-xs font-bold text-primary hover:text-primary flex items-center gap-0.5 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity"
                        >
                          Profile <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>

                    <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30">
                      {member.role}
                    </span>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                  {member.bio}
                </p>

                {/* Past Companies */}
                {member.pastCompanies && member.pastCompanies.length > 0 && (
                  <div className="space-y-1 pt-2 border-t border-border">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">
                      Background & Alumni
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.pastCompanies.map((company, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded bg-card text-muted-foreground border border-border"
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Social Links */}
                <div className="flex items-center gap-3 pt-2">
                  {member.linkedInUrl && (
                    <a
                      href={member.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-card text-muted-foreground hover:text-primary hover:bg-zinc-700 transition-opacity"
                      title="LinkedIn Profile"
                    >
                      <LinkedInIcon className="w-4 h-4" />
                    </a>
                  )}
                  {member.twitterUrl && (
                    <a
                      href={member.twitterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-card text-muted-foreground hover:text-primary hover:bg-zinc-700 transition-opacity"
                      title="Twitter / X Profile"
                    >
                      <TwitterIcon className="w-4 h-4" />
                    </a>
                  )}
                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-card text-muted-foreground hover:text-primary hover:bg-zinc-700 transition-opacity"
                      title="GitHub Profile"
                    >
                      <GitHubIcon className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 glass-panel p-8 rounded-3xl text-center text-muted-foreground">
              No team members listed.
            </div>
          )}
        </div>
      </section>

      {/* 2. Advisors & Board Section */}
      {advisors && advisors.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" /> Advisory Board &
              Experts
            </h2>
            <span className="text-xs text-muted-foreground font-medium">
              Strategic Partners
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {advisors.map((advisor) => (
              <div
                key={advisor.id}
                className="glass-panel p-5 rounded-2xl border border-border space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 rounded-xl bg-card overflow-hidden shrink-0 border border-border">
                    {advisor.avatarUrl ? (
                      <Image
                        src={advisor.avatarUrl}
                        alt={advisor.name}
                        width={48}
                        height={48}
                        className="object-cover h-full w-full"
                      />
                    ) : (
                      <span className="text-lg font-bold text-foreground flex items-center justify-center h-full">
                        {advisor.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">
                      {advisor.name}
                    </h4>
                    <p className="text-xs text-primary font-medium">
                      {advisor.role}
                    </p>
                    <p className="text-[11px] text-muted-foreground font-medium">
                      {advisor.currentCompany}
                    </p>
                  </div>
                </div>

                {advisor.bio && (
                  <p className="text-xs text-muted-foreground leading-relaxed font-normal pt-1 border-t border-border">
                    {advisor.bio}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

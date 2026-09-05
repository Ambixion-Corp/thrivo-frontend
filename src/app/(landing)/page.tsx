"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Briefcase,
  Megaphone,
  User,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Zap,
  Play,
  TrendingUp,
  Flame,
  Target,
  Compass,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full max-w-full overflow-x-hidden">
      {/* 1. Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 flex flex-col items-center text-center overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50" />
          <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] opacity-40" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase">
            Introducing Unify v1.0
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            The Operating System for{" "}
            <span className="text-gradient">Entrepreneurship.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            The unified platform connecting founders, investors, creators, and
            consumers. Build, fund, market, and launch—all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="w-full sm:w-auto btn-premium text-center flex items-center justify-center gap-2 group min-h-[48px] px-6"
            >
              Start Building Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-3 rounded-xl border border-border/60 bg-secondary text-foreground font-semibold hover:bg-secondary transition-opacity text-center active-squish min-h-[48px] flex items-center justify-center"
            >
              Sign In
            </Link>
          </div>
        </motion.div>

        {/* Hero Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="mt-16 w-full max-w-5xl relative perspective-1000"
        >
          {/* Ambient Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#38BDF8]/30 via-[#2563EB]/20 to-[#38BDF8]/30 rounded-3xl blur-2xl opacity-50 -z-10" />

          {/* Window Container */}
          <div className="glass-panel rounded-2xl md:rounded-3xl border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-left">
            {/* Window Chrome Header */}
            <div className="px-4 py-3 bg-[#0A0F1A]/80 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600" />
                <span className="ml-3 text-xs text-muted-foreground font-mono hidden sm:inline-block">
                  unify.app/feed
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>2,400+ Active Founders & Angels</span>
              </div>
            </div>

            {/* App Layout */}
            <div className="p-4 md:p-6 flex gap-6 bg-[#0B0F17]/95">
              {/* Left Mini-Sidebar */}
              <div className="hidden md:flex flex-col w-56 shrink-0 gap-3 border-r border-white/10 pr-4">
                <div className="flex items-center gap-2 px-3 py-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] flex items-center justify-center font-bold text-black text-xs shadow-md">
                    U
                  </div>
                  <span className="font-bold text-sm text-foreground">
                    Unify OS
                  </span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/10 text-white font-semibold border border-white/10 shadow-sm">
                    <Compass className="w-4 h-4 text-[#38BDF8]" />
                    <span>Discovery Feed</span>
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                    <Briefcase className="w-4 h-4" />
                    <span>Startup Directory</span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                    <Target className="w-4 h-4" />
                    <span>Investor Deals</span>
                    <span className="ml-auto px-1.5 py-0.5 rounded-md bg-[#38BDF8]/20 text-[#38BDF8] text-[9px] font-bold">
                      12
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Escrow Vault</span>
                  </div>
                </div>

                <div className="mt-auto p-3 rounded-xl bg-gradient-to-br from-[#38BDF8]/10 to-[#2563EB]/10 border border-[#38BDF8]/20">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#38BDF8] uppercase tracking-wider mb-1">
                    <Zap className="w-3 h-3" /> Unify Pro Tier
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-snug">
                    Priority algorithm boost active.
                  </p>
                </div>
              </div>

              {/* Center Feed Preview Card */}
              <div className="flex-1 flex flex-col gap-4">
                <div className="glass-panel p-5 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden group">
                  {/* Founder Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#2563EB] p-[2px]">
                        <div className="w-full h-full rounded-full bg-[#0F172A] flex items-center justify-center font-bold text-white text-xs">
                          AR
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-foreground">
                            Alex Rivera
                          </span>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#38BDF8]/15 text-[#38BDF8] font-bold">
                            YC W25
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Founder at Synthetix AI • Raising $1.8M Seed
                        </p>
                      </div>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      $1.2M Committed
                    </div>
                  </div>

                  {/* Media Pitch Preview */}
                  <div className="relative h-56 md:h-64 w-full rounded-xl overflow-hidden border border-white/10 bg-zinc-900 group/media">
                    <Image
                      src="/startup_feed_1.png"
                      alt="Synthetix AI Pitch Preview"
                      fill
                      className="object-cover group-hover/media:scale-105 transition-transform duration-500 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                    {/* Overlay Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        Live Pitch Demo
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#38BDF8]/80 backdrop-blur-md text-[10px] font-bold text-black uppercase tracking-wider">
                        98% Thesis Match
                      </span>
                    </div>

                    {/* Center Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#38BDF8]/90 text-black flex items-center justify-center shadow-[0_0_30px_rgba(56,189,248,0.6)] group-hover/media:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current translate-x-0.5" />
                      </div>
                    </div>

                    {/* Bottom Traction Metrics */}
                    <div className="absolute bottom-3 inset-x-3 flex flex-wrap items-center gap-2">
                      <div className="px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-xs text-white font-semibold flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <span>$48k MRR</span>
                        <span className="text-emerald-400 text-[10px] font-bold">
                          (+142% MoM)
                        </span>
                      </div>
                      <div className="px-3 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-xs text-white font-semibold">
                        14 Enterprise Pilots
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/5">
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      Synthetix AI accelerates enterprise machine learning
                      workflows by 80%.
                    </p>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Link
                        href="/signup"
                        className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-black font-bold text-xs hover:brightness-110 transition-all text-center"
                      >
                        Request Data Room
                      </Link>
                      <Link
                        href="/login"
                        className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors"
                      >
                        1-Click NDA
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Deal Flow & Smart Escrow Preview */}
              <div className="hidden lg:flex flex-col w-72 shrink-0 gap-4">
                {/* Escrow Status Widget */}
                <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-[#0F172A]/70">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Smart Escrow Ledger</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                      SECURED
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                      <div className="flex justify-between text-muted-foreground text-[11px] mb-1">
                        <span>Milestone 1 • MVP Release</span>
                        <span className="font-bold text-white">$25,000</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-[#38BDF8] to-emerald-400 w-3/4 rounded-full" />
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-zinc-300 text-[11px]">
                          Contract Escrow Hash
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-zinc-400">
                        0x7f...8b2
                      </span>
                    </div>
                  </div>
                </div>

                {/* Active Investors Widget */}
                <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-[#0F172A]/70">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      Active Deal Flow
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      Live
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      {
                        name: "NextGen Ventures",
                        action: "Requested Data Room",
                        time: "2m ago",
                      },
                      {
                        name: "Apex Angel Syndicate",
                        action: "Signed Escrow NDA",
                        time: "14m ago",
                      },
                      {
                        name: "Cloud Capital",
                        action: "Submitted $150k Term Sheet",
                        time: "1h ago",
                      },
                    ].map((deal) => (
                      <div
                        key={deal.name}
                        className="flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-semibold text-foreground text-[11px]">
                            {deal.name}
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            {deal.action}
                          </p>
                        </div>
                        <span className="text-[9px] text-zinc-400">
                          {deal.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. Stats Ticker */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full border-y border-border bg-secondary py-6 overflow-hidden flex whitespace-nowrap"
      >
        <div className="animate-[scroll_30s_linear_infinite] flex items-center gap-16 min-w-max px-8">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-16">
              <span className="text-xl font-bold text-foreground/80">
                2,400+{" "}
                <span className="text-muted-foreground font-normal">
                  Founders
                </span>
              </span>
              <span className="text-primary">•</span>
              <span className="text-xl font-bold text-foreground/80">
                850+{" "}
                <span className="text-muted-foreground font-normal">
                  Active Investors
                </span>
              </span>
              <span className="text-primary">•</span>
              <span className="text-xl font-bold text-foreground/80">
                $48M+{" "}
                <span className="text-muted-foreground font-normal">
                  Raised on Platform
                </span>
              </span>
              <span className="text-primary">•</span>
              <span className="text-xl font-bold text-foreground/80">
                1,100+{" "}
                <span className="text-muted-foreground font-normal">
                  Verified Creators
                </span>
              </span>
              <span className="text-primary">•</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 3. Problem Section */}
      <section className="w-full max-w-7xl mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The startup ecosystem is{" "}
            <span className="text-destructive line-through decoration-4 decoration-destructive">
              broken
            </span>
            .
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Siloed tools, expensive middlemen, and disjointed networks make
            building a company harder than it should be.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
        >
          <div className="grid grid-cols-2 gap-4 opacity-50">
            <div className="glass-panel p-4 rounded-xl line-through text-muted-foreground flex items-center justify-center h-24 font-bold border-red-500/20">
              LinkedIn
            </div>
            <div className="glass-panel p-4 rounded-xl line-through text-muted-foreground flex items-center justify-center h-24 font-bold border-red-500/20">
              Angellist
            </div>
            <div className="glass-panel p-4 rounded-xl line-through text-muted-foreground flex items-center justify-center h-24 font-bold border-red-500/20">
              Fiverr
            </div>
            <div className="glass-panel p-4 rounded-xl line-through text-muted-foreground flex items-center justify-center h-24 font-bold border-red-500/20">
              Kickstarter
            </div>
          </div>

          <ArrowRight className="w-12 h-12 text-primary hidden md:block rotate-90 md:rotate-0" />

          <div className="glass-panel p-8 rounded-2xl border-primary/50 shadow-sm">
            <div className="text-3xl font-bold text-gradient mb-2">Unify</div>
            <p className="text-foreground/80">One unified ecosystem.</p>
          </div>
        </motion.div>
      </section>

      {/* 4. 4 Pillar Feature Cards */}
      <section className="w-full max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Four Pillars of Success
          </h2>
          <p className="text-muted-foreground">
            Everything you need, built specifically for your role.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {[
            {
              icon: <Building2 className="w-8 h-8 text-primary" />,
              role: "Founders",
              features: [
                "Raise capital efficiently",
                "Hire verified talent seamlessly",
                "Launch to early adopters",
              ],
              color: "from-primary/20",
            },
            {
              icon: <Briefcase className="w-8 h-8 text-primary" />,
              role: "Investors",
              features: [
                "Exclusive deal flow",
                "Built-in smart escrow",
                "Direct founder communication",
              ],
              color: "from-primary/20",
            },
            {
              icon: <Megaphone className="w-8 h-8 text-blue-400" />,
              role: "Creators",
              features: [
                "Monetize your audience",
                "Partner with top startups",
                "Secure milestone payments",
              ],
              color: "from-blue-500/20",
            },
            {
              icon: <User className="w-8 h-8 text-amber-400" />,
              role: "Consumers",
              features: [
                "Discover trending products",
                "Earn rewards for feedback",
                "Influence product roadmaps",
              ],
              color: "from-amber-500/20",
            },
          ].map((pillar, i) => (
            <motion.div
              key={pillar.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`glass-panel p-8 rounded-3xl border border-border bg-gradient-to-br ${pillar.color} to-transparent hover:border-border/60 transition-opacity`}
            >
              <div className="mb-6 p-4 bg-background rounded-2xl inline-block">
                {pillar.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{pillar.role}</h3>
              <ul className="space-y-4">
                {pillar.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-foreground/80"
                  >
                    <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Trust/Escrow Section */}
      <section className="w-full bg-background/50 border-y border-border py-20 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="flex items-center gap-2 text-primary font-bold mb-4">
              <ShieldCheck className="w-6 h-6" />
              <span>Smart Escrow</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">Built-in deal security.</h2>
            <p className="text-xl text-muted-foreground mb-8">
              No more chasing invoices or worrying about non-delivery. Unify
              Escrow holds funds securely until predefined milestones are met.
            </p>
            <Link
              href="/signup"
              className="text-primary font-bold hover:text-primary transition-opacity inline-flex items-center gap-2 py-3 px-2 min-h-[44px]"
            >
              Learn how it works <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full max-w-md"
          >
            <div className="glass-panel p-8 rounded-3xl border border-border relative">
              <div className="absolute top-8 right-8 text-primary">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xl mb-8">Project: MVP Design</h3>

              <div className="space-y-8 relative before:absolute before:inset-0 before:left-[11px] md:before:left-1/2 before:-translate-x-1/2 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-border">
                <div className="relative flex items-center group is-active">
                  <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full border-4 border-background bg-primary text-black shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 shadow-sm" />
                  <div className="flex-1 min-w-0 md:w-[calc(50%-1.5rem)] md:flex-initial p-4 glass-panel rounded-xl ml-8 md:ml-0 md:mr-auto">
                    <div className="text-sm font-bold text-foreground mb-1">
                      Funds Deposited
                    </div>
                    <div className="text-xs text-muted-foreground">
                      $5,000 securely locked
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center group">
                  <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full border-4 border-background bg-muted-foreground shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2" />
                  <div className="flex-1 min-w-0 md:w-[calc(50%-1.5rem)] md:flex-initial p-4 glass-panel rounded-xl ml-8 md:ml-0 md:ml-auto border-border opacity-60">
                    <div className="text-sm font-bold text-foreground mb-1">
                      Milestone 1 Met
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Release $2,500
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center group">
                  <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full border-4 border-background bg-muted-foreground shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2" />
                  <div className="flex-1 min-w-0 md:w-[calc(50%-1.5rem)] md:flex-initial p-4 glass-panel rounded-xl ml-8 md:ml-0 md:mr-auto border-border opacity-60">
                    <div className="text-sm font-bold text-foreground mb-1">
                      Completed
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Release final $2,500
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. Unify Pro Teaser */}
      <section className="w-full max-w-5xl mx-auto px-4 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Start for free. Scale with Pro.
          </h2>
          <p className="text-muted-foreground">
            Simple, transparent pricing for teams of all sizes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
          {/* Free Tier */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-8 rounded-3xl border border-border flex flex-col hover:border-white/30 hover:shadow-sm transition-transform transition-opacity duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary rounded-full blur-2xl group-hover:bg-secondary transition-opacity pointer-events-none" />
            <h3 className="text-2xl font-bold mb-2">Basic</h3>
            <div className="text-4xl font-extrabold mb-6">
              $0
              <span className="text-lg text-muted-foreground font-normal">
                /mo
              </span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-muted-foreground" />{" "}
                Standard feed access
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-muted-foreground" /> Up to
                3 active projects
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-muted-foreground" />{" "}
                Standard escrow fees (3%)
              </li>
            </ul>
            <Link
              href="/signup"
              className="w-full py-3 rounded-xl border border-border/60 text-center font-bold hover:bg-secondary transition-opacity min-h-[48px] flex items-center justify-center"
            >
              Get Started Free
            </Link>
          </motion.div>

          {/* Pro Tier */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel p-8 rounded-3xl border border-primary/50 shadow-sm relative flex flex-col overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-primary" />
            <div className="absolute top-6 right-6 px-3 py-1 bg-gradient-to-r from-primary to-primary text-black text-xs font-bold rounded-full">
              RECOMMENDED
            </div>

            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
              Unify Pro <Zap className="w-5 h-5 text-primary" />
            </h3>
            <div className="text-4xl font-extrabold mb-6">
              $10
              <span className="text-lg text-muted-foreground font-normal">
                /mo
              </span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Priority
                algorithmic boost
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Unlimited
                active projects
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Reduced escrow
                fees (1%)
              </li>
              <li className="flex items-center gap-3 text-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Advanced
                analytics dashboard
              </li>
            </ul>
            <Link
              href="/signup"
              className="w-full btn-premium text-center min-h-[48px] flex items-center justify-center"
            >
              Upgrade to Pro
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="w-full bg-gradient-to-br from-primary/10 to-primary/10 border-y border-border py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-background backdrop-blur-sm" />
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-3xl mx-auto px-4"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
            Ready to make it matter?
          </h2>
          <p className="text-xl text-foreground/80 mb-10">
            Join thousands of top-tier founders and investors building the
            future on Unify.
          </p>
          <Link
            href="/signup"
            className="btn-premium inline-flex items-center gap-2 text-lg px-8 py-4 rounded-2xl active-squish"
          >
            Get Early Access <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* 8. Footer */}
      <footer className="w-full border-t border-border bg-[#0a0a0a] py-12 text-center text-sm text-muted-foreground">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-bold text-foreground opacity-50 hover:opacity-100 transition-opacity">
            <div className="w-6 h-6 rounded bg-card flex items-center justify-center">
              U
            </div>
            Unify
          </div>

          <div className="flex gap-4">
            <Link
              href="#"
              className="py-2.5 px-3 rounded-lg hover:text-foreground hover:bg-secondary transition-opacity inline-flex items-center min-h-[44px]"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="py-2.5 px-3 rounded-lg hover:text-foreground hover:bg-secondary transition-opacity inline-flex items-center min-h-[44px]"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="py-2.5 px-3 rounded-lg hover:text-foreground hover:bg-secondary transition-opacity inline-flex items-center min-h-[44px]"
            >
              Contact
            </Link>
          </div>

          <div>
            © {new Date().getFullYear()} Ambixion Corp. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

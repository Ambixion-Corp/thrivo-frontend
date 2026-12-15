"use client";

import { CheckCircle2, X, Lock, ShieldCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useActiveDealStore } from "@/store/activeDealStore";
import { RequestAccessModal } from "@/features/escrow/components/RequestAccessModal";
import { useRouter } from "next/navigation";

export function DealSheetBody({
  onCloseMobile,
}: {
  onCloseMobile?: () => void;
}) {
  const { activeDeal } = useActiveDealStore();
  const [isNdaOpen, setIsNdaOpen] = useState(false);
  const router = useRouter();

  const history = activeDeal.mrrHistory || [12, 18, 24, 29, 35, 42.5];
  const maxVal = Math.max(...history, 50) * 1.15;

  const width = 250;
  const height = 115;
  const points = history.map((val, idx) => {
    const x = (idx / (history.length - 1)) * width;
    const y = height - (val / maxVal) * (height - 20) - 8;
    return { x, y, val };
  });

  const linePath = points
    .map(
      (pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`,
    )
    .join(" ");
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const highlightPoint = points[points.length - 1] || points[0];

  return (
    <>
      <div className="flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div>
              <h2 className="text-base font-semibold text-white tracking-tight">
                Contextual Deal sheet
              </h2>
              <p className="text-[11px] text-zinc-400 mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2EE59D]" />
                Active Pitch:{" "}
                <strong className="text-white">{activeDeal.startupName}</strong>
              </p>
            </div>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1.5 rounded-full bg-white/5 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Verified MRR Metrics Chart Card (Exact Slide 1 Match) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-zinc-200">
                  Verified MRR metrics
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#2EE59D] fill-[#2EE59D]/15" />
              </div>
              <span className="text-xs font-mono font-bold text-[#2EE59D]">
                {activeDeal.momGrowth}
              </span>
            </div>

            {/* SVG Chart with Y-axis & X-axis */}
            <div className="flex items-stretch gap-2.5 pt-2">
              {/* Y-Axis Labels: $0 to $150K */}
              <div className="flex flex-col justify-between text-[10px] font-mono text-zinc-500 pb-5 pr-1 select-none">
                <span>$150K</span>
                <span>$120K</span>
                <span>$90K</span>
                <span>$60K</span>
                <span>$30K</span>
                <span>$0</span>
              </div>

              {/* Plot Area */}
              <div className="flex-1 flex flex-col">
                <div className="relative h-[125px] w-full">
                  <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-full overflow-visible"
                  >
                    <defs>
                      <linearGradient
                        id="emeraldAreaGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#2EE59D"
                          stopOpacity="0.28"
                        />
                        <stop
                          offset="100%"
                          stopColor="#2EE59D"
                          stopOpacity="0.0"
                        />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Grid Lines */}
                    {[0.1, 0.3, 0.5, 0.7, 0.9].map((ratio, idx) => (
                      <line
                        key={idx}
                        x1={0}
                        y1={height * ratio}
                        x2={width}
                        y2={height * ratio}
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Vertical Dashed Callout Line */}
                    <line
                      x1={highlightPoint.x}
                      y1={highlightPoint.y}
                      x2={highlightPoint.x}
                      y2={height}
                      stroke="rgba(46,229,157,0.35)"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />

                    {/* Area Fill */}
                    <path d={areaPath} fill="url(#emeraldAreaGrad)" />

                    {/* Glowing Emerald Trend Line */}
                    <path
                      d={linePath}
                      fill="none"
                      stroke="#2EE59D"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Highlighted Node */}
                    <circle
                      cx={highlightPoint.x}
                      cy={highlightPoint.y}
                      r="4.5"
                      fill="#09090B"
                      stroke="#2EE59D"
                      strokeWidth="2.5"
                    />

                    {/* Latest Node */}
                    <circle
                      cx={points[points.length - 1].x}
                      cy={points[points.length - 1].y}
                      r="3.5"
                      fill="#2EE59D"
                    />
                  </svg>

                  {/* Floating Callout Pill over Highlight Point */}
                  <div
                    style={{
                      left: `${(highlightPoint.x / width) * 100}%`,
                      top: `${Math.max(0, highlightPoint.y - 28)}px`,
                    }}
                    className="absolute -translate-x-1/2 px-2 py-0.5 rounded-md bg-zinc-900/95 border border-white/15 text-[10px] font-mono font-bold text-white shadow-lg pointer-events-none"
                  >
                    {activeDeal.mrr}
                  </div>
                </div>

                {/* X-Axis Months */}
                <div className="flex justify-between text-[10px] font-mono text-zinc-500 pt-1.5 px-0.5">
                  <span>Jan</span>
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>
                </div>
              </div>
            </div>
          </div>

          {/* Fundraising Progress Bar (Exact Slide 1 Match) */}
          <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-base font-bold text-white tracking-tight">
                Raising {activeDeal.raisingAmount} @ {activeDeal.valuationCap}
              </h3>
            </div>
            <p className="text-xs text-zinc-400">
              {activeDeal.committedAmount} of {activeDeal.raisingAmount}
            </p>

            {/* Emerald Progress Bar */}
            <div className="w-full h-2 rounded-full bg-zinc-800/90 overflow-hidden">
              <div
                style={{ width: `${activeDeal.committedPercent || 72}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#2EE59D] to-[#38BDF8] shadow-[0_0_12px_rgba(46,229,157,0.5)] transition-all duration-500"
              />
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-0.5">
              <span>
                {activeDeal.committedAmount} of {activeDeal.raisingAmount} @{" "}
                {activeDeal.valuationCap}
              </span>
              <span className="text-[#2EE59D] font-bold">
                {activeDeal.committedPercent}%
              </span>
            </div>
          </div>

          {/* Startup Quick Link & NDA Data Room */}
          <div className="pt-2 flex items-center gap-2">
            <Link
              href={`/founders/${activeDeal.founderId}`}
              onClick={onCloseMobile}
              className="flex-1 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.07] flex items-center justify-between transition-colors group min-w-0"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="relative h-7 w-7 rounded-full overflow-hidden border border-white/20 shrink-0">
                  <Image
                    src={activeDeal.founderAvatar}
                    alt={activeDeal.founderName}
                    fill
                    sizes="28px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <span className="text-xs font-semibold text-zinc-200 group-hover:text-white truncate">
                  {activeDeal.startupName}
                </span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setIsNdaOpen(true)}
              className="px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.07] text-xs font-semibold text-zinc-300 hover:text-[#2EE59D] flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-[#2EE59D]" />
              <span>NDA Vault</span>
            </button>
          </div>
        </div>

        {/* Bottom Primary CTA Stack (Exact Slide 1 Match) */}
        <div className="space-y-2.5 pt-2">
          <Link
            href="/messages"
            onClick={onCloseMobile}
            className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#2EE59D] via-[#38BDF8] to-[#A855F7] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-[0_6px_25px_rgba(46,229,157,0.28)] hover:brightness-110 active:scale-[0.99] transition-all"
          >
            Connect Founder
          </Link>

          <Link
            href="/checkout"
            onClick={onCloseMobile}
            className="w-full py-3.5 px-5 rounded-full bg-transparent hover:bg-white/[0.05] border border-white/15 hover:border-white/30 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-zinc-300" />
            Commit Escrow
          </Link>
        </div>
      </div>

      <RequestAccessModal
        isOpen={isNdaOpen}
        onClose={() => setIsNdaOpen(false)}
        onAccessGranted={() => {
          setIsNdaOpen(false);
          if (onCloseMobile) onCloseMobile();
          router.push(`/founders/${activeDeal.founderId}`);
        }}
        founderName={activeDeal.founderName}
      />
    </>
  );
}

export function ContextualDealSheetCard() {
  return (
    <div className="hidden xl:block w-[340px] 2xl:w-[365px] shrink-0 rounded-3xl bg-[#111115]/95 border border-white/[0.08] p-5 shadow-2xl sticky top-4">
      <DealSheetBody />
    </div>
  );
}

export function RightSidebar() {
  const { isMobileSheetOpen, setMobileSheetOpen } = useActiveDealStore();

  return (
    <>
      {/* Mobile / Tablet Slide-Up Contextual Deal Sheet Drawer (< xl) */}
      {isMobileSheetOpen && (
        <div
          className="xl:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end justify-center"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-t-3xl bg-[#0D0D12] border-t border-white/15 p-5 pb-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-4" />
            <DealSheetBody onCloseMobile={() => setMobileSheetOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

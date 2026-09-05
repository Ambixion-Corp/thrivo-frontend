"use client";

import Link from "next/link";
import { StartupProfile } from "../types";
import {
  Lock,
  FileText,
  ShieldAlert,
  FilePieChart,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

interface StartupDataRoomTabProps {
  startup: StartupProfile;
}

export function StartupDataRoomTab({ startup }: StartupDataRoomTabProps) {
  const documents = startup.dataRoom?.documents || [];

  return (
    <div className="space-y-8">
      {/* Confidentiality Warning Banner */}
      <div className="w-full bg-red-500/10 border border-red-500/20 rounded-3xl p-5 flex items-start gap-4 shadow-xl">
        <ShieldAlert className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="text-red-400 font-extrabold text-sm tracking-wide uppercase">
            Confidential Investor Data Room
          </h3>
          <p className="text-xs text-red-300/90 leading-relaxed font-medium">
            All materials in this Data Room are protected under strict
            Non-Disclosure Agreement (NDA). Downloads and views are digitally
            watermarked and logged to your active session.
          </p>
        </div>
      </div>

      {/* Main Teaser Container */}
      <div className="glass-panel rounded-3xl p-6 md:p-10 border border-border space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
                Investor Vault Preview
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-xl font-medium">
              Access audited financials, Cap Table models, legal IP disclosures,
              and complete Series A pitch materials.
            </p>
          </div>

          <Link
            href={`/startups/${startup.id}/dataroom`}
            className="btn-premium active-squish py-3.5 px-6 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 shrink-0 shadow-2xl"
          >
            Launch Full Data Room <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Document Inventory Teaser List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Available Documents ({documents.length > 0 ? documents.length : 4})
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.length > 0 ? (
              documents.map((doc) => (
                <div
                  key={doc.id}
                  className="glass-panel p-4 rounded-2xl border border-border flex items-center justify-between hover:border-primary/30 transition-transform transition-opacity"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-xl bg-card text-primary border border-border shrink-0">
                      {doc.category === "financials" ? (
                        <FilePieChart className="w-5 h-5" />
                      ) : (
                        <FileText className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground truncate">
                        {doc.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-medium">
                        {doc.sizeFormatted} • Confidential
                      </p>
                    </div>
                  </div>

                  <span className="p-2 rounded-lg bg-card text-muted-foreground shrink-0">
                    <Lock className="w-4 h-4 text-primary" />
                  </span>
                </div>
              ))
            ) : (
              <>
                <div className="glass-panel p-4 rounded-2xl border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        Series_A_Pitch_Deck_v3.pdf
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        12.4 MB • Watermarked
                      </p>
                    </div>
                  </div>
                  <Lock className="w-4 h-4 text-primary" />
                </div>
                <div className="glass-panel p-4 rounded-2xl border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FilePieChart className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        Q2_2026_Audited_Financials.xlsx
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        2.1 MB • Confidential
                      </p>
                    </div>
                  </div>
                  <Lock className="w-4 h-4 text-primary" />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Security Features List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> Dynamic IP
            Watermarking
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" /> Audit Trail
            Session Logging
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-400" /> Granular Tiered
            NDA Control
          </div>
        </div>
      </div>
    </div>
  );
}

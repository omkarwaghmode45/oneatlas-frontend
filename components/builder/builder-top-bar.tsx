"use client";

import { Cloud, GitBranch, Share2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuilderStore } from "@/store/builder-store";

export function BuilderTopBar() {
  const { appName, setAppName, environment, schemaVersion } = useBuilderStore();

  return (
    <div className="flex min-h-16 flex-wrap items-start justify-between gap-3 border-b border-white/10 bg-[#091423] px-3 py-3 sm:px-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span className="mt-0.5 h-2.5 w-2.5 rounded-full bg-atlas-mint shadow-[0_0_16px_rgba(0,212,177,.45)]" />
        <div className="min-w-0">
          <input value={appName} onChange={(event) => setAppName(event.target.value)} className="min-w-0 bg-transparent text-sm font-semibold text-white outline-none transition placeholder:text-slate-500 focus:bg-white/[.03]" aria-label="Application name" />
          <div className="mt-1 flex flex-wrap items-center gap-2.5 text-[11px] uppercase tracking-[0.16em] text-slate-500">
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-white/10 px-2 py-1 text-slate-300"><GitBranch className="h-3 w-3 shrink-0" /><span className="truncate">{schemaVersion}</span></span>
            <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-atlas-mint/20 bg-atlas-mint/10 px-2 py-1 text-emerald-100"><Cloud className="h-3 w-3 shrink-0" /><span className="truncate">{environment}</span></span>
            <span className="inline-flex max-w-full items-center rounded-full border border-white/10 px-2 py-1 text-slate-400">Connected</span>
            <span className="inline-flex max-w-full items-center rounded-full border border-white/10 px-2 py-1 text-slate-400">Deploy ready</span>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto sm:flex-nowrap">
        <Button size="sm" variant="secondary" aria-label="Share app"><Share2 className="h-4 w-4" /><span className="hidden sm:inline">Share</span></Button>
        <Button size="sm" aria-label="Promote runtime"><UploadCloud className="h-4 w-4" /><span className="hidden sm:inline">Promote</span></Button>
      </div>
    </div>
  );
}

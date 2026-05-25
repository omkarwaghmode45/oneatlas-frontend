"use client";

import { useBuilderStore } from "@/store/builder-store";

export function BuilderStatusBar() {
  const { schemaVersion, environment } = useBuilderStore();
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 bg-[#091423] px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] text-slate-500 sm:px-4">
      <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 px-2 py-1 text-slate-300">Schema {schemaVersion}</span>
      <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 px-2 py-1 text-slate-300">Sync active</span>
      <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 px-2 py-1 text-slate-300">Mutations live</span>
      <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 px-2 py-1 text-slate-300">Last modified 18 seconds ago</span>
      <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-atlas-mint/20 bg-atlas-mint/10 px-2 py-1 text-emerald-100">{environment} runtime healthy</span>
    </div>
  );
}

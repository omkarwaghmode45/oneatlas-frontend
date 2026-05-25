"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuilderStore } from "@/store/builder-store";

const prompts = ["Add revenue analytics", "Rename contacts to clients", "Add approval workflow"];

export function ConversationStrip() {
  const { prompt, setPrompt, applyPrompt } = useBuilderStore();
  return (
    <div className="overflow-hidden border-t border-white/10 bg-[#091423] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">Conversational mutation lane</div>
          <div className="mt-1 break-words pr-2 text-sm text-slate-300">Schema-aware edits remain incremental and auditable.</div>
        </div>
        <div className="shrink-0 text-[11px] uppercase tracking-[0.16em] text-slate-500">AI activity live</div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {prompts.map((item) => (
          <button className="max-w-full rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 text-xs text-slate-300 transition hover:border-white/15 hover:bg-white/[.06] sm:truncate" key={item} onClick={() => setPrompt(item)}>{item}</button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-stretch gap-2 sm:flex-nowrap">
        <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/10 bg-white/[.035] px-3">
          <Sparkles className="h-4 w-4 text-atlas-primary2" />
          <input value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Describe a schema-aware mutation..." className="h-10 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />
        </label>
        <Button className="w-full sm:w-auto" variant="secondary" onClick={() => applyPrompt(prompt)}>Queue mutation</Button>
      </div>
    </div>
  );
}

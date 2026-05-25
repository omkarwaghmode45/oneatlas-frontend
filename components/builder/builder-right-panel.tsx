"use client";

import { useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { builderTree } from "@/data/builder";
import { useBuilderStore } from "@/store/builder-store";

const fields = ["name: string", "stage: enum", "owner: user", "forecast: currency", "updatedAt: timestamp"];

function findNode(id: string) {
  const queue = [...builderTree];
  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;
    if (node.id === id) return node;
    if (node.children) queue.push(...node.children);
  }
  return null;
}

export function BuilderRightPanel() {
  const { selectedNodeId, schemaVersion, environment } = useBuilderStore();
  const selectedNode = useMemo(() => findNode(selectedNodeId), [selectedNodeId]);
  return (
    <aside className="flex h-full min-w-0 flex-col overflow-hidden border-l border-white/10 bg-[#08111f] p-3 xl:p-4">
      <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Runtime properties</div>
      <div className="mt-2 rounded-xl border border-white/10 bg-black/20 p-3.5">
        <div className="truncate text-sm font-semibold text-white">{selectedNode?.name ?? selectedNodeId}</div>
        <div className="mt-1 break-words text-xs text-slate-400">{selectedNode?.type ?? "component"} node · {selectedNode?.status ?? "synced"} · {environment}</div>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <Badge tone="primary">Editable</Badge>
          <Badge tone="success">Synced</Badge>
          <Badge tone="neutral">{schemaVersion}</Badge>
        </div>
      </div>

      <div className="scrollbar-soft mt-3 min-h-0 space-y-3.5 overflow-y-auto pr-1 pb-3">
        <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Schema metadata</div>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {[["Version", schemaVersion], ["Owner", "ops.runtime"], ["State", selectedNode?.status ?? "synced"], ["Visibility", environment]].map(([label, value]) => (
              <div className="min-w-0 rounded-md border border-white/10 bg-white/[.035] px-2.5 py-2" key={label}>
                <div className="truncate text-[10px] uppercase tracking-[0.14em] text-slate-500">{label}</div>
                <div className="mt-1 break-words text-xs text-slate-200">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <label className="block text-xs text-slate-400">
          Component label
          <input className="mt-2 h-9 w-full rounded-md border border-white/10 bg-white/[.035] px-3 text-white outline-none focus:border-atlas-cyan" defaultValue={selectedNode?.name ?? "Deals pipeline"} />
        </label>
        <label className="block text-xs text-slate-400">
          Runtime permission
          <select className="mt-2 h-9 w-full rounded-md border border-white/10 bg-white/[.035] px-3 text-white outline-none focus:border-atlas-cyan" defaultValue="ops.editor">
            <option>ops.editor</option>
            <option>finance.viewer</option>
            <option>admin.owner</option>
          </select>
        </label>
        <label className="block text-xs text-slate-400">
          Mutation target
          <select className="mt-2 h-9 w-full rounded-md border border-white/10 bg-white/[.035] px-3 text-white outline-none focus:border-atlas-cyan" defaultValue="schema">
            <option>schema</option>
            <option>component</option>
            <option>workflow</option>
          </select>
        </label>
        <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
            <div className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Schema fields</div>
            <div className="mt-2 grid gap-2">
              {fields.map((field) => (
                <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 text-xs text-slate-300 break-words" key={field}>{field}</div>
              ))}
            </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Runtime settings</div>
          <div className="mt-3 grid gap-2 text-xs text-slate-300">
            <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 break-words">Audit trail enabled</div>
            <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 break-words">Live preview connected</div>
            <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 break-words">Mutation approval required</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

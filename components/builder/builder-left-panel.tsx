"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useBuilderStore } from "@/store/builder-store";
import type { BuilderNode } from "@/types/product";

function matchesNode(node: BuilderNode, query: string): boolean {
  if (!query) return true;
  const haystack = `${node.name} ${node.type} ${node.status}`.toLowerCase();
  return haystack.includes(query) || node.children?.some((child) => matchesNode(child, query)) === true;
}

function filterTree(nodes: BuilderNode[], query: string): BuilderNode[] {
  if (!query) return nodes;
  return nodes.filter((node) => matchesNode(node, query));
}

function NodeItem({ node, depth = 0 }: { node: BuilderNode; depth?: number }) {
  const { selectedNodeId, setSelectedNode } = useBuilderStore();
  const active = selectedNodeId === node.id;
  return (
    <div className="min-w-0">
      <button onClick={() => setSelectedNode(node.id)} className={`flex w-full items-center justify-between rounded-md border px-2.5 py-2.5 text-left text-xs transition ${active ? "border-atlas-primary/35 bg-atlas-primary/12 text-white" : "border-transparent text-slate-400 hover:border-white/10 hover:bg-white/[.04] hover:text-white"}`} style={{ paddingLeft: `${0.7 + depth * 0.7}rem` }}>
        <span className="min-w-0 truncate">{node.name}</span>
        <span className="ml-2 inline-flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-slate-500">
          <span className={`h-1.5 w-1.5 rounded-full ${node.status === "mutating" ? "bg-atlas-amber" : node.status === "draft" ? "bg-atlas-cyan" : "bg-atlas-mint"}`} />
          <span className="max-w-[5.5rem] truncate">{node.type}</span>
        </span>
      </button>
      {node.children?.map((child) => <NodeItem node={child} depth={depth + 1} key={child.id} />)}
    </div>
  );
}

export function BuilderLeftPanel() {
  const { tree } = useBuilderStore();
  const [query, setQuery] = useState("");
  const filteredTree = useMemo(() => filterTree(tree, query.trim().toLowerCase()), [tree, query]);
  const totalNodes = useMemo(() => tree.reduce((count, node) => count + 1 + (node.children?.length ?? 0), 0), [tree]);
  return (
    <aside className="hidden h-full min-w-0 border-r border-white/10 bg-[#08111f] p-3 md:flex md:flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">Runtime structure</div>
          <div className="mt-1 text-sm font-semibold text-white">Schema / components</div>
        </div>
        <span className="rounded-full border border-white/10 px-2 py-1 text-[11px] text-slate-400">{totalNodes} nodes</span>
      </div>
      <label className="mt-3 flex h-9 items-center gap-2 rounded-md border border-white/10 bg-white/[.035] px-2 text-xs text-slate-500">
        <Search className="h-3.5 w-3.5" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-600" placeholder="Search schema or component" />
      </label>
      <div className="scrollbar-soft mt-4 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 pb-3">
        {filteredTree.map((node) => (
          <details className="rounded-lg border border-white/10 bg-black/20 p-2.5 open:border-white/15 open:bg-white/[.035]" key={node.id} open={query.length > 0 || node.id === "schema"}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-2 py-1.5 text-sm font-medium text-white">
              <span className="min-w-0 truncate">{node.name}</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-slate-500">
                {node.type}
                <ChevronDown className="h-3 w-3" />
              </span>
            </summary>
            <div className="mt-2.5 space-y-1.5 pb-1">
              {node.children?.map((child) => <NodeItem node={child} key={child.id} />)}
            </div>
          </details>
        ))}
        <details className="rounded-lg border border-white/10 bg-black/20 p-2.5 open:border-white/15 open:bg-white/[.035]" open>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-2 py-1.5 text-sm font-medium text-white">
            Mutation history
            <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
          </summary>
          <div className="mt-2.5 flex flex-wrap gap-2 px-2 pb-1 text-xs text-slate-300">
            <div className="min-w-0 max-w-full rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 break-words">Queued approval workflow mutation</div>
            <div className="min-w-0 max-w-full rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 break-words">Renamed contacts to clients</div>
            <div className="min-w-0 max-w-full rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 break-words">Promoted schema v2.14.3 to preview</div>
          </div>
        </details>
      </div>
      <div className="mt-3 rounded-lg border border-white/10 bg-white/[.03] px-3 py-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
        <span className="block break-words">Search narrows component scope before mutation</span>
      </div>
    </aside>
  );
}

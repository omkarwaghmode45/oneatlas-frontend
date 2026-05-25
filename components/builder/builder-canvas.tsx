import { Activity, DollarSign, Users } from "lucide-react";

const stats = [
  ["Pipeline", "$1.24M", "$160k in motion", DollarSign],
  ["Accounts", "324", "12 updated today", Users],
  ["AI actions", "47", "6 mutations queued", Activity]
] as const;

const chartValues = [38, 45, 52, 48, 61, 69, 72, 64, 78, 74, 88, 84] as const;

const accounts = [
  ["Acme", "$84k", "Expansion", "Healthy"],
  ["Northstar", "$42k", "Review", "Needs follow-up"],
  ["Helio", "$18k", "Qualified", "On track"],
  ["Orbit", "$56k", "Proposal", "Awaiting approval"]
] as const;

const runtimeFeed = [
  ["Add approval workflow", "queued", "12s ago"],
  ["Rename contacts to clients", "applied", "2m ago"],
  ["Add revenue analytics", "draft", "5m ago"]
] as const;

export function BuilderCanvas() {
  return (
    <section className="min-h-0 min-w-0 overflow-y-auto overflow-x-hidden bg-[#0a1324] p-3 md:p-4">
      <div className="mx-auto flex h-full w-full min-w-0 flex-col gap-4 rounded-2xl border border-white/10 bg-[#0c1528] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,.04)] sm:p-4">
        <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold tracking-normal text-white sm:text-lg">Revenue Operations</h2>
            <p className="mt-1 break-words text-xs leading-5 text-slate-400 sm:text-sm">CRM runtime preview &middot; synced 18s ago &middot; schema v2.14.3</p>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <span className="w-fit rounded-full border border-atlas-mint/20 bg-atlas-mint/10 px-3 py-1 text-xs font-medium text-emerald-100">Live schema</span>
            <span className="w-fit rounded-full border border-white/10 bg-white/[.04] px-3 py-1 text-xs font-medium text-slate-300">Preview</span>
          </div>
        </div>

        <div className="mt-1 grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-3">
          {stats.map(([label, value, detail, Icon]) => (
            <div className="min-w-0 rounded-xl border border-white/10 bg-white/[.035] p-3 transition hover:border-white/15 hover:bg-white/[.05] sm:p-4" key={label}>
              <div className="flex items-center justify-between gap-2">
                <Icon className="h-4 w-4 shrink-0 text-atlas-cyan" />
                <span className="h-1.5 w-1.5 rounded-full bg-atlas-mint/80" />
              </div>
              <div className="mt-4 min-w-0 truncate text-xl font-semibold tracking-normal text-white sm:text-2xl">{value}</div>
              <div className="mt-1 truncate text-xs font-medium text-slate-400">{label}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">{detail}</div>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 gap-4 xl:grid-cols-[minmax(0,1.1fr)_minmax(18rem,.9fr)]">
          <div className="min-w-0 space-y-4">
            <div className="rounded-xl border border-white/10 bg-black/20 p-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-medium text-white">Revenue velocity</div>
                  <div className="mt-1 text-xs text-slate-400">Quarterly revenue movement in the live runtime</div>
                </div>
                <span className="rounded-full border border-white/10 px-2 py-1 text-[11px] uppercase tracking-[0.16em] text-slate-500">Live chart</span>
              </div>
              <div className="runtime-grid mt-3 flex h-32 items-end gap-2 rounded-lg border border-white/10 bg-white/[.025] p-2.5">
                {chartValues.map((value, index) => (
                  <div className="flex flex-1 flex-col items-center gap-2" key={`${value}-${index}`}>
                    <div className="w-full rounded-t-md bg-gradient-to-t from-atlas-primary/60 via-atlas-cyan/70 to-atlas-mint/80" style={{ height: `${value}%`, minHeight: "1.5rem" }} />
                    <span className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Q{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-medium text-white">Accounts table</div>
                <span className="text-xs text-slate-500">Schema-aware preview</span>
              </div>
              <div className="mt-3 grid gap-2.5">
                {accounts.map(([name, value, stage, health]) => (
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-md border border-white/10 bg-white/[.035] px-3 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto_auto]" key={name}>
                    <span className="min-w-0 truncate font-medium text-white">{name}</span>
                    <span className="justify-self-end whitespace-nowrap text-sm font-semibold text-slate-200">{value}</span>
                    <span className="col-span-2 max-w-full truncate rounded-full border border-white/10 bg-white/[.04] px-2 py-1 text-xs text-slate-400 sm:col-span-1 sm:justify-self-end">{stage} · {health}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-4">
            <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
              <div className="text-sm font-medium text-white">Runtime activity</div>
              <div className="mt-3 space-y-3">
                {runtimeFeed.map(([item, state, time]) => (
                  <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-3 text-xs" key={item}>
                    <span className={`mt-1 h-2 w-2 rounded-full ${state === "queued" ? "bg-atlas-amber" : state === "applied" ? "bg-atlas-mint" : "bg-atlas-cyan"}`} />
                    <span className="min-w-0 text-slate-400">
                      <span className="block truncate text-slate-200">{item}</span>
                      <span className="mt-0.5 block text-slate-600">{state} · {time}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-medium text-white">Deployment snapshot</div>
                <span className="rounded-full border border-atlas-mint/20 bg-atlas-mint/10 px-2 py-1 text-[11px] text-emerald-100">Preview sync</span>
              </div>
              <div className="mt-3 grid gap-2.5 text-xs text-slate-400">
                <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 break-words">Schema promoted from draft to preview</div>
                <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 break-words">Connection status: live against operational API</div>
                <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 break-words">Mutation trail preserved for audit review</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

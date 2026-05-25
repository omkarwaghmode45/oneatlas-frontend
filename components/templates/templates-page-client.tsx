"use client";

import { useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { TemplateCard } from "@/components/templates/template-card";
import { templates } from "@/data/templates";
import { useTemplateStore } from "@/store/template-store";
import type { TemplateComplexity } from "@/types/product";

const complexities: Array<TemplateComplexity | "All"> = ["All", "Starter", "Operational", "Advanced"];

export function TemplatesPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { category, complexity, selectedTemplate, setCategory, setComplexity, setSelectedTemplate } = useTemplateStore();
  const categories = useMemo(() => ["All", ...Array.from(new Set(templates.map((template) => template.category)))], []);

  useEffect(() => {
    setCategory(searchParams.get("category") ?? "All");
    setComplexity((searchParams.get("complexity") as TemplateComplexity | null) ?? "All");
  }, [searchParams, setCategory, setComplexity]);

  const sync = (nextCategory: string, nextComplexity: TemplateComplexity | "All") => {
    const params = new URLSearchParams();
    if (nextCategory !== "All") params.set("category", nextCategory);
    if (nextComplexity !== "All") params.set("complexity", nextComplexity);
    const query = params.toString();
    router.push(query ? `/templates?${query}` : "/templates");
  };

  const filtered = templates.filter((template) => (category === "All" || template.category === category) && (complexity === "All" || template.complexity === complexity));

  return (
    <section className="runtime-grid py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="Templates" title="Deployable operational systems, not marketing cards." description="Filter reusable runtime templates by team, complexity, and schema footprint." />
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {[["Deployable systems", templates.length.toString()], ["Operational templates", templates.filter((template) => template.complexity === "Operational").length.toString()], ["Schema nodes", templates.reduce((count, template) => count + template.schemaNodes, 0).toString()]].map(([label, value]) => (
            <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3" key={label}>
              <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">{label}</div>
              <div className="mt-1 text-xl font-semibold text-white">{value}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2" aria-label="Template category filters">
          {categories.map((item) => (
            <button className={`rounded-full border px-3 py-2 text-sm transition hover:-translate-y-0.5 hover:bg-white/[.06] ${category === item ? "border-atlas-primary bg-atlas-primary/15 text-white" : "border-white/10 text-slate-400"}`} key={item} onClick={() => sync(item, complexity)} aria-pressed={category === item}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Template complexity filters">
          {complexities.map((item) => (
            <button className={`rounded-full border px-3 py-2 text-sm transition hover:-translate-y-0.5 hover:bg-white/[.06] ${complexity === item ? "border-atlas-mint bg-atlas-mint/10 text-white" : "border-white/10 text-slate-400"}`} key={item} onClick={() => sync(category, item)} aria-pressed={complexity === item}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((template) => <TemplateCard template={template} key={template.id} onPreview={setSelectedTemplate} />)}
        </div>
      </Container>
      {selectedTemplate ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="template-preview-title" onClick={() => setSelectedTemplate(null)}>
            <div className="surface-elevated w-full max-w-xl rounded-lg p-6" onClick={(event) => event.stopPropagation()}>
            <div className="flex flex-wrap gap-2 text-xs text-slate-400">
              <span className="rounded-full border border-white/10 px-2 py-1">{selectedTemplate.category}</span>
              <span className="rounded-full border border-white/10 px-2 py-1">{selectedTemplate.complexity}</span>
              <span className="rounded-full border border-white/10 px-2 py-1">{selectedTemplate.schemaNodes} schema nodes</span>
            </div>
            <h2 id="template-preview-title" className="mt-2 text-2xl font-semibold text-white">{selectedTemplate.title}</h2>
            <p className="mt-4 text-slate-300">{selectedTemplate.description}</p>
            <div className="mt-5 grid gap-2">
              {selectedTemplate.metrics.map((metric) => (
                <div className="rounded-md border border-white/10 bg-white/[.03] px-3 py-2 text-sm text-slate-300" key={metric}>{metric}</div>
              ))}
            </div>
            <button className="mt-6 rounded-md bg-atlas-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-atlas-primary2" onClick={() => setSelectedTemplate(null)}>Close preview</button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

import { ArrowUpRight, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RuntimeTemplate } from "@/types/product";

type TemplateCardProps = {
  template: RuntimeTemplate;
  onPreview?: (template: RuntimeTemplate) => void;
};

export function TemplateCard({ template, onPreview }: TemplateCardProps) {
  return (
    <Card className="group flex min-h-[22rem] flex-col overflow-hidden p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>{template.category}</Badge>
            <Badge tone={template.complexity === "Advanced" ? "warning" : template.complexity === "Operational" ? "primary" : "success"}>{template.complexity}</Badge>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-white transition group-hover:text-white">{template.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{template.description}</p>
        </div>
        <span className="h-3 w-3 rounded-full shadow-[0_0_18px_currentColor]" style={{ backgroundColor: template.accent, color: template.accent }} />
      </div>
      <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="text-xs uppercase tracking-[0.16em] text-slate-500">Runtime preview</div>
          <span className="text-xs text-slate-400">{template.schemaNodes} schema nodes</span>
        </div>
        <div className="runtime-grid mt-3 grid gap-2 rounded-lg border border-white/10 bg-white/[.025] p-3">
          <div className="rounded-md border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-slate-300">{template.metrics[0]}</div>
          <div className="rounded-md border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-slate-300">{template.metrics[1]}</div>
          <div className="rounded-md border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-slate-300">{template.metrics[2]}</div>
        </div>
      </div>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[.06]" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-atlas-primary via-atlas-cyan to-atlas-mint" style={{ width: `${Math.min(92, template.schemaNodes + 18)}%` }} />
      </div>
      <div className="mt-auto flex items-center justify-between pt-5">
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => onPreview?.(template)} aria-label={`Preview ${template.title}`}><Eye className="h-4 w-4" />Preview</Button>
          <Button size="sm" aria-label={`Use ${template.title}`}><ArrowUpRight className="h-4 w-4" />Use</Button>
        </div>
      </div>
    </Card>
  );
}

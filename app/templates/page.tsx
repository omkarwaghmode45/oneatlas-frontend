import { Suspense } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { TemplatesPageClient } from "@/components/templates/templates-page-client";

export default function TemplatesPage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-[65vh] px-6 py-16 text-slate-400">Loading templates...</div>}>
        <TemplatesPageClient />
      </Suspense>
    </PageShell>
  );
}

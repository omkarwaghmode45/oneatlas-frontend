"use client";

import Link from "next/link";
import { Container } from "@/components/layout/container";
import { TemplateCard } from "@/components/templates/template-card";
import { Button } from "@/components/ui/button";
import { templates } from "@/data/templates";
import { SectionHeading } from "./section-heading";

export function TemplatesShowcase() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Reusable operations" title="Start from runtime-aware templates." description="Templates are schema packages, not static screens. Use them as operational foundations and mutate from there." />
          <Button variant="secondary" asChild><Link href="/templates">View all templates</Link></Button>
        </div>
        <div className="scrollbar-soft -mx-4 mt-10 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
          {templates.map((template) => (
            <div className="w-[20rem] shrink-0 snap-start md:w-[23rem]" key={template.id}>
              <TemplateCard template={template} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

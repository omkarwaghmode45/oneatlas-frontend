import Link from "next/link";
import { ArrowRight, GitBranch, Radio } from "lucide-react";
import { BuilderShell } from "@/components/builder/builder-shell";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="runtime-grid relative overflow-hidden border-b border-white/10 py-12 sm:py-16 md:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-atlas-cyan/40 to-transparent" />
      <Container>
        <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:items-center">
          <Reveal>
            <Badge tone="success"><Radio className="mr-1 h-3 w-3" />Runtime schema active</Badge>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-normal text-white sm:text-5xl md:text-6xl md:leading-[1.02]">
              AI-native runtime apps that stay editable after generation.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              OneAtlas turns operational intent into schema-backed applications, then evolves them through precise conversational mutations, versioned workflows, and deployment-aware runtime controls.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild><Link href="#builder">Start Building <ArrowRight className="h-4 w-4" /></Link></Button>
              <Button size="lg" variant="secondary" asChild><Link href="/templates">Explore Templates</Link></Button>
            </div>
            <div className="mt-7 grid gap-3 text-xs text-slate-400 sm:grid-cols-3">
              {[
                ["Incremental mutations", "No rewrite required"],
                ["Schema source of truth", "Version-aware changes"],
                ["Tenant-ready runtime", "Deployment controls"]
              ].map(([title, detail]) => (
                <span className="min-w-0 inline-flex items-start gap-2 rounded-lg border border-white/10 bg-white/[.035] px-3 py-2" key={title}>
                  <GitBranch className="mt-0.5 h-3.5 w-3.5 shrink-0 text-atlas-cyan" />
                  <span className="min-w-0">
                    <span className="block truncate text-slate-200">{title}</span>
                    <span className="block truncate text-slate-500">{detail}</span>
                  </span>
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="min-w-0">
            <BuilderShell compact />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

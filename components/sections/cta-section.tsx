import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CtaSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal className="surface-operational relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-atlas-cyan/30 to-transparent" />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-atlas-mint/20 bg-atlas-mint/10 px-3 py-1 text-xs font-medium text-emerald-100">
                <ShieldCheck className="h-3.5 w-3.5" />
                Runtime governance ready
              </div>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-normal text-white sm:text-4xl">
                Turn an operational workflow into a live, versioned app surface.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Start from a template, inspect the schema, and evolve the system with precise AI mutations without losing production control.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button size="lg" asChild>
                <Link href="/#builder">Open builder <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/templates">Browse templates</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

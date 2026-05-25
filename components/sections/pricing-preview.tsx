import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { pricing } from "@/data/content";
import { SectionHeading } from "./section-heading";

export function PricingPreview() {
  return (
    <section className="border-y border-white/10 bg-white/[.015] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Pricing" title="Scale from prototype to governed runtime." description="Choose the operating layer that matches the apps, environments, and controls your team needs." />
          <Button variant="secondary" asChild><Link href="/pricing">Compare plans</Link></Button>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricing.map((tier, index) => (
            <Reveal delay={index * 0.05} className={`relative rounded-xl border p-6 transition duration-300 hover:-translate-y-1 ${tier.highlighted ? "border-atlas-primary/40 bg-atlas-primary/10" : "border-white/10 bg-[#0b1324] hover:border-white/15 hover:bg-white/[.045]"}`} key={tier.name}>
              {tier.highlighted ? <div className="absolute right-4 top-4 rounded-full border border-atlas-primary/30 bg-atlas-primary/15 px-2 py-1 text-xs text-indigo-100">Most used</div> : null}
              <Badge tone={tier.highlighted ? "primary" : "neutral"}>{tier.name}</Badge>
              <div className="mt-5 text-4xl font-semibold tracking-normal text-white">{tier.price}</div>
              <p className="mt-3 text-sm leading-6 text-slate-400">{tier.description}</p>
              <div className="mt-6 grid gap-3">
                {tier.features.map((feature) => (
                  <div className="flex items-center gap-3 text-sm text-slate-300" key={feature}>
                    <span className="h-1.5 w-1.5 rounded-full bg-atlas-mint" />
                    {feature}
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

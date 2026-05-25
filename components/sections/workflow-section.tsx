import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "./section-heading";

const steps = ["Prompt", "Template Matching", "Runtime Schema", "Conversational Editing", "Deployment"];

export function WorkflowSection() {
  return (
    <section id="product" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="How it works" title="From operational request to versioned runtime." description="OneAtlas interprets the workflow, matches reusable templates, creates a schema, then applies live mutations as your app evolves." />
        <div className="mt-10 grid gap-3 md:grid-cols-5">
          {steps.map((step, index) => (
            <Reveal delay={index * 0.04} className="rounded-xl border border-white/10 bg-[#0b1324] p-4 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[.045]" key={step}>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">0{index + 1}</span>
                {index < steps.length - 1 ? <ArrowRight className="hidden h-4 w-4 text-slate-600 md:block" /> : null}
              </div>
              <div className="mt-6 text-sm font-medium text-white">{step}</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

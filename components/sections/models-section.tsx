import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "./section-heading";

const models = ["OpenAI", "Claude", "Gemini", "DeepSeek"];

export function ModelsSection() {
  return (
    <section className="border-y border-white/10 bg-white/[.015] py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <SectionHeading eyebrow="Model orchestration" title="Build with the latest models." description="Route generation, schema reasoning, tests, and runtime edits through the right model for the job." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {models.map((model, index) => (
              <Reveal delay={index * 0.04} className="rounded-xl border border-white/10 bg-[#0b1324] p-5 text-center text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[.045]" key={model}>
                <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-atlas-cyan/70" />
                {model}
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

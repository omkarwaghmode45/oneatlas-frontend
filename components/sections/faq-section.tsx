import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { faqs } from "@/data/content";
import { SectionHeading } from "./section-heading";

export function FaqSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="FAQs" title="Built for apps that keep changing." description="The platform is oriented around runtime evolution, not static one-time generation." />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {faqs.map((faq, index) => (
            <Reveal delay={index * 0.04} className="rounded-xl border border-white/10 bg-[#0b1324] p-5 transition duration-300 hover:border-white/15 hover:bg-white/[.045]" key={faq.question}>
              <h3 className="text-sm font-semibold text-white">{faq.question}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{faq.answer}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { roles } from "@/data/content";
import { SectionHeading } from "./section-heading";

export function RolesSection() {
  return (
    <section id="roles" className="border-y border-white/10 bg-white/[.015] py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading eyebrow="Atlas for roles" title="Operational users get systems that fit their work." description="Each team can begin with a familiar operating model, then reshape fields, workflows, approvals, and views over time." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {roles.map(([role, copy], index) => (
            <Reveal delay={index * 0.035} className="rounded-xl border border-white/10 bg-[#0b1324] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[.045]" key={role}>
              <div className="text-sm font-semibold text-white">{role}</div>
              <p className="mt-3 text-sm leading-6 text-slate-400">{copy}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

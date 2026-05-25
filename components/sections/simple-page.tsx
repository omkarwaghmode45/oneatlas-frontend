import { Container } from "@/components/layout/container";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

type SimplePageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
};

export function SimplePage({ eyebrow, title, description, items }: SimplePageProps) {
  return (
    <PageShell>
      <section className="runtime-grid min-h-[65vh] border-b border-white/10 py-16 sm:py-20">
        <Container>
          <Reveal>
            <Badge tone="primary">{eyebrow}</Badge>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-normal text-white sm:text-5xl md:text-6xl md:leading-[1.04]">{title}</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-slate-400 sm:text-lg">{description}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal delay={index * 0.035} className="rounded-lg border border-white/10 bg-white/[.04] p-5 text-sm leading-6 text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-white/[.06]" key={item}>{item}</Reveal>
            ))}
          </div>
        </Container>
      </section>
    </PageShell>
  );
}

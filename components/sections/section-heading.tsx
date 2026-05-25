import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Badge tone="primary">{eyebrow}</Badge>
      <h2 className="mt-4 text-3xl font-semibold tracking-normal text-white sm:text-4xl md:leading-tight">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">{description}</p>
    </Reveal>
  );
}

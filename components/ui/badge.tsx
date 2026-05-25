import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "primary" | "success" | "warning" | "neutral";
  className?: string;
};

const tones = {
  primary: "border-atlas-primary/30 bg-atlas-primary/12 text-indigo-100",
  success: "border-atlas-mint/25 bg-atlas-mint/10 text-emerald-100",
  warning: "border-atlas-amber/25 bg-atlas-amber/10 text-amber-100",
  neutral: "border-white/10 bg-white/[.05] text-slate-300"
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium", tones[tone], className)}>{children}</span>;
}

import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("surface-operational rounded-xl transition duration-300 hover:-translate-y-1 hover:border-white/14 hover:shadow-[0_22px_70px_rgba(0,0,0,.34)]", className)}>{children}</div>;
}

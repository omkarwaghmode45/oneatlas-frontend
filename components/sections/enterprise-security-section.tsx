import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

const enterprise = ["Multi-tenant architecture", "Audit logs", "Schema versioning", "Runtime governance", "Deployment isolation"];
const security = ["Role-based access", "Encrypted storage", "Runtime permissions", "Auditability"];

export function EnterpriseSecuritySection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container className="grid gap-5 lg:grid-cols-2">
        {[["Enterprise runtime", enterprise], ["Security controls", security]].map(([title, items], index) => (
          <Reveal delay={index * 0.06} className="surface-operational rounded-xl p-6 sm:p-7" key={title as string}>
            <Badge tone="primary"><ShieldCheck className="mr-1 h-3 w-3" />Governed</Badge>
            <h2 className="mt-4 text-2xl font-semibold text-white">{title as string}</h2>
            <div className="mt-6 grid gap-3">
              {(items as string[]).map((item) => (
                <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/[.03] px-4 py-3 text-sm text-slate-300" key={item}>
                  <span>{item}</span>
                  <span className="h-2 w-2 rounded-full bg-atlas-mint" />
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

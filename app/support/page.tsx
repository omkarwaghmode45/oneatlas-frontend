import { SimplePage } from "@/components/sections/simple-page";

export default function SupportPage() {
  return <SimplePage eyebrow="Support" title="Help for teams building runtime apps." description="Get help with templates, schemas, deployment states, model routing, and production readiness." items={["Implementation guidance", "Template migration help", "Security reviews", "Workspace troubleshooting", "Billing and account support", "Enterprise onboarding"]} />;
}

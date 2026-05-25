import { SimplePage } from "@/components/sections/simple-page";

export default function SecurityPage() {
  return <SimplePage eyebrow="Security" title="Controls for editable systems in production." description="Security in OneAtlas centers on runtime permissions, encrypted operational state, auditable mutations, and least-privilege access." items={["Role-based access", "Encrypted storage", "Runtime permission checks", "Audit-ready mutation trails", "Deployment environment controls", "Future SSO and SCIM support"]} />;
}

import { SimplePage } from "@/components/sections/simple-page";

export default function EnterprisePage() {
  return <SimplePage eyebrow="Enterprise" title="Runtime governance for teams shipping operational software." description="OneAtlas is designed for multi-tenant, audit-friendly, isolated app runtimes that can mature inside enterprise environments." items={["Tenant-aware app boundaries", "Schema version approvals", "Environment isolation", "Audit logs and mutation history", "Runtime policy controls", "Private deployment paths"]} />;
}

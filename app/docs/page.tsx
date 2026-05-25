import { SimplePage } from "@/components/sections/simple-page";

export default function DocsPage() {
  return <SimplePage eyebrow="Docs" title="Build, mutate, and deploy schema-backed apps." description="Documentation for runtime schemas, template composition, conversational edits, deployment environments, and operational governance." items={["Runtime schema model", "Template authoring guide", "Mutation prompt patterns", "Deployment environments", "Permission recipes", "Model orchestration"]} />;
}

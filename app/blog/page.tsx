import { SimplePage } from "@/components/sections/simple-page";

export default function BlogPage() {
  return <SimplePage eyebrow="Blog" title="Notes on AI-native operational infrastructure." description="Product thinking, architecture essays, release updates, and patterns for keeping generated apps editable." items={["Why schemas outlive prompts", "Incremental app mutation patterns", "Operational templates over static pages", "Model routing for runtime edits", "Designing auditability into AI apps", "Release notes"]} />;
}

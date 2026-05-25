import type { FaqItem, PricingTier } from "@/types/product";

export const roles = [
  ["Operations", "Exception queues, approvals, inventory movements, and cross-team execution."],
  ["HR", "Employee lifecycle systems that can evolve as policy and process change."],
  ["Finance", "Revenue, vendor, and approval workflows with audit-ready schema history."],
  ["Support", "SLA-aware workspaces, customer context, escalation paths, and AI triage."],
  ["Internal Tools Teams", "Reusable runtime patterns without throwing generated code away."]
] as const;

export const pricing: PricingTier[] = [
  {
    name: "Studio",
    price: "$29",
    description: "For builders shipping internal operational apps.",
    features: ["5 runtime apps", "Schema history", "Template library", "Community support"]
  },
  {
    name: "Runtime",
    price: "$99",
    description: "For teams managing production workflows.",
    features: ["Unlimited editors", "Deployment environments", "Audit logs", "AI mutation timeline"],
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For multi-tenant, governed, isolated deployments.",
    features: ["SSO and SCIM", "Private networking", "Runtime governance", "Dedicated support"]
  }
];

export const faqs: FaqItem[] = [
  {
    question: "What makes OneAtlas different from a code generator?",
    answer: "Generated apps remain backed by runtime schemas, so edits are incremental mutations instead of one-off rewrites."
  },
  {
    question: "Can generated apps be changed after launch?",
    answer: "Yes. Users can evolve entities, permissions, views, workflows, and deployment settings conversationally."
  },
  {
    question: "Is this built for enterprise teams?",
    answer: "The interface is designed around future multi-tenancy, auditability, schema versioning, and environment isolation."
  }
];

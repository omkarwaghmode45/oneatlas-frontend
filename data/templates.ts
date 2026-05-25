import type { RuntimeTemplate } from "@/types/product";

export const templates: RuntimeTemplate[] = [
  {
    id: "crm-workspace",
    title: "CRM Workspace",
    category: "Sales",
    complexity: "Operational",
    description: "Accounts, contacts, pipeline stages, revenue forecasting, and schema-aware activity feeds.",
    metrics: ["9 entities", "18 workflows", "RBAC ready"],
    schemaNodes: 42,
    accent: "#00D4FF"
  },
  {
    id: "hr-dashboard",
    title: "HR Dashboard",
    category: "People",
    complexity: "Starter",
    description: "Employee records, onboarding tasks, approvals, and policy-aware manager views.",
    metrics: ["7 entities", "11 workflows", "Audit logs"],
    schemaNodes: 31,
    accent: "#FF5996"
  },
  {
    id: "admin-panel",
    title: "Admin Panel",
    category: "Internal Tools",
    complexity: "Advanced",
    description: "Tenant controls, feature flags, user roles, billing signals, and operational monitors.",
    metrics: ["12 entities", "26 workflows", "Multi-tenant"],
    schemaNodes: 58,
    accent: "#635BFF"
  },
  {
    id: "analytics-workspace",
    title: "Analytics Workspace",
    category: "Analytics",
    complexity: "Operational",
    description: "Metric definitions, cohort tables, executive summaries, and live data quality checks.",
    metrics: ["8 entities", "14 workflows", "Live sync"],
    schemaNodes: 37,
    accent: "#00D4B1"
  },
  {
    id: "inventory-system",
    title: "Inventory System",
    category: "Operations",
    complexity: "Advanced",
    description: "SKU lifecycle, vendor controls, stock alerts, procurement lanes, and exception queues.",
    metrics: ["15 entities", "29 workflows", "Evented"],
    schemaNodes: 64,
    accent: "#F8BC42"
  },
  {
    id: "support-workspace",
    title: "Support Workspace",
    category: "Support",
    complexity: "Starter",
    description: "Queues, SLAs, customer records, AI triage, escalation paths, and resolution tracking.",
    metrics: ["6 entities", "13 workflows", "SLA aware"],
    schemaNodes: 29,
    accent: "#FFB17A"
  }
];

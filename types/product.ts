import type { LucideIcon } from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
};

export type TemplateComplexity = "Starter" | "Operational" | "Advanced";

export type RuntimeTemplate = {
  id: string;
  title: string;
  category: string;
  complexity: TemplateComplexity;
  description: string;
  metrics: string[];
  schemaNodes: number;
  accent: string;
};

export type PricingTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BuilderNode = {
  id: string;
  name: string;
  type: "layout" | "data" | "component" | "workflow";
  status: "synced" | "draft" | "mutating";
  children?: BuilderNode[];
};

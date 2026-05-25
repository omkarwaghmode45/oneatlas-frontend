import type { BuilderNode } from "@/types/product";

export const builderTree: BuilderNode[] = [
  {
    id: "workspace",
    name: "CRM Workspace",
    type: "layout",
    status: "synced",
    children: [
      { id: "nav", name: "Workspace navigation", type: "component", status: "synced" },
      { id: "pipeline", name: "Pipeline board", type: "component", status: "mutating" },
      { id: "accounts", name: "Accounts table", type: "data", status: "synced" }
    ]
  },
  {
    id: "schema",
    name: "Runtime schema",
    type: "data",
    status: "draft",
    children: [
      { id: "contacts", name: "Contacts entity", type: "data", status: "draft" },
      { id: "deals", name: "Deals entity", type: "data", status: "synced" },
      { id: "activity", name: "Activity events", type: "workflow", status: "synced" }
    ]
  },
  {
    id: "automations",
    name: "AI workflows",
    type: "workflow",
    status: "synced",
    children: [
      { id: "lead-score", name: "Lead scoring mutation", type: "workflow", status: "synced" },
      { id: "forecast", name: "Forecast refresh", type: "workflow", status: "mutating" }
    ]
  }
];

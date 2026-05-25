"use client";

import { create } from "zustand";
import { builderTree } from "@/data/builder";
import type { BuilderNode } from "@/types/product";

type BuilderState = {
  appName: string;
  environment: "Preview" | "Staging" | "Production";
  selectedNodeId: string;
  schemaVersion: string;
  tree: BuilderNode[];
  prompt: string;
  setAppName: (name: string) => void;
  setSelectedNode: (id: string) => void;
  setPrompt: (prompt: string) => void;
  applyPrompt: (prompt: string) => void;
};

export const useBuilderStore = create<BuilderState>((set) => ({
  appName: "Atlas CRM Runtime",
  environment: "Preview",
  selectedNodeId: "pipeline",
  schemaVersion: "v2.14.3",
  tree: builderTree,
  prompt: "",
  setAppName: (appName) => set({ appName }),
  setSelectedNode: (selectedNodeId) => set({ selectedNodeId }),
  setPrompt: (prompt) => set({ prompt }),
  applyPrompt: (prompt) =>
    set((state) => ({
      prompt: "",
      schemaVersion: prompt ? "v2.14.4-draft" : state.schemaVersion,
      selectedNodeId: prompt.toLowerCase().includes("chart") ? "forecast" : state.selectedNodeId
    }))
}));

"use client";

import { create } from "zustand";
import type { RuntimeTemplate, TemplateComplexity } from "@/types/product";

type TemplateState = {
  category: string;
  complexity: TemplateComplexity | "All";
  selectedTemplate: RuntimeTemplate | null;
  setCategory: (category: string) => void;
  setComplexity: (complexity: TemplateComplexity | "All") => void;
  setSelectedTemplate: (template: RuntimeTemplate | null) => void;
};

export const useTemplateStore = create<TemplateState>((set) => ({
  category: "All",
  complexity: "All",
  selectedTemplate: null,
  setCategory: (category) => set({ category }),
  setComplexity: (complexity) => set({ complexity }),
  setSelectedTemplate: (selectedTemplate) => set({ selectedTemplate })
}));

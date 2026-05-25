"use client";

import { create } from "zustand";

type NavigationState = {
  mobileOpen: boolean;
  activeMenu: string | null;
  setMobileOpen: (open: boolean) => void;
  setActiveMenu: (menu: string | null) => void;
};

export const useNavigationStore = create<NavigationState>((set) => ({
  mobileOpen: false,
  activeMenu: null,
  setMobileOpen: (mobileOpen) => set({ mobileOpen }),
  setActiveMenu: (activeMenu) => set({ activeMenu })
}));

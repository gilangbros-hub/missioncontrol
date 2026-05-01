"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types/database";

// ─── Auth Store ────────────────────────────────────────────────────────────────
interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  clearAuth: () => set({ user: null, isLoading: false }),
}));

// ─── UI Store (persisted) ──────────────────────────────────────────────────────
interface UIState {
  sidebarCollapsed: boolean;
  theme: "light" | "dark" | "system";
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      theme: "system",
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "mc-ui-state",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    }
  )
);

// ─── Filters Store ─────────────────────────────────────────────────────────────
interface FilterState {
  taskStatus: string[];
  taskPriority: string[];
  taskAssignee: string | null;
  searchQuery: string;
  setTaskStatus: (statuses: string[]) => void;
  setTaskPriority: (priorities: string[]) => void;
  setTaskAssignee: (assigneeId: string | null) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  taskStatus: [],
  taskPriority: [],
  taskAssignee: null,
  searchQuery: "",
  setTaskStatus: (taskStatus) => set({ taskStatus }),
  setTaskPriority: (taskPriority) => set({ taskPriority }),
  setTaskAssignee: (taskAssignee) => set({ taskAssignee }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  resetFilters: () =>
    set({ taskStatus: [], taskPriority: [], taskAssignee: null, searchQuery: "" }),
}));

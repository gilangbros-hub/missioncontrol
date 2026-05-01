"use client";

import { useState } from "react";
import { Sidebar } from "./sidebar";
import { TopBar } from "./topbar";
import { useUIStore } from "@/store";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { sidebarCollapsed } = useUIStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      {/* Main content offset for sidebar */}
      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-300 ease-in-out",
          // Desktop margin matches sidebar width
          sidebarCollapsed ? "lg:ml-[60px]" : "lg:ml-[220px]"
        )}
      >
        <TopBar onMobileMenuToggle={() => setMobileMenuOpen(true)} />

        {/* Main scroll region */}
        <main
          id="main-content"
          className="flex-1 overflow-auto"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

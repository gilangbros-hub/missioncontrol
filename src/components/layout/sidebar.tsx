"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store";
import {
  BarChart3,
  CheckSquare,
  ClipboardList,
  GitPullRequest,
  Inbox,
  LayoutDashboard,
  Menu,
  Settings,
  Shield,
  Zap,
  X,
  ChevronLeft,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Tasks",
    href: "/tasks",
    icon: CheckSquare,
  },
  {
    label: "Reviews",
    href: "/reviews",
    icon: GitPullRequest,
  },
  {
    label: "Intake",
    href: "/intake",
    icon: Inbox,
  },
  {
    label: "Blockers",
    href: "/blockers",
    icon: Shield,
  },
  {
    label: "My Work",
    href: "/my-work",
    icon: ClipboardList,
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        id="main-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col bg-[var(--color-bg-sidebar)] transition-all duration-300 ease-in-out",
          // Desktop: collapsible width
          sidebarCollapsed ? "lg:w-[60px]" : "lg:w-[220px]",
          // Mobile: slide in/out
          mobileOpen ? "translate-x-0 w-[220px]" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo / Brand */}
        <div
          className={cn(
            "flex h-[56px] items-center border-b border-white/8 flex-shrink-0",
            sidebarCollapsed ? "justify-center px-0" : "px-4 gap-2.5"
          )}
        >
          <div className="flex-shrink-0 h-8 w-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
            <Zap className="h-4.5 w-4.5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <span className="text-sm font-700 text-white tracking-tight truncate">
              Mission Control
            </span>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onMobileClose}
                title={sidebarCollapsed ? item.label : undefined}
                className={cn(
                  "group flex items-center rounded-lg text-sm font-500 transition-all duration-150",
                  sidebarCollapsed
                    ? "justify-center p-2.5"
                    : "gap-3 px-3 py-2",
                  isActive
                    ? "bg-[var(--color-sidebar-active)] text-white"
                    : "text-[var(--color-text-sidebar)] hover:bg-[var(--color-sidebar-hover)] hover:text-white"
                )}
              >
                <Icon
                  className={cn(
                    "flex-shrink-0 transition-transform duration-150",
                    sidebarCollapsed ? "h-5 w-5" : "h-4 w-4",
                    isActive ? "text-white" : "text-[var(--color-text-sidebar)] group-hover:text-white"
                  )}
                />
                {!sidebarCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle (desktop only) */}
        <div className="hidden lg:flex border-t border-white/8 p-2">
          <button
            id="sidebar-collapse-btn"
            onClick={toggleSidebar}
            className="flex w-full items-center justify-center rounded-lg p-2 text-[var(--color-text-sidebar)] hover:bg-[var(--color-sidebar-hover)] hover:text-white transition-colors"
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft
              className={cn(
                "h-4 w-4 transition-transform duration-300",
                sidebarCollapsed && "rotate-180"
              )}
            />
          </button>
        </div>

        {/* Mobile close */}
        <div className="lg:hidden border-t border-white/8 p-2">
          <button
            onClick={onMobileClose}
            className="flex w-full items-center gap-2 rounded-lg p-2 text-sm text-[var(--color-text-sidebar)] hover:bg-[var(--color-sidebar-hover)] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>
      </aside>
    </>
  );
}

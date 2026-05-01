"use client";

import { Bell, Menu, Moon, Plus, Search, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { UserAvatar } from "@/components/ui/user-avatar";
import { useAuthStore, useUIStore } from "@/store";
import { cn } from "@/lib/utils";

interface TopBarProps {
  onMobileMenuToggle: () => void;
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-8 w-8" />;
  }

  const cycleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  return (
    <button
      id="theme-toggle-btn"
      onClick={cycleTheme}
      title={`Theme: ${theme}. Click to cycle.`}
      className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] transition-colors"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

export function TopBar({ onMobileMenuToggle }: TopBarProps) {
  const { user } = useAuthStore();
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header
      id="main-topbar"
      className="sticky top-0 z-20 flex h-[56px] items-center gap-3 border-b border-[var(--color-border)] bg-[var(--color-bg-overlay)]/90 backdrop-blur-md px-4"
    >
      {/* Mobile hamburger */}
      <button
        id="mobile-menu-btn"
        onClick={onMobileMenuToggle}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] transition-colors lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {/* Global Search */}
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
        <input
          id="global-search-input"
          type="search"
          placeholder="Search tasks, reviews, requests…"
          className="w-full h-8 pl-9 pr-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-subtle)] text-xs text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 rounded border border-[var(--color-border)] bg-[var(--color-bg-muted)] px-1.5 py-0.5 text-[10px] text-[var(--color-text-muted)]">
          <span>⌘</span>K
        </kbd>
      </div>

      {/* Right Actions */}
      <div className="ml-auto flex items-center gap-1.5">
        {/* Quick Add */}
        <button
          id="quick-add-btn"
          className="flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[var(--color-primary)] text-white text-xs font-500 hover:bg-[var(--color-primary-hover)] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">New</span>
        </button>

        <ThemeToggle />

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="notification-bell-btn"
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)] transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {/* Unread indicator */}
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--color-danger)] ring-2 ring-[var(--color-bg-overlay)]" />
          </button>

          {/* Notification dropdown placeholder */}
          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setNotifOpen(false)}
              />
              <div className="absolute right-0 top-full mt-2 z-50 w-80 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-overlay)] shadow-[var(--shadow-lg)] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
                  <span className="text-sm font-600 text-[var(--color-text-primary)]">
                    Notifications
                  </span>
                  <button className="text-xs text-[var(--color-primary)] hover:underline">
                    Mark all read
                  </button>
                </div>
                <div className="py-2">
                  {[
                    { title: "Review pending on CRM Integration", time: "5m ago" },
                    { title: "Blocker escalated: Vendor approval", time: "1h ago" },
                    { title: "Task overdue: Security audit prep", time: "3h ago" },
                  ].map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 px-4 py-3 hover:bg-[var(--color-bg-subtle)] cursor-pointer transition-colors"
                    >
                      <div className="mt-1 h-2 w-2 rounded-full bg-[var(--color-primary)] flex-shrink-0" />
                      <div>
                        <p className="text-xs font-500 text-[var(--color-text-primary)] leading-relaxed">
                          {n.title}
                        </p>
                        <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
                          {n.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[var(--color-border)] px-4 py-2.5">
                  <button className="w-full text-center text-xs text-[var(--color-primary)] hover:underline">
                    View all notifications
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Avatar Menu */}
        <div className="flex items-center gap-2 pl-1.5 border-l border-[var(--color-border)] ml-0.5">
          <UserAvatar
            name={user?.full_name ?? "Lead BE"}
            avatarUrl={user?.avatar_url}
            size="sm"
          />
          <div className="hidden md:block">
            <p className="text-xs font-600 text-[var(--color-text-primary)] leading-tight">
              {user?.full_name ?? "Lead BE"}
            </p>
            <p className="text-[10px] text-[var(--color-text-muted)] leading-tight">
              {user?.role === "lead_be" ? "Manager" : user?.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

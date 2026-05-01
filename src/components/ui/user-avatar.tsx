"use client";

import { cn } from "@/lib/utils";

interface UserAvatarProps {
  name?: string | null;
  avatarUrl?: string | null;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-xs",
  md: "h-8 w-8 text-sm",
  lg: "h-10 w-10 text-base",
};

function getInitials(name: string | null | undefined): string {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getAvatarColor(name: string | null | undefined): string {
  const colors = [
    "bg-[hsl(177,60%,40%)]",
    "bg-[hsl(210,70%,48%)]",
    "bg-[hsl(265,60%,52%)]",
    "bg-[hsl(38,85%,48%)]",
    "bg-[hsl(0,65%,52%)]",
    "bg-[hsl(142,55%,40%)]",
    "bg-[hsl(320,60%,48%)]",
  ];
  if (!name) return colors[0];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export function UserAvatar({ name, avatarUrl, size = "md", className }: UserAvatarProps) {
  return (
    <div
      className={cn(
        "relative flex-shrink-0 rounded-full overflow-hidden flex items-center justify-center font-600 text-white select-none",
        sizeClasses[size],
        !avatarUrl && getAvatarColor(name),
        className
      )}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={name ?? "User"}
          className="h-full w-full object-cover"
        />
      ) : (
        getInitials(name)
      )}
    </div>
  );
}

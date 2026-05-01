"use client";

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

const chartData = [
  { week: "Apr W1", done: 3, inProgress: 4, blocked: 1 },
  { week: "Apr W2", done: 5, inProgress: 3, blocked: 2 },
  { week: "Apr W3", done: 2, inProgress: 6, blocked: 1 },
  { week: "Apr W4", done: 4, inProgress: 4, blocked: 2 },
  { week: "May W1", done: 2, inProgress: 5, blocked: 2 },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-overlay)] p-3 shadow-[var(--shadow-md)] text-xs space-y-1">
      <p className="font-600 text-[var(--color-text-primary)]">{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-[var(--color-text-secondary)] capitalize">{p.name}:</span>
          <span className="font-500 text-[var(--color-text-primary)]">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export function TaskVolumeChart() {
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} barCategoryGap="35%">
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--color-border)"
            vertical={false}
          />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 11, fill: "var(--color-text-muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--color-text-muted)" }}
            axisLine={false}
            tickLine={false}
            width={24}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="done" fill="hsl(177,65%,42%)" radius={[3, 3, 0, 0]} name="Done" />
          <Bar dataKey="inProgress" fill="hsl(210,75%,55%)" radius={[3, 3, 0, 0]} name="In Progress" />
          <Bar dataKey="blocked" fill="hsl(0,68%,55%)" radius={[3, 3, 0, 0]} name="Blocked" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCompactNaira, formatNaira } from "@/src/utils/money";

export type RevenuePoint = { month: string; revenue: number };

export default function RevenueChart({ data, loading }: { data: RevenuePoint[]; loading: boolean }) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-slate-950 dark:text-white">Collections</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Payments received, last 6 months</p>
        </div>
      </div>
      <div className="mt-6 h-72">
        {loading ? (
          <div className="skeleton h-full w-full" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-slate-200 dark:text-slate-800" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={56}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                tickFormatter={(v) => formatCompactNaira(Number(v))}
              />
              <Tooltip
                cursor={{ stroke: "#10b981", strokeDasharray: 4 }}
                contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                formatter={(v) => [formatNaira(Number(v)), "Collected"]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#rev)"
                animationDuration={1400}
                activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

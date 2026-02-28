"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Area, AreaChart, ResponsiveContainer, XAxis } from "recharts"

interface StatCardProps {
  title: string
  description: string
  value: string
  change: string
  trend: "up" | "down"
  data: { month: string; value: number }[]
}

export function StatCard({
  title,
  description,
  value,
  change,
  trend,
  data,
}: StatCardProps) {
  return (
    <Card className="gap-0 py-0 overflow-hidden">
      <CardContent className="p-4 pb-0">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold">{title}</h3>
          <span
            className={cn(
              "text-xs font-medium",
              trend === "up" ? "text-emerald-600" : "text-red-500"
            )}
          >
            {trend === "up" ? "↑" : "↓"} {change.replace(/[+-]/, "")}
          </span>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        <p className="text-2xl font-bold mt-2">{value}</p>
      </CardContent>
      <div className="h-[60px] mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
              interval={0}
              dy={-2}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#f97316"
              strokeWidth={1.5}
              fill={`url(#gradient-${title})`}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

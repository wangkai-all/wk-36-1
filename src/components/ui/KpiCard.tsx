import type { ReactNode } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type TrendType = "up" | "down" | "neutral";
type AccentColor = "blue" | "emerald" | "amber" | "red" | "indigo" | "purple";

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  prefix?: string;
  trend?: TrendType;
  trendValue?: string | number;
  trendLabel?: string;
  icon?: ReactNode;
  data?: { name: string; value: number }[];
  accent?: AccentColor;
  className?: string;
}

const accentConfig: Record<
  AccentColor,
  {
    gradientId: string;
    gradientStart: string;
    gradientEnd: string;
    stroke: string;
    bar: string;
    iconBg: string;
    iconColor: string;
    trendBg: string;
    trendText: string;
  }
> = {
  blue: {
    gradientId: "blueGradient",
    gradientStart: "#3b82f6",
    gradientEnd: "#3b82f6",
    stroke: "#3b82f6",
    bar: "bg-gradient-to-r from-blue-500 to-blue-600",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    trendBg: "bg-blue-50",
    trendText: "text-blue-700",
  },
  emerald: {
    gradientId: "emeraldGradient",
    gradientStart: "#10b981",
    gradientEnd: "#10b981",
    stroke: "#10b981",
    bar: "bg-gradient-to-r from-emerald-500 to-emerald-600",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    trendBg: "bg-emerald-50",
    trendText: "text-emerald-700",
  },
  amber: {
    gradientId: "amberGradient",
    gradientStart: "#f59e0b",
    gradientEnd: "#f59e0b",
    stroke: "#f59e0b",
    bar: "bg-gradient-to-r from-amber-500 to-amber-600",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    trendBg: "bg-amber-50",
    trendText: "text-amber-700",
  },
  red: {
    gradientId: "redGradient",
    gradientStart: "#ef4444",
    gradientEnd: "#ef4444",
    stroke: "#ef4444",
    bar: "bg-gradient-to-r from-red-500 to-red-600",
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
    trendBg: "bg-red-50",
    trendText: "text-red-700",
  },
  indigo: {
    gradientId: "indigoGradient",
    gradientStart: "#6366f1",
    gradientEnd: "#6366f1",
    stroke: "#6366f1",
    bar: "bg-gradient-to-r from-indigo-500 to-indigo-600",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    trendBg: "bg-indigo-50",
    trendText: "text-indigo-700",
  },
  purple: {
    gradientId: "purpleGradient",
    gradientStart: "#a855f7",
    gradientEnd: "#a855f7",
    stroke: "#a855f7",
    bar: "bg-gradient-to-r from-purple-500 to-purple-600",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
    trendBg: "bg-purple-50",
    trendText: "text-purple-700",
  },
};

const defaultData = [
  { name: "Mon", value: 30 },
  { name: "Tue", value: 45 },
  { name: "Wed", value: 38 },
  { name: "Thu", value: 52 },
  { name: "Fri", value: 48 },
  { name: "Sat", value: 60 },
  { name: "Sun", value: 55 },
];

const TrendIcon = ({ trend }: { trend: TrendType }) => {
  if (trend === "up") return <TrendingUp className="h-3.5 w-3.5 shrink-0" />;
  if (trend === "down") return <TrendingDown className="h-3.5 w-3.5 shrink-0" />;
  return <Minus className="h-3.5 w-3.5 shrink-0" />;
};

export default function KpiCard({
  title,
  value,
  unit,
  prefix,
  trend,
  trendValue,
  trendLabel = "较上期",
  icon,
  data = defaultData,
  accent = "blue",
  className,
}: KpiCardProps) {
  const config = accentConfig[accent];

  const trendBgClass =
    trend === "up"
      ? "bg-emerald-50 text-emerald-700"
      : trend === "down"
      ? "bg-red-50 text-red-700"
      : "bg-slate-50 text-slate-600";

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-100 transition-all duration-300 hover:shadow-md hover:border-slate-200",
        className
      )}
    >
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <div className="flex items-baseline gap-1">
              {prefix && (
                <span className="text-lg font-semibold text-slate-500">{prefix}</span>
              )}
              <span className="text-3xl font-bold tracking-tight text-slate-900">
                {value}
              </span>
              {unit && (
                <span className="text-sm font-medium text-slate-500">{unit}</span>
              )}
            </div>
          </div>
          {icon && (
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                config.iconBg,
                config.iconColor
              )}
            >
              {icon}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          {(trend || trendValue !== undefined) && (
            <div
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold",
                trendBgClass
              )}
            >
              {trend && <TrendIcon trend={trend} />}
              {trendValue !== undefined && <span>{trendValue}%</span>}
              <span className="font-normal opacity-80">{trendLabel}</span>
            </div>
          )}

          <div className="h-12 w-28 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={config.gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={config.gradientStart} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={config.gradientEnd} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={config.stroke}
                  strokeWidth={2}
                  fill={`url(#${config.gradientId})`}
                  dot={false}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={cn("h-1.5 w-full", config.bar)} />
    </div>
  );
}

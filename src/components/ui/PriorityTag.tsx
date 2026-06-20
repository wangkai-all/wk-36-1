import { ArrowUp, ArrowUpRight, Minus, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type PriorityLevel = "critical" | "high" | "medium" | "low";

interface PriorityTagProps {
  level: PriorityLevel;
  showIcon?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const priorityConfig: Record<
  PriorityLevel,
  {
    label: string;
    bg: string;
    text: string;
    border: string;
    dot: string;
    icon: typeof ArrowUp;
    iconColor: string;
  }
> = {
  critical: {
    label: "紧急",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    dot: "bg-red-600",
    icon: ArrowUpRight,
    iconColor: "text-red-600",
  },
  high: {
    label: "高",
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
    dot: "bg-orange-500",
    icon: ArrowUp,
    iconColor: "text-orange-500",
  },
  medium: {
    label: "中",
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-500",
    icon: Minus,
    iconColor: "text-blue-500",
  },
  low: {
    label: "低",
    bg: "bg-slate-50",
    text: "text-slate-600",
    border: "border-slate-200",
    dot: "bg-slate-400",
    icon: ArrowDown,
    iconColor: "text-slate-400",
  },
};

export default function PriorityTag({
  level,
  showIcon = true,
  size = "md",
  className,
}: PriorityTagProps) {
  const config = priorityConfig[level];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5",
  };

  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold rounded-md border uppercase tracking-wide",
        config.bg,
        config.text,
        config.border,
        sizeClasses[size],
        className
      )}
    >
      <span className={cn("h-2 w-2 shrink-0 rounded-full", config.dot)} />
      {showIcon && <Icon className={cn(iconSize, "shrink-0", config.iconColor)} />}
      <span>{config.label}</span>
    </span>
  );
}

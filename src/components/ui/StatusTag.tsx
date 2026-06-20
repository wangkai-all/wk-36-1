import { CheckCircle2, PauseCircle, Wrench, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type DeviceStatus = "running" | "standby" | "maintenance" | "stopped";

interface StatusTagProps {
  status: DeviceStatus;
  showIcon?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const statusConfig: Record<
  DeviceStatus,
  {
    label: string;
    dot: string;
    bg: string;
    text: string;
    border: string;
    icon: typeof CheckCircle2;
    iconColor: string;
  }
> = {
  running: {
    label: "运行中",
    dot: "bg-emerald-500",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    icon: CheckCircle2,
    iconColor: "text-emerald-500",
  },
  standby: {
    label: "待机",
    dot: "bg-amber-500",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    icon: PauseCircle,
    iconColor: "text-amber-500",
  },
  maintenance: {
    label: "维修中",
    dot: "bg-red-500",
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
    icon: Wrench,
    iconColor: "text-red-500",
  },
  stopped: {
    label: "已停用",
    dot: "bg-slate-400",
    bg: "bg-slate-50",
    text: "text-slate-600",
    border: "border-slate-200",
    icon: XCircle,
    iconColor: "text-slate-400",
  },
};

export default function StatusTag({
  status,
  showIcon = true,
  size = "md",
  className,
}: StatusTagProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5",
  };

  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-md border",
        config.bg,
        config.text,
        config.border,
        sizeClasses[size],
        className
      )}
    >
      <span className={cn("relative flex h-2 w-2 shrink-0")}>
        {status === "running" && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full rounded-full animate-ping opacity-75",
              config.dot
            )}
          />
        )}
        <span className={cn("relative inline-flex rounded-full h-2 w-2", config.dot)} />
      </span>
      {showIcon && <Icon className={cn(iconSize, "shrink-0", config.iconColor)} />}
      <span>{config.label}</span>
    </span>
  );
}

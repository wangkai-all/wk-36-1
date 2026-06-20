import type { ComponentType, ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  to: string;
  icon?: ComponentType<LucideProps>;
}

interface PageContainerProps {
  title: string;
  description?: string;
  extra?: ReactNode;
  children: ReactNode;
  className?: string;
}

const pathToLabel: Record<string, string> = {
  dashboard: "看板",
  equipment: "设备台账",
  inventory: "库存管理",
  "pm-plan": "PM计划",
  "work-order": "工单管理",
  "spare-parts": "备件流转",
  procurement: "采购联动",
  efficiency: "效能看板",
  inspection: "巡检入口",
};

export default function PageContainer({
  title,
  description,
  extra,
  children,
  className,
}: PageContainerProps) {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "首页", icon: Home, to: "/" },
    ...pathSegments.map((segment, index): BreadcrumbItem => ({
      label: pathToLabel[segment] || segment,
      to: "/" + pathSegments.slice(0, index + 1).join("/"),
    })),
  ];

  return (
    <div className={cn("flex flex-col gap-6 p-6", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-3">
          <nav className="flex items-center text-sm">
            <ol className="flex items-center gap-1 text-slate-500">
              {breadcrumbs.map((crumb, index) => {
                const Icon = crumb.icon;
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.to + index} className="flex items-center">
                    {index > 0 && (
                      <ChevronRight className="mx-0.5 h-3.5 w-3.5 text-slate-400" />
                    )}
                    <Link
                      to={crumb.to}
                      className={cn(
                        "flex items-center gap-1 rounded px-1.5 py-0.5 transition-colors",
                        isLast
                          ? "font-medium text-slate-800"
                          : "hover:bg-slate-100 hover:text-slate-700"
                      )}
                    >
                      {Icon && <Icon className="h-3.5 w-3.5" />}
                      <span>{crumb.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            {description && (
              <p className="mt-1.5 text-sm text-slate-500">{description}</p>
            )}
          </div>
        </div>

        {extra && <div className="shrink-0">{extra}</div>}
      </div>

      <div className="flex-1">{children}</div>
    </div>
  );
}

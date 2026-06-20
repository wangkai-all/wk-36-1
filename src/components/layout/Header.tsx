import type { ComponentType } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronRight,
  Search,
  Bell,
  Home,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideProps } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  to: string;
  icon?: ComponentType<LucideProps>;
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

export default function Header() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "首页", icon: Home, to: "/" },
    ...pathSegments.map((segment, index): BreadcrumbItem => ({
      label: pathToLabel[segment] || segment,
      to: "/" + pathSegments.slice(0, index + 1).join("/"),
    })),
  ];

  const notifications = [
    { id: 1, title: "新工单分配", desc: "WO-2026-0618 已分配给您", time: "5分钟前", unread: true },
    { id: 2, title: "库存预警", desc: "轴承 SKF-6205 库存不足", time: "2小时前", unread: true },
    { id: 3, title: "PM计划提醒", desc: "3号机组月度保养即将到期", time: "昨天", unread: false },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-md">
      <nav className="flex items-center text-sm">
        <ol className="flex items-center gap-1 text-slate-600">
          {breadcrumbs.map((crumb, index) => {
            const Icon = crumb.icon;
            const isLast = index === breadcrumbs.length - 1;
            return (
              <li key={crumb.to + index} className="flex items-center">
                {index > 0 && (
                  <ChevronRight className="mx-1 h-4 w-4 text-slate-400" />
                )}
                <Link
                  to={crumb.to}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors",
                    isLast
                      ? "font-semibold text-slate-900"
                      : "hover:bg-slate-100 hover:text-slate-900"
                  )}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  <span>{crumb.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="搜索设备、工单、备件..."
            className="w-72 rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="relative">
          <button className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-xs font-semibold text-white shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 transition-colors hover:bg-slate-100">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="text-sm font-semibold text-slate-800">王管理员</span>
            <span className="text-xs text-slate-500">设备管理部</span>
          </div>
        </div>
      </div>
    </header>
  );
}

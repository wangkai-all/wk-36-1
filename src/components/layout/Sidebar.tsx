import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Boxes,
  Package,
  CalendarCheck,
  ClipboardList,
  ArrowLeftRight,
  ShoppingCart,
  BarChart3,
  SearchCheck,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { path: "/dashboard", label: "看板", icon: LayoutDashboard },
  { path: "/equipment", label: "设备台账", icon: Boxes },
  { path: "/inventory", label: "库存管理", icon: Package },
  { path: "/pm-plan", label: "PM计划", icon: CalendarCheck },
  { path: "/work-order", label: "工单管理", icon: ClipboardList },
  { path: "/spare-parts", label: "备件流转", icon: ArrowLeftRight },
  { path: "/procurement", label: "采购联动", icon: ShoppingCart },
  { path: "/efficiency", label: "效能看板", icon: BarChart3 },
  { path: "/inspection", label: "巡检入口", icon: SearchCheck },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-col bg-slate-900 text-slate-200">
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600">
          <Settings className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="text-sm font-semibold text-white">EAM系统</div>
          <div className="text-xs text-slate-400">设备资产管理</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-blue-600/90 text-white shadow-lg shadow-blue-900/20"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={cn(
                          "h-5 w-5 shrink-0 transition-colors",
                          isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                        )}
                      />
                      <span>{item.label}</span>
                      {isActive && (
                        <div className="ml-auto h-2 w-2 rounded-full bg-white" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-lg bg-slate-800/50 p-3">
          <div className="mb-1 text-xs font-medium text-slate-300">系统版本</div>
          <div className="text-xs text-slate-500">v1.0.0 · 稳定版</div>
        </div>
      </div>
    </aside>
  );
}

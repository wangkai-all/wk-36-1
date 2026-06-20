import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import {
  LayoutDashboard, Cpu, Package, CalendarCheck, ClipboardList,
  ArrowLeftRight, ShoppingCart, BarChart3, SearchCheck, Boxes,
  Workflow,
} from "lucide-react";
import { cn } from "@/lib/utils";
import DashboardPage from "@/pages/DashboardPage";
import EquipmentListPage from "@/pages/EquipmentListPage";
import EquipmentDetailPage from "@/pages/EquipmentDetailPage";
import InventoryPage from "@/pages/InventoryPage";
import PMPlanPage from "@/pages/PMPlanPage";
import PMDetailPage from "@/pages/PMDetailPage";
import PMAutoFlowPage from "@/pages/PMAutoFlowPage";
import WorkOrderBoardPage from "@/pages/WorkOrderBoardPage";
import WorkOrderDetailPage from "@/pages/WorkOrderDetailPage";
import SpareFlowPage from "@/pages/SpareFlowPage";
import PurchasePage from "@/pages/PurchasePage";
import OEEBoardPage from "@/pages/OEEBoardPage";
import MobileInspectionPage from "@/pages/MobileInspectionPage";

const navItems = [
  { path: "/dashboard", label: "运营看板", icon: LayoutDashboard },
  { path: "/equipment", label: "设备台账", icon: Boxes },
  { path: "/inventory", label: "库存管理", icon: Package },
  { path: "/pm-plan", label: "PM计划", icon: CalendarCheck },
  { path: "/work-order", label: "工单管理", icon: ClipboardList },
  { path: "/spare-parts", label: "备件流转", icon: ArrowLeftRight },
  { path: "/procurement", label: "采购联动", icon: ShoppingCart },
  { path: "/efficiency", label: "效能看板", icon: BarChart3 },
  { path: "/inspection", label: "巡检入口", icon: SearchCheck },
  { path: "/pm-auto-flow", label: "PM联动", icon: Workflow },
];

function NavBar() {
  const location = useLocation();

  const isPathActive = (path: string) => {
    if (path === "/dashboard") return location.pathname === "/" || location.pathname === "/dashboard";
    if (path === "/equipment") return location.pathname.startsWith("/equipment");
    if (path === "/pm-plan") return location.pathname.startsWith("/pm-plan");
    if (path === "/work-order") return location.pathname.startsWith("/work-order");
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  return (
    <nav className="bg-slate-950/95 backdrop-blur border-b border-slate-800 sticky top-0 z-50 shadow-xl">
      <div className="max-w-[1800px] mx-auto px-6">
        <div className="flex items-center h-14 gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 via-sky-500 to-violet-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30">
              <Cpu className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white leading-none tracking-wide">EAMS</div>
              <div className="text-[10px] text-slate-500 leading-none mt-0.5">设备资产管理平台</div>
            </div>
          </div>
          <div className="h-6 w-px bg-slate-800" />
          <div className="flex items-center gap-0.5 flex-wrap">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = isPathActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/15 to-violet-500/15 text-cyan-300 ring-1 ring-cyan-500/30 shadow-inner"
                      : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 hover:ring-1 hover:ring-slate-700",
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive ? "text-cyan-400" : "")} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/equipment" element={<EquipmentListPage />} />
        <Route path="/equipment/:id" element={<EquipmentDetailPage />} />
        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/pm-plan" element={<PMPlanPage />} />
        <Route path="/pm-plan/:id" element={<PMDetailPage />} />
        <Route path="/pm-auto-flow" element={<PMAutoFlowPage />} />
        <Route path="/work-order" element={<WorkOrderBoardPage />} />
        <Route path="/work-order/:id" element={<WorkOrderDetailPage />} />
        <Route path="/spare-parts" element={<SpareFlowPage />} />
        <Route path="/procurement" element={<PurchasePage />} />
        <Route path="/efficiency" element={<OEEBoardPage />} />
        <Route path="/inspection" element={<MobileInspectionPage />} />
      </Routes>
    </Router>
  );
}

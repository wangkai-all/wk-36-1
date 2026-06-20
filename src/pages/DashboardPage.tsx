import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Gauge, Clock, Wrench, Activity, TrendingUp, TrendingDown,
  AlertTriangle, Package, Calendar, ArrowRight, Cpu,
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, ComposedChart, Area,
  Legend,
} from 'recharts';
import { cn } from '@/lib/utils';
import {
  kpiData, equipments, oeeTrendData, faultTop5, todoItems,
  statusMap, getEquipmentsByWorkshop, type Equipment, type TodoItem,
  type EquipmentStatus,
} from '@/mocks/equipment';

const todoTypeMap: Record<TodoItem['type'], { icon: typeof AlertTriangle; label: string; color: string; bg: string }> = {
  dispatch: { icon: Wrench, label: '待派工', color: 'text-red-600', bg: 'bg-red-50 border-red-200' },
  inventory: { icon: Package, label: '库存预警', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
  pm: { icon: Calendar, label: 'PM到期', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
};

const priorityMap: Record<TodoItem['priority'], { label: string; color: string; bg: string }> = {
  high: { label: '高', color: 'text-red-700', bg: 'bg-red-100' },
  medium: { label: '中', color: 'text-amber-700', bg: 'bg-amber-100' },
  low: { label: '低', color: 'text-slate-600', bg: 'bg-slate-100' },
};

interface KPICardProps {
  title: string;
  value: string;
  unit: string;
  icon: typeof Gauge;
  trend: number;
  trendUnit: string;
  iconBg: string;
  iconColor: string;
  reverseTrend?: boolean;
}

function KPICard({ title, value, unit, icon: Icon, trend, trendUnit, iconBg, iconColor, reverseTrend }: KPICardProps) {
  const isPositive = reverseTrend ? trend < 0 : trend > 0;
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
            <span className="text-sm font-medium text-slate-400">{unit}</span>
          </div>
        </div>
        <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', iconBg)}>
          <Icon className={cn('w-6 h-6', iconColor)} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-emerald-500" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-500" />
        )}
        <span className={cn('text-sm font-semibold', isPositive ? 'text-emerald-600' : 'text-red-600')}>
          {trend > 0 ? '+' : ''}{trend}{trendUnit}
        </span>
        <span className="text-sm text-slate-400">较上周</span>
      </div>
    </div>
  );
}

function EquipmentMatrixCell({ equipment, onClick }: { equipment: Equipment; onClick: () => void }) {
  const s = statusMap[equipment.status];
  return (
    <button
      onClick={onClick}
      className={cn(
        'group relative w-full aspect-square rounded-lg border-2 flex flex-col items-center justify-center gap-0.5 transition-all hover:scale-105 hover:shadow-lg cursor-pointer',
        s.bgColor,
        'border-' + s.dotColor.replace('bg-', '').replace('-500', '-200'),
        equipment.status === 'running' && 'border-emerald-200 hover:border-emerald-400',
        equipment.status === 'idle' && 'border-amber-200 hover:border-amber-400',
        equipment.status === 'maintenance' && 'border-blue-200 hover:border-blue-400',
        equipment.status === 'fault' && 'border-red-200 hover:border-red-400 animate-pulse',
        equipment.status === 'offline' && 'border-slate-200 hover:border-slate-400 opacity-70',
      )}
      title={`${equipment.code} - ${equipment.name}\n${s.label}`}
    >
      <span className={cn('w-2 h-2 rounded-full absolute top-1.5 right-1.5', s.dotColor)} />
      <Cpu className="w-4 h-4 text-slate-600" />
      <span className="text-[10px] font-bold text-slate-700 leading-none">{equipment.code}</span>
    </button>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const equipmentsByWorkshop = useMemo(() => getEquipmentsByWorkshop(), []);

  const statusCounts = useMemo(() => {
    const counts = { running: 0, idle: 0, maintenance: 0, fault: 0, offline: 0 };
    equipments.forEach(e => counts[e.status]++);
    return counts;
  }, []);

  const paretoData = useMemo(() => faultTop5, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">运营看板</h1>
            <p className="mt-1 text-sm text-slate-500">设备综合效率与维护管理概览</p>
          </div>
          <div className="text-sm text-slate-500">
            更新时间：{new Date().toLocaleString('zh-CN')}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          <KPICard
            title="设备综合效率 OEE"
            value={kpiData.oee.toFixed(1)}
            unit="%"
            icon={Gauge}
            trend={kpiData.oeeTrend}
            trendUnit="%"
            iconBg="bg-indigo-50"
            iconColor="text-indigo-600"
          />
          <KPICard
            title="平均无故障时间 MTBF"
            value={kpiData.mtbf.toString()}
            unit="小时"
            icon={Activity}
            trend={kpiData.mtbfTrend}
            trendUnit="h"
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />
          <KPICard
            title="平均修复时间 MTTR"
            value={kpiData.mttr.toFixed(1)}
            unit="小时"
            icon={Wrench}
            trend={kpiData.mttrTrend}
            trendUnit="h"
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            reverseTrend
          />
          <KPICard
            title="设备可用率"
            value={kpiData.availability.toFixed(1)}
            unit="%"
            icon={Clock}
            trend={kpiData.availabilityTrend}
            trendUnit="%"
            iconBg="bg-sky-50"
            iconColor="text-sky-600"
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-semibold text-slate-900">设备状态矩阵</h2>
                <p className="mt-0.5 text-xs text-slate-500">共 {equipments.length} 台设备，按车间分布</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {(Object.keys(statusMap) as EquipmentStatus[]).map((key: EquipmentStatus) => (
                  <div key={String(key)} className="flex items-center gap-1.5">
                    <span className={cn('w-2.5 h-2.5 rounded-full', statusMap[key].dotColor)} />
                    <span className="text-xs text-slate-600">
                      {statusMap[key].label} {statusCounts[key]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5 max-h-[420px] overflow-y-auto pr-2">
              {Object.entries(equipmentsByWorkshop).map(([workshop, items]) => (
                <div key={workshop}>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-sm font-semibold text-slate-700">{workshop}</span>
                    <div className="flex-1 h-px bg-slate-100" />
                    <span className="text-xs text-slate-400">{(items as Equipment[]).length} 台</span>
                  </div>
                  <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-8 lg:grid-cols-10 gap-2">
                    {(items as Equipment[]).map(eq => (
                      <EquipmentMatrixCell
                        key={eq.id}
                        equipment={eq}
                        onClick={() => navigate(`/equipment/${eq.id}`)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">待办中心</h2>
                <p className="mt-0.5 text-xs text-slate-500">共 {todoItems.length} 条待处理事项</p>
              </div>
              <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-0.5">
                全部 <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <div className="absolute left-[11px] top-2 bottom-2 w-px bg-slate-200" />
              <div className="space-y-4 pr-2 overflow-y-auto max-h-[420px]">
                {todoItems.map((item, idx) => {
                  const typeCfg = todoTypeMap[item.type];
                  const priCfg = priorityMap[item.priority];
                  const TypeIcon = typeCfg.icon;
                  return (
                    <div key={item.id} className="relative pl-8">
                      <div className={cn(
                        'absolute left-0 top-0 w-[22px] h-[22px] rounded-full border-2 border-white flex items-center justify-center shadow-sm',
                        typeCfg.bg,
                      )}>
                        <TypeIcon className={cn('w-3 h-3', typeCfg.color)} />
                      </div>
                      {idx < todoItems.length - 1 && (
                        <div className="absolute left-[11px] top-[26px] w-px h-[calc(100%+2px)] bg-slate-200" />
                      )}
                      <div className={cn(
                        'rounded-lg border p-3 transition-all hover:shadow-md',
                        typeCfg.bg,
                      )}>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={cn('text-xs px-1.5 py-0.5 rounded font-medium', priCfg.bg, priCfg.color)}>
                                {priCfg.label}
                              </span>
                              <span className={cn('text-xs font-medium', typeCfg.color)}>
                                {typeCfg.label}
                              </span>
                            </div>
                            <h4 className="mt-1.5 text-sm font-semibold text-slate-900 truncate">{item.title}</h4>
                            <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">{item.description}</p>
                            <p className="mt-1.5 text-[11px] text-slate-400">{item.time}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          <div className="xl:col-span-3 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">7 日 OEE 趋势</h2>
                <p className="mt-0.5 text-xs text-slate-500">近 7 天设备综合效率变化</p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  <span className="text-slate-600">实际 OEE</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="text-slate-600">目标值</span>
                </div>
              </div>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={oeeTrendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="oeeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[70, 100]}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={v => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: 'none',
                      borderRadius: 8,
                      color: '#f1f5f9',
                      fontSize: 12,
                      padding: '8px 12px',
                    }}
                    labelStyle={{ color: '#cbd5e1', marginBottom: 4 }}
                    formatter={(value: number, name: string) => [
                      `${value}%`,
                      name === 'oee' ? '实际 OEE' : '目标',
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="oee"
                    stroke="transparent"
                    fill="url(#oeeGradient)"
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="#34d399"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="target"
                  />
                  <Line
                    type="monotone"
                    dataKey="oee"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 4, stroke: '#fff' }}
                    activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }}
                    name="oee"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">故障类型 TOP5 (帕累托)</h2>
                <p className="mt-0.5 text-xs text-slate-500">故障频次 & 累计占比分析</p>
              </div>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={paretoData}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                    interval={0}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 100]}
                    tickFormatter={v => `${v}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: 'none',
                      borderRadius: 8,
                      color: '#f1f5f9',
                      fontSize: 12,
                      padding: '8px 12px',
                    }}
                    labelStyle={{ color: '#cbd5e1', marginBottom: 4 }}
                    formatter={(value: number, name: string) => {
                      if (name === 'count') return [`${value} 次`, '故障次数'];
                      if (name === 'cumulative') return [`${value}%`, '累计占比'];
                      if (name === 'percentage') return [`${value}%`, '占比'];
                      return [value, name];
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: 12 }}
                    formatter={(value: string) => {
                      if (value === 'count') return '故障次数';
                      if (value === 'cumulative') return '累计占比';
                      return value;
                    }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="count"
                    fill="url(#barGradient)"
                    radius={[4, 4, 0, 0]}
                    name="count"
                  />
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                      <stop offset="100%" stopColor="#fca5a5" stopOpacity={1} />
                    </linearGradient>
                  </defs>
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="cumulative"
                    stroke="#f59e0b"
                    strokeWidth={2.5}
                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4, stroke: '#fff' }}
                    name="cumulative"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

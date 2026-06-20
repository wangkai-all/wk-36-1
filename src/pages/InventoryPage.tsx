import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  TrendingUp, Package, Archive, RefreshCw, Truck, AlertTriangle,
  Shield, Eye, ShoppingCart, Clock, MapPin, Calendar, PackageX,
  ChevronDown, ChevronUp, AlertCircle, CheckCircle, XCircle,
  AlertOctagon, User, Building2, Box, DollarSign, BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  inventoryKPIs, safetyStockParts, purchaseOrders, ageDistribution,
  idleParts6Months, idleParts12Months, type SparePart, type PurchaseOrder,
} from '../mocks/inventory';

const iconMap = {
  TrendingUp, Package, Archive, RefreshCw, Truck, AlertTriangle,
};

type TabKey = 'safety' | 'transit' | 'idle';

const CHART_COLORS = ['#0ea5e9', '#06b6d4', '#14b8a6', '#f59e0b', '#ef4444'];

function KPICard({ kpi }: { kpi: typeof inventoryKPIs[number] }) {
  const Icon = iconMap[kpi.icon as keyof typeof iconMap] || Package;
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 p-5 shadow-lg">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500" />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{kpi.label}</p>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white">{kpi.value}</span>
            <span className="text-sm text-slate-400">{kpi.unit}</span>
          </div>
          <div className="mt-2 flex items-center gap-1">
            {kpi.changeType === 'up' ? (
              <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <TrendingUp className="h-3.5 w-3.5 rotate-180 text-red-400" />
            )}
            <span className={cn(
              'text-xs font-medium',
              kpi.changeType === 'up' ? 'text-emerald-400' : 'text-red-400',
            )}>
              {kpi.change}
            </span>
            <span className="text-xs text-slate-500">环比</span>
          </div>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-700/50 ring-1 ring-slate-600/50">
          <Icon className="h-5 w-5 text-cyan-400" />
        </div>
      </div>
    </div>
  );
}

function StockWarningLight({ stockRatio }: { stockRatio: number }) {
  if (stockRatio <= 0.2) {
    return (
      <div className="relative flex h-3 w-3 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
      </div>
    );
  }
  if (stockRatio <= 0.5) {
    return (
      <div className="relative flex h-3 w-3 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.9)]" />
      </div>
    );
  }
  return <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />;
}

function SafetyStockTab() {
  const [sortDesc, setSortDesc] = useState(true);
  const sorted = [...safetyStockParts].sort((a, b) => {
    const ra = a.currentStock / a.safetyStock;
    const rb = b.currentStock / b.safetyStock;
    return sortDesc ? ra - rb : rb - ra;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/15 ring-1 ring-red-500/30">
            <AlertOctagon className="h-4.5 w-4.5 text-red-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">低于安全库存预警</h3>
            <p className="text-xs text-slate-400">共 {safetyStockParts.length} 项备件库存不足，需及时补货</p>
          </div>
        </div>
        <button
          onClick={() => setSortDesc(v => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-500 hover:text-cyan-400"
        >
          <BarChart3 className="h-3.5 w-3.5" />
          {sortDesc ? '紧急度优先' : '紧急度从低'}
          {sortDesc ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-900/70">
              <tr className="text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3.5">预警</th>
                <th className="px-5 py-3.5">备件信息</th>
                <th className="px-5 py-3.5">ABC分类</th>
                <th className="px-5 py-3.5 text-right">当前库存</th>
                <th className="px-5 py-3.5 text-right">安全库存</th>
                <th className="px-5 py-3.5">库存水位</th>
                <th className="px-5 py-3.5">库位</th>
                <th className="px-5 py-3.5 text-right">单价(¥)</th>
                <th className="px-5 py-3.5">交期</th>
                <th className="px-5 py-3.5 text-center">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {sorted.map((p: SparePart) => {
                const ratio = p.currentStock / p.safetyStock;
                const pct = Math.min(100, Math.round(ratio * 100));
                const shortage = Math.max(0, p.maxStock - p.currentStock);
                return (
                  <tr key={p.id} className="transition hover:bg-slate-700/30">
                    <td className="px-5 py-4">
                      <StockWarningLight stockRatio={ratio} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-medium text-white">{p.name}</div>
                      <div className="mt-0.5 text-xs text-slate-400">
                        <span className="font-mono">{p.code}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        {p.category}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={cn(
                        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold',
                        p.abcClass === 'A' && 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
                        p.abcClass === 'B' && 'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30',
                        p.abcClass === 'C' && 'bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/30',
                      )}>
                        类 {p.abcClass}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <span className={cn(
                        'font-bold tabular-nums',
                        ratio <= 0.2 ? 'text-red-400' : ratio <= 0.5 ? 'text-orange-400' : 'text-emerald-400',
                      )}>
                        {p.currentStock}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-slate-300 tabular-nums">{p.safetyStock}</td>
                    <td className="px-5 py-4 w-40">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-700">
                          <div
                            className={cn(
                              'h-full rounded-full transition-all',
                              ratio <= 0.2 ? 'bg-gradient-to-r from-red-600 to-red-400' :
                              ratio <= 0.5 ? 'bg-gradient-to-r from-orange-600 to-orange-400' :
                              'bg-gradient-to-r from-emerald-600 to-emerald-400',
                            )}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs tabular-nums text-slate-400 w-10 text-right">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="inline-flex items-center gap-1 rounded-md bg-slate-700/50 px-2 py-1 text-xs text-slate-300">
                        <MapPin className="h-3 w-3 text-slate-500" />
                        <span className="font-mono">{p.location}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right text-white tabular-nums">{p.unitPrice.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-xs text-slate-300">
                        <Clock className="h-3 w-3 text-slate-500" />
                        <span>{p.leadTime}天</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-400 transition hover:bg-cyan-500/20">
                          <ShoppingCart className="h-3.5 w-3.5" />
                          采购建议({shortage})
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TransitTab() {
  const statusColor: Record<PurchaseOrder['status'], string> = {
    '已下单': 'bg-slate-500/15 text-slate-400 ring-slate-500/30',
    '已发货': 'bg-indigo-500/15 text-indigo-400 ring-indigo-500/30',
    '运输中': 'bg-sky-500/15 text-sky-400 ring-sky-500/30',
    '清关中': 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    '即将到货': 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
    '已到货': 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
  };
  const statusIcon: Record<PurchaseOrder['status'], typeof Truck> = {
    '已下单': XCircle,
    '已发货': Box,
    '运输中': Truck,
    '清关中': AlertCircle,
    '即将到货': CheckCircle,
    '已到货': CheckCircle,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 ring-1 ring-sky-500/30">
            <Truck className="h-4.5 w-4.5 text-sky-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">在途采购订单跟踪</h3>
            <p className="text-xs text-slate-400">实时追踪 {purchaseOrders.length} 笔在途订单，预计到货时间预警</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {purchaseOrders.map((po: PurchaseOrder) => {
          const StatusIcon = statusIcon[po.status];
          return (
            <div key={po.id} className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-5 transition hover:border-slate-600">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-slate-700/50 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-slate-600/50">
                      <FilePlus2 className="h-3 w-3" />
                      {po.poNumber}
                    </div>
                    <span className={cn(
                      'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ring-1',
                      statusColor[po.status],
                    )}>
                      <StatusIcon className="h-3 w-3" />
                      {po.status}
                    </span>
                    <div className="text-xs text-slate-400">
                      <Building2 className="mr-1 inline h-3 w-3 text-slate-500" />
                      {po.supplier}
                    </div>
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-white">{po.partName}</h4>
                  <p className="mt-0.5 text-xs text-slate-400">
                    <span className="font-mono">{po.partCode}</span>
                    <span className="mx-2 text-slate-600">·</span>
                    采购数量 <span className="text-slate-300 font-medium">{po.quantity}</span> 件
                    <span className="mx-2 text-slate-600">·</span>
                    总金额 <span className="text-slate-300 font-medium">¥{po.totalAmount.toLocaleString()}</span>
                  </p>
                </div>

                <div className="flex shrink-0 gap-4">
                  <div className="text-right">
                    <p className="text-xs text-slate-400">下单日期</p>
                    <div className="mt-1 inline-flex items-center gap-1 text-sm text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {po.orderDate}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">预计到货</p>
                    <div className={cn(
                      'mt-1 inline-flex items-center gap-1 text-sm font-semibold',
                      po.progress >= 90 ? 'text-emerald-400' :
                      po.progress >= 60 ? 'text-sky-400' :
                      'text-amber-400',
                    )}>
                      <Clock className="h-3.5 w-3.5" />
                      {po.expectedArrivalDate}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="text-slate-400">物流进度</span>
                  <span className="font-semibold tabular-nums text-slate-300">{po.progress}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-700/60">
                  <div
                    className={cn(
                      'h-full rounded-full transition-all',
                      po.progress >= 100 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' :
                      po.progress >= 80 ? 'bg-gradient-to-r from-emerald-600 to-cyan-500' :
                      po.progress >= 50 ? 'bg-gradient-to-r from-sky-600 to-cyan-500' :
                      'bg-gradient-to-r from-amber-600 to-sky-500',
                    )}
                    style={{ width: `${po.progress}%` }}
                  />
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-xs">
                    <Eye className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-slate-400">当前位置：</span>
                    <span className="text-slate-200 font-medium">{po.currentLocation}</span>
                  </div>
                  {po.trackingNumber && (
                    <div className="flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-900/40 px-3 py-2 text-xs">
                      <Package className="h-3.5 w-3.5 text-slate-500" />
                      <span className="text-slate-400">运单号：</span>
                      <span className="font-mono text-cyan-400">{po.trackingNumber}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IdleTab() {
  const [range, setRange] = useState<'6m' | '12m'>('6m');
  const data = idleParts6Months.map(d => ({
    ...d,
    daysRange: Math.ceil(d.daysIdle / 30),
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 ring-1 ring-amber-500/30">
                <BarChart3 className="h-4.5 w-4.5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">库龄分布分析</h3>
                <p className="text-xs text-slate-400">按备件在库时间统计数量与金额</p>
              </div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageDistribution} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="range" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} label={{ value: '数量(项)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 10 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} label={{ value: '金额(万)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(14,165,233,0.05)' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
                  itemStyle={{ padding: '2px 0' }}
                />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 10 }} iconType="circle" />
                <Bar yAxisId="left" dataKey="count" name="数量(项)" radius={[6, 6, 0, 0]} barSize={24}>
                  {ageDistribution.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Bar>
                <Bar yAxisId="right" dataKey="amount" name="金额(万)" radius={[6, 6, 0, 0]} barSize={24} fill="#0ea5e9" opacity={0.7} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-slate-700 bg-slate-800/50 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/15 ring-1 ring-orange-500/30">
              <PackageX className="h-4.5 w-4.5 text-orange-400" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-white">呆滞备件概览</h3>
              <p className="text-xs text-slate-400">长期未使用备件风险评估</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4">
              <p className="text-xs text-amber-300/70">6-12月未动</p>
              <p className="mt-2 text-2xl font-bold text-amber-400">{idleParts6Months.length}</p>
              <p className="mt-1 text-xs text-slate-400">
                金额 ¥{idleParts6Months.reduce((s, p) => s + p.totalValue, 0).toLocaleString()}
              </p>
            </div>
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
              <p className="text-xs text-red-300/70">12月以上未动</p>
              <p className="mt-2 text-2xl font-bold text-red-400">{idleParts12Months.length}</p>
              <p className="mt-1 text-xs text-slate-400">
                金额 ¥{idleParts12Months.reduce((s, p) => s + p.totalValue, 0).toLocaleString()}
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setRange('6m')}
              className={cn(
                'flex-1 rounded-lg border px-3 py-2 text-xs font-medium transition',
                range === '6m'
                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                  : 'border-slate-700 bg-slate-900/40 text-slate-400 hover:border-slate-600',
              )}
            >
              6月未动清单
            </button>
            <button
              onClick={() => setRange('12m')}
              className={cn(
                'flex-1 rounded-lg border px-3 py-2 text-xs font-medium transition',
                range === '12m'
                  ? 'border-red-500/50 bg-red-500/10 text-red-400'
                  : 'border-slate-700 bg-slate-900/40 text-slate-400 hover:border-slate-600',
              )}
            >
              12月未动清单
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50">
        <div className="flex items-center justify-between border-b border-slate-700 px-5 py-3.5">
          <h4 className="text-sm font-semibold text-white">
            {range === '6m' ? '6-12个月未动用备件清单' : '12个月以上未动用备件清单'}
          </h4>
          <span className="text-xs text-slate-400">
            共 {(range === '6m' ? idleParts6Months : idleParts12Months).length} 项，总金额
            ¥{(range === '6m' ? idleParts6Months : idleParts12Months).reduce((s, p) => s + p.totalValue, 0).toLocaleString()}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-900/50">
              <tr className="text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3">备件名称</th>
                <th className="px-5 py-3">分类</th>
                <th className="px-5 py-3 text-right">库存量</th>
                <th className="px-5 py-3 text-right">单价</th>
                <th className="px-5 py-3 text-right">占用金额</th>
                <th className="px-5 py-3">上次领用</th>
                <th className="px-5 py-3 text-right">呆滞天数</th>
                <th className="px-5 py-3">库位</th>
                <th className="px-5 py-3">处置建议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60">
              {(range === '6m' ? idleParts6Months : idleParts12Months).map(p => (
                <tr key={p.id} className="transition hover:bg-slate-700/20">
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-white">{p.name}</div>
                    <div className="mt-0.5 font-mono text-xs text-slate-500">{p.code}</div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-300 text-xs">{p.category}</td>
                  <td className="px-5 py-3.5 text-right text-white tabular-nums">{p.stock}</td>
                  <td className="px-5 py-3.5 text-right text-slate-300 tabular-nums">¥{p.unitPrice.toLocaleString()}</td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="font-semibold tabular-nums text-orange-400">¥{p.totalValue.toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-400">{p.lastUsed}</td>
                  <td className="px-5 py-3.5 text-right">
                    <span className={cn(
                      'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums',
                      p.daysIdle >= 365 ? 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30' :
                      'bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30',
                    )}>
                      {p.daysIdle}天
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-700/50 px-2 py-1 font-mono text-xs text-slate-300">
                      <MapPin className="h-3 w-3 text-slate-500" />
                      {p.location}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs text-slate-300">
                      {p.daysIdle >= 365 ? '折价报废/调拨' : '内部消耗/促销'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function InventoryPage() {
  const [tab, setTab] = useState<TabKey>('safety');

  const tabs: { key: TabKey; label: string; desc: string; icon: typeof Shield }[] = [
    { key: 'safety', label: '安全库存分析', desc: '低于安全库存预警', icon: Shield },
    { key: 'transit', label: '在途跟踪', desc: '采购订单物流进度', icon: Truck },
    { key: 'idle', label: '呆滞分析', desc: '库龄与闲置备件', icon: PackageX },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 shadow-lg shadow-cyan-500/20">
                <Package className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">库存管理中心</h1>
                <p className="mt-0.5 text-sm text-slate-400">Inventory Management · 实时监控 · 智能预警 · 优化周转</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <User className="h-3.5 w-3.5" />
            <span>数据更新：2026-06-19 09:30</span>
          </div>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
          {inventoryKPIs.map(k => <KPICard key={k.label} kpi={k} />)}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="border-b border-slate-800 px-6 py-3">
            <div className="flex flex-wrap gap-1">
              {tabs.map(t => {
                const active = tab === t.key;
                const Icon = t.icon;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={cn(
                      'group relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition',
                      active
                        ? 'text-cyan-400'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50',
                    )}
                  >
                    <Icon className={cn('h-4 w-4 transition', active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300')} />
                    <div className="text-left">
                      <div>{t.label}</div>
                      <div className="mt-0.5 text-[10px] font-normal text-slate-500">{t.desc}</div>
                    </div>
                    {active && (
                      <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {tab === 'safety' && <SafetyStockTab />}
            {tab === 'transit' && <TransitTab />}
            {tab === 'idle' && <IdleTab />}
          </div>
        </section>
      </div>
    </div>
  );
}

function FilePlus2({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="18" x2="12" y2="12" />
      <line x1="9" y1="15" x2="15" y2="15" />
    </svg>
  );
}

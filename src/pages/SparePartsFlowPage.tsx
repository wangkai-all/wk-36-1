import { useState, useMemo } from 'react';
import {
  ArrowLeftRight, Package, TrendingUp, TrendingDown, Search, Filter,
  Inbox, Send, Database, AlertTriangle, Clock,
  BarChart3, Calendar, MapPin, Plus,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';
import { InventoryMovementType } from '@/types';

const typeConfig: Record<InventoryMovementType, { label: string; color: string; bg: string; icon: typeof Inbox }> = {
  [InventoryMovementType.INBOUND]: { label: '入库', color: 'text-emerald-400', bg: 'bg-emerald-500/15 ring-emerald-500/30', icon: Inbox },
  [InventoryMovementType.OUTBOUND]: { label: '出库', color: 'text-orange-400', bg: 'bg-orange-500/15 ring-orange-500/30', icon: Send },
  [InventoryMovementType.TRANSFER]: { label: '调拨', color: 'text-sky-400', bg: 'bg-sky-500/15 ring-sky-500/30', icon: ArrowLeftRight },
  [InventoryMovementType.ADJUSTMENT]: { label: '调整', color: 'text-amber-400', bg: 'bg-amber-500/15 ring-amber-500/30', icon: Database },
  [InventoryMovementType.RESERVATION]: { label: '预留', color: 'text-violet-400', bg: 'bg-violet-500/15 ring-violet-500/30', icon: Clock },
};

const FLOW_COLORS = ['#10b981', '#f97316', '#0ea5e9', '#f59e0b', '#8b5cf6'];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('zh-CN');
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
}

export default function SparePartsFlowPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<InventoryMovementType | 'all'>('all');
  const transactions = mockData.inventoryTransactions;

  const filtered = transactions.filter((tx) => {
    const matchSearch = tx.part?.name.includes(searchTerm) || tx.part?.code.includes(searchTerm);
    const matchType = filterType === 'all' || tx.type === filterType;
    return matchSearch && matchType;
  });

  const stats = {
    inbound: transactions.filter(t => t.type === InventoryMovementType.INBOUND).reduce((s, t) => s + t.quantity, 0),
    outbound: Math.abs(transactions.filter(t => t.type === InventoryMovementType.OUTBOUND).reduce((s, t) => s + t.quantity, 0)),
    transfer: transactions.filter(t => t.type === InventoryMovementType.TRANSFER).reduce((s, t) => s + Math.abs(t.quantity), 0),
    lowStock: mockData.spareParts.filter(p => p.currentStock < p.safetyStock).length,
  };

  const flowChartData = useMemo(() => {
    const byDate = new Map<string, Record<string, number>>();
    transactions.slice().reverse().slice(0, 30).forEach((tx) => {
      const date = formatDate(tx.createdAt);
      if (!byDate.has(date)) {
        byDate.set(date, { INBOUND: 0, OUTBOUND: 0, TRANSFER: 0 });
      }
      const d = byDate.get(date)!;
      if (tx.type === InventoryMovementType.INBOUND) d.INBOUND += tx.quantity;
      if (tx.type === InventoryMovementType.OUTBOUND) d.OUTBOUND += Math.abs(tx.quantity);
      if (tx.type === InventoryMovementType.TRANSFER) d.TRANSFER += Math.abs(tx.quantity);
    });
    return Array.from(byDate.entries()).slice(0, 10).map(([date, v]) => ({ date, ...v }));
  }, [transactions]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/20">
                <ArrowLeftRight className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">备件流转中心</h1>
                <p className="mt-0.5 text-sm text-slate-400">Spare Parts Flow · 入出库 · 调拨 · 流水追踪</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-500">
              <Filter className="h-4 w-4" />
              高级筛选
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:shadow-teal-500/40">
              <Plus className="h-4 w-4" />
              新建流转单
            </button>
          </div>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: '本月入库量', value: stats.inbound, unit: '件', icon: Inbox, color: 'text-emerald-400', bg: 'from-emerald-500 to-teal-500', iconBg: 'bg-emerald-500/15 ring-emerald-500/30', trend: '+18%', up: true },
            { label: '本月出库量', value: stats.outbound, unit: '件', icon: Send, color: 'text-orange-400', bg: 'from-orange-500 to-red-500', iconBg: 'bg-orange-500/15 ring-orange-500/30', trend: '+12%', up: false },
            { label: '在途调拨', value: stats.transfer, unit: '件', icon: ArrowLeftRight, color: 'text-sky-400', bg: 'from-sky-500 to-blue-500', iconBg: 'bg-sky-500/15 ring-sky-500/30', trend: '+5%', up: true },
            { label: '低库存预警', value: stats.lowStock, unit: '项', icon: AlertTriangle, color: 'text-red-400', bg: 'from-red-500 to-rose-500', iconBg: 'bg-red-500/15 ring-red-500/30', trend: '-2', up: true },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
                <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', k.bg)} />
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">{k.label}</p>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white tabular-nums">{k.value.toLocaleString()}</span>
                      <span className="text-sm text-slate-400">{k.unit}</span>
                    </div>
                  </div>
                  <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl ring-1', k.iconBg)}>
                    <Icon className={cn('h-5 w-5', k.color)} />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs">
                  {k.up ? (
                    <TrendingUp className={cn('h-3.5 w-3.5', k.label.includes('出库') || k.label.includes('预警') ? 'text-red-400' : 'text-emerald-400')} />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 text-red-400" />
                  )}
                  <span className={cn(
                    'font-semibold tabular-nums',
                    k.label.includes('出库') || k.label.includes('预警') ? 'text-red-400' : 'text-emerald-400',
                  )}>
                    {k.trend}
                  </span>
                  <span className="text-slate-500">环比</span>
                </div>
              </div>
            );
          })}
        </section>

        <section className="mb-6 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 ring-1 ring-cyan-500/30">
              <BarChart3 className="h-4.5 w-4.5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">近 10 日流转趋势</h3>
              <p className="text-xs text-slate-400">入库 / 出库 / 调拨数量对比</p>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={flowChartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  tickLine={false}
                  axisLine={{ stroke: '#334155' }}
                />
                <YAxis
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #334155',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: '#cbd5e1', fontWeight: 600 }}
                  formatter={(value: number, name: string) => {
                    const map: Record<string, string> = { INBOUND: '入库', OUTBOUND: '出库', TRANSFER: '调拨' };
                    return [`${value} 件`, map[name] || name];
                  }}
                />
                <Bar dataKey="INBOUND" name="INBOUND" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} barSize={28} />
                <Bar dataKey="OUTBOUND" name="OUTBOUND" stackId="a" fill="#f97316" barSize={28} />
                <Bar dataKey="TRANSFER" name="TRANSFER" stackId="a" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="border-b border-slate-800 p-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative flex-1 min-w-[280px] max-w-md">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="搜索备件名称/编码..."
                  className="w-full rounded-xl border border-slate-600 bg-slate-800/60 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: '全部类型' },
                  { key: InventoryMovementType.INBOUND, label: '入库' },
                  { key: InventoryMovementType.OUTBOUND, label: '出库' },
                  { key: InventoryMovementType.TRANSFER, label: '调拨' },
                  { key: InventoryMovementType.ADJUSTMENT, label: '调整' },
                  { key: InventoryMovementType.RESERVATION, label: '预留' },
                ].map((f) => {
                  const active = filterType === f.key;
                  return (
                    <button
                      key={String(f.key)}
                      onClick={() => setFilterType(f.key as any)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium transition',
                        active
                          ? 'bg-cyan-500/20 text-cyan-400 ring-1 ring-cyan-500/30'
                          : 'bg-slate-800/60 text-slate-400 ring-1 ring-slate-700/60 hover:text-slate-200',
                      )}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
              <div className="ml-auto text-xs text-slate-400">
                共 <span className="font-semibold text-white">{filtered.length}</span> 条流水
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-900/70">
                <tr className="text-left text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-4">流转类型</th>
                  <th className="px-5 py-4">备件信息</th>
                  <th className="px-5 py-4">数量</th>
                  <th className="px-5 py-4">库位流转</th>
                  <th className="px-5 py-4">关联单据</th>
                  <th className="px-5 py-4">操作人</th>
                  <th className="px-5 py-4">操作时间</th>
                  <th className="px-5 py-4">备注</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filtered.slice(0, 20).map((tx) => {
                  const tc = typeConfig[tx.type];
                  const Icon = tc.icon;
                  const isOut = tx.quantity < 0;
                  return (
                    <tr key={tx.id} className="group transition hover:bg-slate-800/30">
                      <td className="px-5 py-4">
                        <span className={cn(
                          'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ring-1',
                          tc.bg, tc.color,
                        )}>
                          <Icon className="h-3 w-3" />
                          {tc.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700/50 ring-1 ring-slate-600/40">
                            <Package className="h-4 w-4 text-slate-400" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-white">{tx.part?.name}</div>
                            <div className="mt-0.5 font-mono text-[11px] text-slate-500">{tx.part?.code}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn(
                          'text-sm font-bold tabular-nums',
                          isOut ? 'text-orange-400' : 'text-emerald-400',
                        )}>
                          {isOut ? '' : '+'}{tx.quantity}
                        </span>
                        <div className="mt-0.5 text-[10px] text-slate-500">
                          单价 ¥{tx.unitPrice.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-xs">
                          {tx.fromLocation ? (
                            <>
                              <span className="inline-flex items-center gap-1 rounded-md bg-slate-700/50 px-2 py-0.5 text-slate-300 ring-1 ring-slate-600/40">
                                <MapPin className="h-3 w-3 text-slate-500" />
                                {tx.fromLocation}
                              </span>
                              <ArrowLeftRight className="h-3 w-3 text-slate-500" />
                            </>
                          ) : null}
                          <span className="inline-flex items-center gap-1 rounded-md bg-cyan-500/15 px-2 py-0.5 text-cyan-300 ring-1 ring-cyan-500/30">
                            <MapPin className="h-3 w-3 text-cyan-500" />
                            {tx.toLocation || tx.fromLocation || '-'}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        {tx.referenceType ? (
                          <div className="text-xs">
                            <span className="font-mono text-cyan-400">
                              {tx.referenceType === 'PURCHASE_ORDER' ? 'PO-' :
                                tx.referenceType === 'WORK_ORDER' ? 'WO-' :
                                  tx.referenceType === 'RESERVATION' ? 'RES-' : 'TX-'}
                              {String(tx.referenceId || '').slice(0, 8).toUpperCase()}
                            </span>
                            <div className="mt-0.5 text-[10px] text-slate-500">{tx.referenceType}</div>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500">-</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs text-slate-200">{tx.createdBy}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-300">
                          <Calendar className="h-3 w-3 text-slate-500" />
                          {formatDateTime(tx.createdAt)}
                        </div>
                      </td>
                      <td className="px-5 py-4 max-w-[180px]">
                        <p className="truncate text-xs text-slate-400">{tx.notes || '-'}</p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

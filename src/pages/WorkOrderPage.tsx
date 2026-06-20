import { useState } from 'react';
import {
  ClipboardList, Plus, Filter, Search, Wrench, AlertTriangle,
  Clock, User, Calendar, ChevronRight, CheckCircle2, XCircle,
  ArrowRight, BarChart3, TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';
import { WorkOrderStatus, WorkOrderPriority, WorkOrderType } from '@/types';

const statusConfig: Record<WorkOrderStatus, { label: string; color: string; bg: string; dot: string }> = {
  [WorkOrderStatus.PENDING]: { label: '待处理', color: 'text-amber-600', bg: 'bg-amber-50', dot: 'bg-amber-400' },
  [WorkOrderStatus.IN_PROGRESS]: { label: '处理中', color: 'text-sky-600', bg: 'bg-sky-50', dot: 'bg-sky-400' },
  [WorkOrderStatus.COMPLETED]: { label: '已完成', color: 'text-emerald-600', bg: 'bg-emerald-50', dot: 'bg-emerald-400' },
  [WorkOrderStatus.CANCELLED]: { label: '已取消', color: 'text-slate-500', bg: 'bg-slate-50', dot: 'bg-slate-400' },
};

const priorityConfig: Record<WorkOrderPriority, { label: string; color: string; bg: string }> = {
  [WorkOrderPriority.LOW]: { label: '低', color: 'text-slate-600', bg: 'bg-slate-100' },
  [WorkOrderPriority.MEDIUM]: { label: '中', color: 'text-amber-700', bg: 'bg-amber-100' },
  [WorkOrderPriority.HIGH]: { label: '高', color: 'text-orange-700', bg: 'bg-orange-100' },
  [WorkOrderPriority.CRITICAL]: { label: '紧急', color: 'text-red-700', bg: 'bg-red-100' },
};

const typeConfig: Record<WorkOrderType, { label: string; color: string }> = {
  [WorkOrderType.CORRECTIVE]: { label: '维修', color: 'text-red-500' },
  [WorkOrderType.PREVENTIVE]: { label: '预防性', color: 'text-sky-500' },
  [WorkOrderType.PREDICTIVE]: { label: '预测性', color: 'text-violet-500' },
  [WorkOrderType.EMERGENCY]: { label: '应急', color: 'text-orange-500' },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('zh-CN');
}

export default function WorkOrderPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<WorkOrderStatus | 'all'>('all');

  const filtered = mockData.workOrders.filter((wo) => {
    const matchSearch = wo.title.includes(searchTerm) || wo.code.includes(searchTerm);
    const matchStatus = filterStatus === 'all' || wo.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    pending: mockData.workOrders.filter(w => w.status === WorkOrderStatus.PENDING).length,
    inProgress: mockData.workOrders.filter(w => w.status === WorkOrderStatus.IN_PROGRESS).length,
    completed: mockData.workOrders.filter(w => w.status === WorkOrderStatus.COMPLETED).length,
    critical: mockData.workOrders.filter(w => w.priority === WorkOrderPriority.CRITICAL).length,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/20">
                <ClipboardList className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">工单管理中心</h1>
                <p className="mt-0.5 text-sm text-slate-400">Work Order · 派发执行 · 闭环跟踪 · 绩效分析</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-500">
              <Filter className="h-4 w-4" />
              筛选
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40">
              <Plus className="h-4 w-4" />
              新建工单
            </button>
          </div>
        </header>

        <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: '待处理工单', value: counts.pending, icon: Clock, color: 'from-amber-500 to-orange-500', iconBg: 'bg-amber-500/15 ring-amber-500/30', iconColor: 'text-amber-400', trend: '+3' },
            { label: '处理中工单', value: counts.inProgress, icon: Wrench, color: 'from-sky-500 to-blue-500', iconBg: 'bg-sky-500/15 ring-sky-500/30', iconColor: 'text-sky-400', trend: '+1' },
            { label: '本月已完成', value: counts.completed, icon: CheckCircle2, color: 'from-emerald-500 to-teal-500', iconBg: 'bg-emerald-500/15 ring-emerald-500/30', iconColor: 'text-emerald-400', trend: '+12' },
            { label: '紧急工单', value: counts.critical, icon: AlertTriangle, color: 'from-red-500 to-rose-500', iconBg: 'bg-red-500/15 ring-red-500/30', iconColor: 'text-red-400', trend: '0' },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
                <div className={cn('absolute inset-x-0 top-0 h-1 bg-gradient-to-r', k.color)} />
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">{k.label}</p>
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white tabular-nums">{k.value}</span>
                      <span className="text-sm text-slate-400">单</span>
                    </div>
                  </div>
                  <div className={cn('flex h-11 w-11 items-center justify-center rounded-xl ring-1', k.iconBg)}>
                    <Icon className={cn('h-5 w-5', k.iconColor)} />
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-xs">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-semibold text-emerald-400 tabular-nums">{k.trend}</span>
                  <span className="text-slate-500">较上周</span>
                </div>
              </div>
            );
          })}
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
                  placeholder="搜索工单号/标题/设备..."
                  className="w-full rounded-xl border border-slate-600 bg-slate-800/60 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-500"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: '全部', count: mockData.workOrders.length },
                  { key: WorkOrderStatus.PENDING, label: '待处理', count: counts.pending },
                  { key: WorkOrderStatus.IN_PROGRESS, label: '处理中', count: counts.inProgress },
                  { key: WorkOrderStatus.COMPLETED, label: '已完成', count: counts.completed },
                ].map((f) => {
                  const active = filterStatus === f.key;
                  return (
                    <button
                      key={String(f.key)}
                      onClick={() => setFilterStatus(f.key as any)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition',
                        active
                          ? 'bg-orange-500/20 text-orange-400 ring-1 ring-orange-500/30'
                          : 'bg-slate-800/60 text-slate-400 ring-1 ring-slate-700/60 hover:text-slate-200',
                      )}
                    >
                      {f.label}
                      <span className={cn('rounded-full px-1.5 text-[10px]', active ? 'bg-orange-500/30' : 'bg-slate-700/80 text-slate-300')}>
                        {f.count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="ml-auto text-xs text-slate-400">
                共 <span className="font-semibold text-white">{filtered.length}</span> 条工单
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-900/70">
                <tr className="text-left text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-4">工单信息</th>
                  <th className="px-5 py-4">类型/优先级</th>
                  <th className="px-5 py-4">关联设备</th>
                  <th className="px-5 py-4">负责人</th>
                  <th className="px-5 py-4">计划时间</th>
                  <th className="px-5 py-4">预计工时</th>
                  <th className="px-5 py-4">状态</th>
                  <th className="px-5 py-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/60">
                {filtered.map((wo) => {
                  const sc = statusConfig[wo.status];
                  const pc = priorityConfig[wo.priority];
                  const tc = typeConfig[wo.type];
                  return (
                    <tr key={wo.id} className="group transition hover:bg-slate-800/30">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-lg',
                            wo.type === WorkOrderType.EMERGENCY ? 'bg-red-500/15 ring-1 ring-red-500/30' :
                            wo.type === WorkOrderType.PREVENTIVE ? 'bg-sky-500/15 ring-1 ring-sky-500/30' :
                            wo.type === WorkOrderType.PREDICTIVE ? 'bg-violet-500/15 ring-1 ring-violet-500/30' :
                            'bg-orange-500/15 ring-1 ring-orange-500/30',
                          )}>
                            {wo.type === WorkOrderType.EMERGENCY ? (
                              <AlertTriangle className="h-4 w-4 text-red-400" />
                            ) : (
                              <Wrench className={cn(
                                'h-4 w-4',
                                wo.type === WorkOrderType.PREVENTIVE ? 'text-sky-400' :
                                wo.type === WorkOrderType.PREDICTIVE ? 'text-violet-400' :
                                'text-orange-400',
                              )} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-white truncate max-w-[240px]">{wo.title}</div>
                            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500">
                              <span className="font-mono">{wo.code}</span>
                              <span>·</span>
                              <span className="truncate max-w-[160px]">{wo.description}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-col gap-1.5">
                          <span className={cn('inline-flex items-center self-start gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold', tc.color, 'bg-slate-800/60')}>
                            {tc.label}
                          </span>
                          <span className={cn('inline-flex items-center self-start gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold', pc.bg, pc.color)}>
                            {pc.label}优先级
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-white text-xs">{wo.equipment?.name}</div>
                        <div className="mt-0.5 font-mono text-[10px] text-slate-500">{wo.equipment?.code}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-700/60 ring-1 ring-slate-600/40">
                            <User className="h-3.5 w-3.5 text-slate-400" />
                          </div>
                          <span className="text-xs text-slate-200">{wo.assignedTo || '待派工'}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-slate-500" />
                          {wo.scheduledDate ? formatDate(wo.scheduledDate) : '-'}
                        </div>
                        {wo.dueDate && (
                          <div className="mt-0.5 text-[10px] text-slate-500">
                            截止 {formatDate(wo.dueDate)}
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-white tabular-nums text-xs">
                          {wo.estimatedDurationMinutes < 60
                            ? `${wo.estimatedDurationMinutes}分钟`
                            : `${(wo.estimatedDurationMinutes / 60).toFixed(1)}小时`}
                        </div>
                        {wo.actualDurationMinutes && (
                          <div className="mt-0.5 text-[10px] text-emerald-400">
                            实际 {Math.round(wo.actualDurationMinutes / 60 * 10) / 10}h
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className={cn(
                          'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ring-1',
                          sc.bg, sc.color,
                        )}>
                          <span className={cn('h-1.5 w-1.5 rounded-full', sc.dot)} />
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button className="rounded-lg border border-slate-600 bg-slate-800/40 p-2 text-slate-300 transition hover:border-cyan-500 hover:text-cyan-400">
                            <BarChart3 className="h-3.5 w-3.5" />
                          </button>
                          <button className="inline-flex items-center gap-1 rounded-lg border border-slate-600 bg-slate-800/40 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white group-hover:border-orange-500/60 group-hover:text-orange-400">
                            详情
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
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

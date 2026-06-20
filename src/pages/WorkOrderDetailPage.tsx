import { useParams } from 'react-router-dom';
import {
  ArrowLeft, ClipboardList, Clock, User, Calendar, Package, AlertTriangle,
  CheckCircle2, Wrench, ChevronRight, MapPin, FileText,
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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('zh-CN');
}

export default function WorkOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const workOrder = mockData.workOrders.find(w => w.id === id) || mockData.workOrders[0];

  const sc = statusConfig[workOrder.status];
  const pc = priorityConfig[workOrder.priority];
  const totalPartsUsed = workOrder.partsUsed.reduce((s, p) => s + p.quantity, 0);
  const checklistDone = workOrder.checkList.filter(c => c.isCompleted).length;
  const checklistTotal = workOrder.checkList.length;
  const checklistPct = checklistTotal > 0 ? Math.round((checklistDone / checklistTotal) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <div className="mb-6 flex items-center gap-3">
          <button className="inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            返回工单列表
          </button>
        </div>

        <header className="mb-6 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-950 p-6 shadow-xl">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-bold text-white">{workOrder.title}</h1>
              <span className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ring-1',
                sc.bg, sc.color,
              )}>
                <span className={cn('h-1.5 w-1.5 rounded-full', sc.dot)} />
                {sc.label}
              </span>
              <span className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold',
                pc.bg, pc.color,
              )}>
                {pc.label}优先级
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-slate-700">
                {workOrder.code}
              </span>
            </div>
            <div className="mt-2 text-sm text-slate-400">{workOrder.description}</div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-slate-400">
                <MapPin className="h-3.5 w-3.5" />
                <span>{workOrder.equipment?.area} · {workOrder.equipment?.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <User className="h-3.5 w-3.5" />
                <span>派工：{workOrder.assignedTo || '待派工'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <Wrench className="h-3.5 w-3.5" />
                <span>班组：{workOrder.maintenanceTeam || '-'}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-xl border border-slate-700/60 bg-slate-800/40 p-3">
              <div className="text-[11px] text-slate-400">计划工时</div>
              <div className="mt-1 text-lg font-bold text-white tabular-nums">
                {(workOrder.estimatedDurationMinutes / 60).toFixed(1)}h
              </div>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
              <div className="text-[11px] text-emerald-300/80">实际工时</div>
              <div className="mt-1 text-lg font-bold text-emerald-400 tabular-nums">
                {workOrder.actualDurationMinutes ? `${(workOrder.actualDurationMinutes / 60).toFixed(1)}h` : '-'}
              </div>
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
              <div className="text-[11px] text-amber-300/80">预计费用</div>
              <div className="mt-1 text-lg font-bold text-amber-400 tabular-nums">
                ¥{workOrder.estimatedCost.toLocaleString()}
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 ring-1 ring-sky-500/30">
                  <FileText className="h-4.5 w-4.5 text-sky-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">检修清单</h3>
                  <p className="text-xs text-slate-400">
                    已完成 {checklistDone}/{checklistTotal} 项 · 进度 {checklistPct}%
                  </p>
                </div>
              </div>
              <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-700/60">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 transition-all"
                  style={{ width: `${checklistPct}%` }}
                />
              </div>
              <div className="space-y-2">
                {workOrder.checkList.map((item, idx) => (
                  <div
                    key={item.id}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-3 transition',
                      item.isCompleted
                        ? 'border-emerald-500/20 bg-emerald-500/5'
                        : 'border-slate-700/60 bg-slate-800/30',
                    )}
                  >
                    <div className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                      item.isCompleted
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-700 text-slate-400',
                    )}>
                      {item.isCompleted ? <CheckCircle2 className="h-3.5 w-3.5" /> : idx + 1}
                    </div>
                    <span className={cn(
                      'flex-1 text-sm',
                      item.isCompleted ? 'text-emerald-300/90 line-through' : 'text-slate-200',
                    )}>
                      {item.item}
                    </span>
                    {item.isRequired && (
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-400 ring-1 ring-amber-500/30">
                        必填
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {workOrder.partsUsed.length > 0 && (
              <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/15 ring-1 ring-orange-500/30">
                      <Package className="h-4.5 w-4.5 text-orange-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">领用备件</h3>
                      <p className="text-xs text-slate-400">共 {workOrder.partsUsed.length} 项 · {totalPartsUsed} 件</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-orange-400 tabular-nums">
                    ¥{workOrder.partsUsed.reduce((s, p) => s + p.quantity * p.unitPrice, 0).toLocaleString()}
                  </span>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-700/60">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-800/60">
                      <tr className="text-left text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        <th className="px-4 py-3">备件名称</th>
                        <th className="px-4 py-3">规格</th>
                        <th className="px-4 py-3 text-right">单价</th>
                        <th className="px-4 py-3 text-right">数量</th>
                        <th className="px-4 py-3 text-right">小计</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/60">
                      {workOrder.partsUsed.map((p) => (
                        <tr key={p.partId} className="transition hover:bg-slate-800/30">
                          <td className="px-4 py-3">
                            <div className="font-medium text-white">{p.part?.name}</div>
                            <div className="mt-0.5 font-mono text-[11px] text-slate-500">{p.part?.code}</div>
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-300">{p.part?.specification}</td>
                          <td className="px-4 py-3 text-right tabular-nums text-slate-200">¥{p.unitPrice.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right font-semibold tabular-nums text-white">{p.quantity}</td>
                          <td className="px-4 py-3 text-right font-bold tabular-nums text-orange-400">
                            ¥{(p.quantity * p.unitPrice).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 ring-1 ring-violet-500/30">
                  <Calendar className="h-4.5 w-4.5 text-violet-400" />
                </div>
                <h3 className="text-base font-semibold text-white">时间线</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: '创建工单', date: workOrder.createdAt, done: true, color: 'bg-slate-500' },
                  { label: '派工执行', date: workOrder.startedDate, done: !!workOrder.startedDate, color: 'bg-sky-500' },
                  { label: '完成检修', date: workOrder.completedDate, done: !!workOrder.completedDate, color: 'bg-emerald-500' },
                ].map((s, i, arr) => (
                  <div key={i} className="relative flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={cn(
                        'mt-1 flex h-6 w-6 items-center justify-center rounded-full ring-4',
                        s.done ? `${s.color} ring-slate-900` : 'bg-slate-800 ring-slate-800 border-2 border-dashed border-slate-600',
                      )}>
                        {s.done && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                      </div>
                      {i < arr.length - 1 && (
                        <div className={cn('w-0.5 flex-1', s.done ? 'bg-slate-700' : 'bg-slate-800 border-l border-dashed border-slate-700')} />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className={cn('text-sm font-medium', s.done ? 'text-white' : 'text-slate-500')}>
                        {s.label}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {s.date ? formatDate(s.date) : '待执行'}
                      </div>
                    </div>
                    <ChevronRight className={cn('h-4 w-4 shrink-0 mt-1.5', s.done ? 'text-slate-500' : 'text-slate-700')} />
                  </div>
                ))}
              </div>
            </section>

            {workOrder.faultReport && (
              <section className="rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-500/10 to-slate-900/60 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-400" />
                  <h3 className="text-sm font-semibold text-white">故障报告</h3>
                </div>
                <p className="text-xs leading-relaxed text-red-200/90">{workOrder.faultReport}</p>
              </section>
            )}

            {workOrder.resolution && (
              <section className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-slate-900/60 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-white">解决方案</h3>
                </div>
                <p className="text-xs leading-relaxed text-emerald-200/90">{workOrder.resolution}</p>
              </section>
            )}

            {workOrder.failureAnalysis && (
              <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-violet-400" />
                  <h3 className="text-sm font-semibold text-white">根因分析</h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">{workOrder.failureAnalysis}</p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  ArrowLeft, Wrench, Clock, Calendar, User, Building2, AlertTriangle,
  Shield, CheckCircle2, Circle, FileText, Package, DollarSign,
  MapPin, Star, History, ChevronDown, ChevronUp, Info, Settings,
  Users, Tag, Hash, AlertOctagon, Check, Gauge, BookOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  pmDetailBasic, pmTaskSteps, pmRequiredParts, pmSafetyMeasures, pmExecutionHistory,
  type PMTaskStep, type PMRequiredPart, type PMSafetyMeasure, type PMExecutionRecord,
} from '../mocks/pm';

function InfoRow({ icon: Icon, label, value, highlight }: {
  icon: typeof Hash; label: string; value: React.ReactNode; highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-slate-700/40 bg-slate-900/40 p-3 transition hover:border-slate-600/60">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-700/40 ring-1 ring-slate-600/40">
        <Icon className="h-4 w-4 text-cyan-400" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-wider text-slate-500">{label}</p>
        <p className={cn(
          'mt-0.5 text-sm font-medium truncate',
          highlight ? 'text-cyan-300' : 'text-slate-200',
        )}>
          {value}
        </p>
      </div>
    </div>
  );
}

function BasicInfoSection() {
  const b = pmDetailBasic;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-slate-700">
              <Hash className="h-3 w-3" />
              {b.code}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-red-500/15 px-2.5 py-1 text-xs font-bold text-red-400 ring-1 ring-red-500/30">
              <Star className="h-3 w-3" />
              优先级：{b.priority}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2.5 py-1 text-xs font-medium text-sky-400 ring-1 ring-sky-500/30">
              <Gauge className="h-3 w-3" />
              {b.triggerType}触发
            </span>
          </div>
          <h2 className="mt-3 text-xl font-bold text-white">{b.name}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-slate-500" />
              <span>设备：</span>
              <span className="font-medium text-slate-200">{b.equipmentName}</span>
              <span className="mx-1 text-slate-600">·</span>
              <span className="font-mono text-slate-400">{b.equipmentCode}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 text-slate-500" />
              <span>负责部门：</span>
              <span className="font-medium text-slate-200">{b.department}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-700">
            <Settings className="h-3.5 w-3.5" />
            编辑计划
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-500/20 to-sky-500/20 px-4 py-2 text-xs font-semibold text-cyan-300 shadow-lg shadow-cyan-500/5 transition hover:from-cyan-500/30 hover:to-sky-500/30">
            <FileText className="h-3.5 w-3.5" />
            创建工单
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/70 via-slate-900/60 to-slate-800/50 p-5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">触发信息</p>
            <InfoRow icon={Gauge} label="触发规则" value={b.triggerCondition} />
            <InfoRow icon={Clock} label="当前运行时长" value={`${b.currentRuntime}h`} highlight />
            <InfoRow icon={AlertTriangle} label="下次触发阈值" value={`${b.nextTriggerRuntime}h`} />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">执行信息</p>
            <InfoRow icon={Calendar} label="上次执行" value={b.lastExecutionDate} />
            <InfoRow icon={User} label="上次执行人" value={b.lastExecutor} />
            <InfoRow icon={Clock} label="上次耗时" value={b.lastDuration} />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">下次执行</p>
            <InfoRow icon={Calendar} label="预计触发日期" value={b.nextTriggerDate} highlight />
            <InfoRow icon={Clock} label="预估工时" value={b.estimatedDuration} />
            <InfoRow icon={Users} label="所需人力" value={b.requiredManpower} />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">成本信息</p>
            <InfoRow icon={Clock} label="标准工时" value={`${b.standardHours}h`} />
            <InfoRow icon={DollarSign} label="预估总成本" value={`¥ ${b.estimatedCost.toLocaleString()}`} highlight />
            <InfoRow icon={BookOpen} label="安全要求项" value={`${b.safetyRequirements.length}项`} />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
          <Info className="h-4 w-4 text-cyan-400" />
          计划描述
        </h4>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{b.description}</p>
        <div className="mt-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">关键安全要求</p>
          <div className="flex flex-wrap gap-2">
            {b.safetyRequirements.map((r, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 rounded-md border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-xs text-red-300">
                <Shield className="h-3 w-3" />
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskStepsSection() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));

  const totalDuration = pmTaskSteps.reduce((acc, s) => {
    const m = parseInt(s.duration);
    return acc + (isNaN(m) ? 0 : m);
  }, 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/25 to-teal-600/25 ring-1 ring-emerald-500/30">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">任务步骤模板</h3>
            <p className="text-xs text-slate-400">共 {pmTaskSteps.length} 个标准步骤，合计工时约 {totalDuration} 分钟</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-slate-400">已完成：</span>
          <span className="font-bold tabular-nums text-emerald-400">{Object.values(checked).filter(Boolean).length}</span>
          <span className="text-slate-500">/</span>
          <span className="font-bold tabular-nums text-slate-300">{pmTaskSteps.length}</span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[22px] top-4 bottom-4 w-px bg-gradient-to-b from-cyan-500/50 via-slate-700 to-slate-700" />
        <ol className="space-y-3">
          {pmTaskSteps.map((step: PMTaskStep) => {
            const done = !!checked[step.id];
            return (
              <li
                key={step.id}
                className={cn(
                  'relative pl-14 pr-4 py-4 rounded-xl border transition-all',
                  done
                    ? 'border-emerald-500/30 bg-emerald-500/5'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600',
                )}
              >
                <button
                  onClick={() => toggle(step.id)}
                  className={cn(
                    'absolute left-4 top-5 flex h-10 w-10 items-center justify-center rounded-xl font-bold transition',
                    done
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'bg-slate-700 text-slate-300 ring-1 ring-slate-600 hover:ring-cyan-500/50 hover:text-cyan-300',
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : step.order}
                </button>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className={cn(
                      'text-sm font-medium leading-relaxed',
                      done ? 'text-slate-400 line-through' : 'text-white',
                    )}>
                      {step.content}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {step.requiredTools && step.requiredTools.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">工具:</span>
                          {step.requiredTools.map((t, i) => (
                            <span key={i} className="inline-flex items-center rounded-md bg-slate-700/50 px-2 py-0.5 text-[11px] text-slate-300 ring-1 ring-slate-600/40">
                              <Wrench className="mr-1 h-3 w-3 text-slate-500" />
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {step.safetyNote && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2">
                        <AlertOctagon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                        <p className="text-[11px] leading-relaxed text-amber-200/90">
                          <span className="font-semibold text-amber-300">安全提示：</span>
                          {step.safetyNote}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/60 px-2.5 py-1.5 text-xs">
                    <Clock className="h-3 w-3 text-slate-500" />
                    <span className="text-slate-400">工时:</span>
                    <span className="font-semibold tabular-nums text-slate-200">{step.duration}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function PartsSection() {
  const totalCost = pmRequiredParts.reduce((s, p) => s + p.quantity * p.unitPrice, 0);
  const inStockCount = pmRequiredParts.filter(p => p.inStock).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/25 to-orange-600/25 ring-1 ring-amber-500/30">
            <Package className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">所需备件清单</h3>
            <p className="text-xs text-slate-400">
              共 {pmRequiredParts.length} 项 · 库存齐套 {inStockCount}/{pmRequiredParts.length} · 总金额
              <span className="ml-1 font-semibold text-amber-300">¥{totalCost.toLocaleString()}</span>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-600">
            <MapPin className="h-3.5 w-3.5" />
            查看库位图
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20">
            <DollarSign className="h-3.5 w-3.5" />
            一键采购缺货
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800/40">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-900/60">
              <tr className="text-left text-xs font-medium uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3.5">备件信息</th>
                <th className="px-5 py-3.5">分类</th>
                <th className="px-5 py-3.5 text-right">需求量</th>
                <th className="px-5 py-3.5 text-right">单价</th>
                <th className="px-5 py-3.5 text-right">小计</th>
                <th className="px-5 py-3.5">库存状态</th>
                <th className="px-5 py-3.5">库位</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {pmRequiredParts.map((p: PMRequiredPart) => (
                <tr key={p.id} className="transition hover:bg-slate-700/20">
                  <td className="px-5 py-4">
                    <div className="font-medium text-white">{p.partName}</div>
                    <div className="mt-0.5 font-mono text-xs text-slate-400">{p.partCode}</div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center rounded-md bg-slate-700/50 px-2 py-0.5 text-xs text-slate-300 ring-1 ring-slate-600/50">
                      <Tag className="mr-1 h-3 w-3 text-slate-500" />
                      {p.category}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="font-semibold tabular-nums text-white">
                      {p.quantity}
                    </span>
                    <span className="ml-1 text-xs text-slate-400">{p.unit}</span>
                  </td>
                  <td className="px-5 py-4 text-right text-slate-300 tabular-nums">¥{p.unitPrice}</td>
                  <td className="px-5 py-4 text-right">
                    <span className="font-semibold tabular-nums text-amber-300">¥{(p.quantity * p.unitPrice).toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-4">
                    {p.inStock ? (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/30">
                        <CheckCircle2 className="h-3 w-3" />
                        库存充足
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-400 ring-1 ring-red-500/30">
                        <AlertTriangle className="h-3 w-3" />
                        待采购
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    {p.stockLocation && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-700/50 px-2 py-1 font-mono text-xs text-slate-300">
                        <MapPin className="h-3 w-3 text-slate-500" />
                        {p.stockLocation}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-900/60">
              <tr>
                <td colSpan={4} className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">备件总金额</td>
                <td className="px-5 py-3 text-right">
                  <span className="text-lg font-bold tabular-nums text-amber-300">¥{totalCost.toLocaleString()}</span>
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

function SafetySection() {
  const mustCount = pmSafetyMeasures.filter(m => m.level === '必须').length;
  const levelStyle: Record<PMSafetyMeasure['level'], string> = {
    '必须': 'bg-red-500/15 text-red-400 ring-red-500/30',
    '推荐': 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    '可选': 'bg-slate-500/15 text-slate-400 ring-slate-500/30',
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500/25 to-rose-600/25 ring-1 ring-red-500/30">
            <Shield className="h-5 w-5 text-red-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">安全措施</h3>
            <p className="text-xs text-slate-400">
              共 {pmSafetyMeasures.length} 条措施 · 其中强制执行
              <span className="ml-1 font-semibold text-red-300">{mustCount}</span> 条
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {pmSafetyMeasures.map((m: PMSafetyMeasure) => (
          <div
            key={m.id}
            className={cn(
              'flex items-start gap-3 rounded-xl border p-4 transition',
              m.level === '必须'
                ? 'border-red-500/20 bg-red-500/5 hover:bg-red-500/10'
                : m.level === '推荐'
                  ? 'border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10'
                  : 'border-slate-700 bg-slate-800/40 hover:bg-slate-800/60',
            )}
          >
            <div className={cn(
              'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-bold text-xs',
              levelStyle[m.level],
              'ring-1',
            )}>
              {m.order}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className={cn(
                  'inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold ring-1',
                  levelStyle[m.level],
                )}>
                  {m.level}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">{m.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HistorySection() {
  const [expanded, setExpanded] = useState<string | null>(pmExecutionHistory[0]?.id ?? null);
  const resultStyle: Record<PMExecutionRecord['result'], string> = {
    '完成': 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
    '部分完成': 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
    '异常': 'bg-red-500/15 text-red-400 ring-red-500/30',
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-indigo-600/25 ring-1 ring-violet-500/30">
            <History className="h-5 w-5 text-violet-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">执行历史记录</h3>
            <p className="text-xs text-slate-400">共 {pmExecutionHistory.length} 次执行记录，追溯追溯维保过程</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {pmExecutionHistory.map((rec: PMExecutionRecord, idx) => {
          const isLast = idx === 0;
          const open = expanded === rec.id;
          return (
            <div
              key={rec.id}
              className={cn(
                'overflow-hidden rounded-xl border transition',
                isLast
                  ? 'border-cyan-500/30 bg-gradient-to-br from-slate-800/80 via-slate-800/50 to-slate-900/50 ring-1 ring-cyan-500/20'
                  : 'border-slate-700 bg-slate-800/40 hover:border-slate-600',
              )}
            >
              <button
                onClick={() => setExpanded(open ? null : rec.id)}
                className="w-full px-5 py-4 text-left transition hover:bg-slate-700/10"
              >
                <div className="flex flex-wrap items-center gap-4">
                  {isLast && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-400 ring-1 ring-cyan-500/30">
                      <Circle className="h-2 w-2 fill-cyan-400" />
                      最近一次
                    </span>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-500" />
                    <span className="font-semibold text-white">{rec.executionDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-xs text-slate-300">{rec.executor}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-xs text-slate-300">{rec.duration}</span>
                  </div>
                  <span className={cn(
                    'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ring-1',
                    resultStyle[rec.result],
                  )}>
                    {rec.result}
                  </span>
                  <div className="ml-auto flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-500">{rec.workOrderCode}</span>
                    {open ? (
                      <ChevronUp className="h-4 w-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    )}
                  </div>
                </div>
              </button>

              {open && (
                <div className="border-t border-slate-700/60 bg-slate-900/40 px-5 py-4">
                  <div className="space-y-3">
                    <div>
                      <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">执行备注</p>
                      <p className="text-sm leading-relaxed text-slate-300">{rec.notes}</p>
                    </div>
                    {rec.replacedParts && rec.replacedParts.length > 0 && (
                      <div>
                        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">更换备件</p>
                        <div className="flex flex-wrap gap-1.5">
                          {rec.replacedParts.map((c, i) => (
                            <span key={i} className="inline-flex items-center rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 font-mono text-xs text-amber-300">
                              <Package className="mr-1 h-3 w-3" />
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function PMDetailPage() {
  const [activeSection, setActiveSection] = useState<'tasks' | 'parts' | 'safety' | 'history'>('tasks');

  const navs: { key: typeof activeSection; label: string; icon: typeof CheckCircle2; count: number }[] = [
    { key: 'tasks', label: '任务步骤', icon: CheckCircle2, count: pmTaskSteps.length },
    { key: 'parts', label: '所需备件', icon: Package, count: pmRequiredParts.length },
    { key: 'safety', label: '安全措施', icon: Shield, count: pmSafetyMeasures.length },
    { key: 'history', label: '执行历史', icon: History, count: pmExecutionHistory.length },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1400px] px-6 py-6">
        <div className="mb-5 flex items-center gap-3">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800">
            <ArrowLeft className="h-3.5 w-3.5" />
            返回PM计划列表
          </button>
          <div className="text-xs text-slate-500">
            <span>PM计划</span>
            <ChevronRight className="mx-1 inline h-3 w-3" />
            <span className="text-slate-300">{pmDetailBasic.code}</span>
            <ChevronRight className="mx-1 inline h-3 w-3" />
            <span className="text-cyan-400">详情页</span>
          </div>
        </div>

        <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-black/20 backdrop-blur">
          <BasicInfoSection />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 px-5 py-3">
            {navs.map(n => {
              const active = activeSection === n.key;
              return (
                <button
                  key={n.key}
                  onClick={() => setActiveSection(n.key)}
                  className={cn(
                    'group relative inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition',
                    active
                      ? 'bg-slate-800 text-cyan-300 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50',
                  )}
                >
                  <n.icon className={cn('h-4 w-4 transition', active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300')} />
                  {n.label}
                  <span className={cn(
                    'rounded-full px-2 py-0.5 text-[10px] font-bold',
                    active ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/30' : 'bg-slate-700/50 text-slate-400',
                  )}>
                    {n.count}
                  </span>
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-6">
            {activeSection === 'tasks' && <TaskStepsSection />}
            {activeSection === 'parts' && <PartsSection />}
            {activeSection === 'safety' && <SafetySection />}
            {activeSection === 'history' && <HistorySection />}
          </div>
        </section>
      </div>
    </div>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

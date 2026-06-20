import { useState } from 'react';
import {
  Clock, Calendar as CalendarIcon, Activity, Gauge, CalendarClock,
  Cpu, Wrench, ChevronRight, User, Users, AlertTriangle, CheckCircle2,
  FileText, ListChecks, Building2, BarChart3, PlayCircle, PauseCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  hourTriggeredPlans, calendarTriggeredPlans, statusTriggeredPlans,
  type PMPlan,
} from '../mocks/pm';

type TabKey = 'hour' | 'calendar' | 'status';

const tabIconMap = {
  hour: Gauge,
  calendar: CalendarClock,
  status: Activity,
};

const statusConfig: Record<PMPlan['status'], { label: string; cls: string; icon: typeof PlayCircle }> = {
  '进行中': { label: '进行中', cls: 'bg-sky-500/15 text-sky-400 ring-sky-500/30', icon: PlayCircle },
  '待执行': { label: '待执行', cls: 'bg-amber-500/15 text-amber-400 ring-amber-500/30', icon: AlertTriangle },
  '已完成': { label: '已完成', cls: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30', icon: CheckCircle2 },
  '已暂停': { label: '已暂停', cls: 'bg-slate-500/15 text-slate-400 ring-slate-500/30', icon: PauseCircle },
};

const priorityConfig: Record<PMPlan['priority'], string> = {
  '高': 'bg-red-500/15 text-red-400 ring-red-500/30',
  '中': 'bg-amber-500/15 text-amber-400 ring-amber-500/30',
  '低': 'bg-slate-500/15 text-slate-400 ring-slate-500/30',
};

function ProgressBar({ progress, priority }: { progress: number; priority: PMPlan['priority'] }) {
  const color =
    priority === '高'
      ? progress >= 90 ? 'from-red-600 to-red-400' : progress >= 70 ? 'from-orange-600 to-amber-400' : 'from-cyan-600 to-sky-400'
      : progress >= 90 ? 'from-amber-600 to-yellow-400' : progress >= 70 ? 'from-sky-600 to-cyan-400' : 'from-emerald-600 to-teal-400';
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">触发进度</span>
        <span className={cn(
          'font-semibold tabular-nums',
          progress >= 90 ? 'text-red-400' : progress >= 70 ? 'text-amber-400' : 'text-emerald-400',
        )}>
          {progress.toFixed(1)}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-700/60">
        <div
          className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-700', color)}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function PMCard({ plan }: { plan: PMPlan }) {
  const StatusIcon = statusConfig[plan.status].icon;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:border-slate-600 hover:shadow-xl">
      <div className={cn(
        'absolute inset-y-0 left-0 w-1',
        plan.priority === '高' ? 'bg-gradient-to-b from-red-500 to-orange-500' :
        plan.priority === '中' ? 'bg-gradient-to-b from-amber-500 to-yellow-500' :
        'bg-gradient-to-b from-slate-500 to-slate-600',
      )} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-slate-700/50 px-2 py-0.5 font-mono text-[11px] text-slate-300 ring-1 ring-slate-600/50">
              {plan.code}
            </span>
            <span className={cn(
              'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ring-1',
              statusConfig[plan.status].cls,
            )}>
              <StatusIcon className="h-3 w-3" />
              {statusConfig[plan.status].label}
            </span>
            <span className={cn(
              'inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold ring-1',
              priorityConfig[plan.priority],
            )}>
              P{plan.priority}
            </span>
          </div>
          <h3 className="mt-3 text-base font-bold text-white transition group-hover:text-cyan-300">
            {plan.name}
          </h3>
        </div>
        <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400 transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-cyan-400">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-700/50 bg-slate-900/50 p-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-sky-600/20 ring-1 ring-cyan-500/30">
          <Wrench className="h-4.5 w-4.5 text-cyan-400" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{plan.equipmentName}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
            <Building2 className="h-3 w-3" />
            <span className="font-mono">{plan.equipmentCode}</span>
            <span className="text-slate-600">·</span>
            <Users className="h-3 w-3" />
            {plan.department}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg border border-slate-700/50 bg-slate-900/40 p-2.5">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Activity className="h-3 w-3" />
            <span>触发条件</span>
          </div>
          <p className="mt-1 font-medium text-slate-200">{plan.triggerCondition}</p>
        </div>
        <div className="rounded-lg border border-slate-700/50 bg-slate-900/40 p-2.5">
          <div className="flex items-center gap-1.5 text-slate-500">
            <Gauge className="h-3 w-3" />
            <span>当前 / 阈值</span>
          </div>
          <p className="mt-1 font-medium tabular-nums text-slate-200">
            <span className={plan.progress >= 90 ? 'text-red-400' : plan.progress >= 70 ? 'text-amber-400' : ''}>
              {plan.currentValue}
            </span>
            <span className="text-slate-500"> / </span>
            {plan.triggerValue}
            {plan.triggerType === '运行小时' && 'h'}
            {plan.triggerType === '日历' && '天'}
            {plan.triggerType === '状态' && (plan.code.includes('PM-S-001') || plan.code.includes('PM-S-003') ? '%' : '°C')}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <ProgressBar progress={plan.progress} priority={plan.priority} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-700/50 pt-4 text-xs">
        <div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <CalendarIcon className="h-3 w-3" />
            <span>上次执行</span>
          </div>
          <p className="mt-1 font-medium text-slate-200">{plan.lastExecutionDate}</p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Clock className="h-3 w-3" />
            <span>
              {plan.triggerType === '日历' ? '下次执行' : '预计触发'}
            </span>
          </div>
          <p className={cn(
            'mt-1 font-semibold',
            plan.progress >= 90 ? 'text-red-400' : plan.progress >= 70 ? 'text-amber-400' : 'text-emerald-400',
          )}>
            {plan.nextTriggerDate}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/50 pt-4">
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-slate-400">
            <User className="h-3.5 w-3.5 text-slate-500" />
            <span>负责人：</span>
            <span className="font-medium text-slate-200">{plan.assignee}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Clock className="h-3.5 w-3.5 text-slate-500" />
            <span>工时：</span>
            <span className="font-medium text-slate-200">{plan.duration}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-700">
            <FileText className="h-3.5 w-3.5" />
            详情
          </button>
          {plan.progress >= 85 && (
            <button className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-400 transition hover:bg-cyan-500/20">
              <ListChecks className="h-3.5 w-3.5" />
              创建工单
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ plans, title, icon: Icon, color }: {
  plans: PMPlan[];
  title: string;
  icon: typeof Gauge;
  color: string;
}) {
  const todo = plans.filter(p => p.status === '待执行').length;
  const doing = plans.filter(p => p.status === '进行中').length;
  const urgent = plans.filter(p => p.progress >= 90 && (p.status === '进行中' || p.status === '待执行')).length;

  return (
    <div className={cn(
      'rounded-2xl border p-5 shadow-lg',
      color,
    )}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-white/80" />
            <h3 className="text-base font-semibold text-white">{title}</h3>
          </div>
          <p className="mt-1 text-xs text-white/60">预防性维护计划</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-white tabular-nums">{plans.length}</p>
          <p className="text-xs text-white/60">计划总数</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-white/5 px-3 py-2.5 text-center backdrop-blur ring-1 ring-white/10">
          <p className="text-xl font-bold text-white tabular-nums">{doing}</p>
          <p className="mt-0.5 text-[10px] text-white/70">进行中</p>
        </div>
        <div className="rounded-lg bg-white/5 px-3 py-2.5 text-center backdrop-blur ring-1 ring-white/10">
          <p className="text-xl font-bold text-white tabular-nums">{todo}</p>
          <p className="mt-0.5 text-[10px] text-white/70">待执行</p>
        </div>
        <div className="rounded-lg bg-red-500/15 px-3 py-2.5 text-center backdrop-blur ring-1 ring-red-400/30">
          <p className="text-xl font-bold text-red-300 tabular-nums">{urgent}</p>
          <p className="mt-0.5 text-[10px] text-red-200/80">即将触发</p>
        </div>
      </div>
    </div>
  );
}

export default function PMPlanPage() {
  const [tab, setTab] = useState<TabKey>('hour');

  const tabs: { key: TabKey; label: string; sub: string; plans: PMPlan[]; summaryColor: string; summaryIcon: typeof Gauge; summaryTitle: string }[] = [
    {
      key: 'hour',
      label: '运行小时触发',
      sub: '基于设备累计运行时长自动触发',
      plans: hourTriggeredPlans,
      summaryColor: 'border-cyan-500/30 bg-gradient-to-br from-cyan-600/25 via-sky-600/20 to-slate-800',
      summaryIcon: Gauge,
      summaryTitle: '运行小时触发计划',
    },
    {
      key: 'calendar',
      label: '日历触发',
      sub: '按固定日期/周期自动触发',
      plans: calendarTriggeredPlans,
      summaryColor: 'border-violet-500/30 bg-gradient-to-br from-violet-600/25 via-purple-600/20 to-slate-800',
      summaryIcon: CalendarClock,
      summaryTitle: '日历触发计划',
    },
    {
      key: 'status',
      label: '状态触发',
      sub: '基于实时监测状态智能触发',
      plans: statusTriggeredPlans,
      summaryColor: 'border-rose-500/30 bg-gradient-to-br from-rose-600/25 via-pink-600/20 to-slate-800',
      summaryIcon: Activity,
      summaryTitle: '状态触发计划',
    },
  ];

  const currentTab = tabs.find(t => t.key === tab)!;
  const totalPlans = hourTriggeredPlans.length + calendarTriggeredPlans.length + statusTriggeredPlans.length;
  const totalUrgent = [...hourTriggeredPlans, ...calendarTriggeredPlans, ...statusTriggeredPlans].filter(p => p.progress >= 90).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20">
                <ListChecks className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">PM预防性维护计划</h1>
                <p className="mt-0.5 text-sm text-slate-400">Preventive Maintenance · 多维度触发 · 智能预警 · 工单联动</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs">
              <BarChart3 className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-slate-400">计划总数：</span>
              <span className="font-bold tabular-nums text-white">{totalPlans}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs">
              <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
              <span className="text-red-300">即将触发：</span>
              <span className="font-bold tabular-nums text-red-400">{totalUrgent}</span>
            </div>
          </div>
        </header>

        <section className="mb-6 grid gap-4 lg:grid-cols-3">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'text-left transition-all',
                tab === t.key ? 'scale-[1.01] ring-2 ring-cyan-400/40 ring-offset-2 ring-offset-slate-950' : 'opacity-90 hover:opacity-100',
              )}
            >
              <SummaryCard
                plans={t.plans}
                title={t.summaryTitle}
                icon={t.summaryIcon}
                color={t.summaryColor}
              />
            </button>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-6 py-4">
            <div className="flex flex-wrap gap-1">
              {tabs.map(t => {
                const active = tab === t.key;
                const Icon = tabIconMap[t.key];
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={cn(
                      'group relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition',
                      active
                        ? 'text-white bg-slate-800 shadow-inner'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50',
                    )}
                  >
                    <Icon className={cn('h-4 w-4 transition', active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300')} />
                    <div className="text-left">
                      <div className={active ? '' : ''}>{t.label}</div>
                      <div className="mt-0.5 text-[10px] font-normal text-slate-500">{t.sub}</div>
                    </div>
                    <span className={cn(
                      'rounded-full px-2 py-0.5 text-[10px] font-bold',
                      active ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/30' : 'bg-slate-700/50 text-slate-400',
                    )}>
                      {t.plans.length}
                    </span>
                    {active && (
                      <span className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="text-xs text-slate-500">
              <span className="mr-2">共 <span className="font-bold text-slate-200 tabular-nums">{currentTab.plans.length}</span> 条计划</span>
            </div>
          </div>

          <div className="p-6">
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {currentTab.plans.map(p => <PMCard key={p.id} plan={p} />)}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

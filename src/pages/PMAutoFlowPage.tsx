import { useState } from 'react';
import {
  ClipboardList, Activity, FilePlus2, PackageCheck, UserCheck, Bell,
  ArrowRight, ChevronDown, ChevronUp, CheckCircle2, Loader2, Clock,
  AlertCircle, Hash, User, Calendar, Info, Sparkles, Workflow,
  FileText, Package, Users, XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { pmFlowNodes, type FlowNode } from '../mocks/pm';

const iconComponentMap: Record<string, typeof ClipboardList> = {
  ClipboardList,
  Activity,
  FilePlus2,
  PackageCheck,
  UserCheck,
  Bell,
};

const statusConfig = {
  done: {
    label: '已完成',
    badgeCls: 'bg-emerald-500/15 text-emerald-400 ring-emerald-500/30',
    borderCls: 'border-emerald-500/40 bg-emerald-500/5',
    iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/30',
    connector: 'from-emerald-500 via-emerald-400 to-cyan-500',
    icon: CheckCircle2,
  },
  active: {
    label: '处理中',
    badgeCls: 'bg-cyan-500/15 text-cyan-400 ring-cyan-500/30',
    borderCls: 'border-cyan-500/50 bg-cyan-500/10',
    iconBg: 'bg-gradient-to-br from-cyan-500 to-sky-600 shadow-cyan-500/40 animate-pulse',
    connector: 'from-cyan-500 via-cyan-400 to-slate-600',
    icon: Loader2,
  },
  pending: {
    label: '待处理',
    badgeCls: 'bg-slate-500/15 text-slate-400 ring-slate-500/30',
    borderCls: 'border-slate-700 bg-slate-800/30',
    iconBg: 'bg-slate-700 ring-1 ring-slate-600',
    connector: 'from-slate-600 to-slate-700',
    icon: Clock,
  },
  error: {
    label: '异常',
    badgeCls: 'bg-red-500/15 text-red-400 ring-red-500/30',
    borderCls: 'border-red-500/40 bg-red-500/5',
    iconBg: 'bg-gradient-to-br from-red-500 to-rose-600 shadow-red-500/30',
    connector: 'from-red-500 to-red-400',
    icon: XCircle,
  },
};

function FlowNodeCard({ node, index, active, onClick }: {
  node: FlowNode; index: number; active: boolean; onClick: () => void;
}) {
  const Icon = iconComponentMap[node.icon] ?? ClipboardList;
  const cfg = statusConfig[node.status];
  const StatusIcon = cfg.icon;
  const isLast = index === pmFlowNodes.length - 1;

  return (
    <div className="group relative flex flex-1 flex-col">
      <div className="relative flex items-center gap-1">
        <button
          onClick={onClick}
          className={cn(
            'relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-all',
            cfg.borderCls,
            node.status === 'active' && 'shadow-xl shadow-cyan-500/10 scale-[1.02] z-10',
            'hover:-translate-y-0.5 hover:shadow-xl',
          )}
        >
          {node.status === 'active' && (
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-transparent to-sky-500/10 pointer-events-none" />
          )}
          {node.status === 'active' && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
            </div>
          )}

          <div className="relative flex flex-col items-center text-center">
            <div className="relative mb-3">
              <div className={cn(
                'flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition-transform group-hover:scale-105',
                cfg.iconBg,
              )}>
                <Icon className={cn(
                  'h-7 w-7',
                  node.status === 'pending' ? 'text-slate-400' : 'text-white',
                  node.status === 'active' && 'animate-spin-slow',
                )} />
              </div>
              <div className={cn(
                'absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-slate-900',
                node.status === 'done' ? 'bg-emerald-500' :
                node.status === 'active' ? 'bg-cyan-500' :
                node.status === 'error' ? 'bg-red-500' : 'bg-slate-600',
              )}>
                {node.status === 'done' ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                ) : node.status === 'active' ? (
                  <Loader2 className="h-3.5 w-3.5 text-white animate-spin" />
                ) : node.status === 'error' ? (
                  <AlertCircle className="h-3.5 w-3.5 text-white" />
                ) : (
                  <span className="text-[11px] font-bold text-white tabular-nums">{index + 1}</span>
                )}
              </div>
            </div>

            <div className="mb-1.5 inline-flex items-center gap-1">
              <span className={cn(
                'inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ring-1',
                cfg.badgeCls,
              )}>
                <StatusIcon className={cn('mr-0.5 h-2.5 w-2.5', node.status === 'active' && 'animate-spin')} />
                {cfg.label}
              </span>
            </div>

            <h4 className={cn(
              'text-sm font-bold leading-tight',
              node.status === 'pending' ? 'text-slate-400' : 'text-white',
            )}>
              {node.title}
            </h4>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 line-clamp-2">
              {node.description}
            </p>

            <div className={cn(
              'mt-3 flex items-center gap-1 text-[11px]',
              active ? 'text-cyan-400' : 'text-slate-600 group-hover:text-slate-400',
            )}>
              <span>展开详情</span>
              {active ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </div>
          </div>
        </button>

        {!isLast && (
          <div className="hidden shrink-0 items-center md:flex">
            <div className="relative mx-1 flex h-1 w-10 lg:w-14 xl:w-16 items-center overflow-hidden rounded-full bg-slate-800">
              <div className={cn(
                'h-full rounded-full transition-all duration-1000',
                node.status === 'done' ? `w-full bg-gradient-to-r ${cfg.connector}` :
                node.status === 'active' ? 'w-1/2 bg-gradient-to-r from-cyan-500 to-slate-600 animate-pulse' :
                'w-0',
              )} />
            </div>
            <ArrowRight className={cn(
              'h-4 w-4 -ml-1',
              node.status === 'done' ? 'text-emerald-400' :
              node.status === 'active' ? 'text-cyan-400 animate-pulse' : 'text-slate-700',
            )} />
          </div>
        )}
      </div>

      {active && (
        <NodeDetail node={node} index={index} />
      )}
    </div>
  );
}

function NodeDetail({ node, index }: { node: FlowNode; index: number }) {
  const cfg = statusConfig[node.status];
  const lines = node.detail.split('\n');
  const detailRows: { label: string; value: string }[] = [];
  lines.forEach(line => {
    const [label, ...valueParts] = line.split('：');
    const value = valueParts.join('：').trim();
    if (label && value) {
      detailRows.push({ label: label.trim(), value });
    }
  });

  return (
    <div className="relative mt-5 animate-fadeIn">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rotate-45 h-4 w-4 border-l border-t border-slate-700 bg-slate-900" />

      <div className={cn(
        'rounded-2xl border-2 p-6 shadow-xl backdrop-blur',
        cfg.borderCls,
        node.status === 'active' && 'ring-2 ring-cyan-500/20 shadow-cyan-500/5',
      )}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              'flex h-11 w-11 items-center justify-center rounded-xl shadow-md',
              cfg.iconBg,
            )}>
              <span className="text-sm font-bold text-white tabular-nums">{index + 1}</span>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">{node.title} · 详细信息</h4>
              <p className="mt-0.5 text-xs text-slate-400">{node.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {node.timestamp && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-500" />
                <span className="text-slate-300 tabular-nums">{node.timestamp}</span>
              </div>
            )}
            {node.operator && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5">
                <User className="h-3.5 w-3.5 text-slate-500" />
                <span className="text-slate-300">{node.operator}</span>
              </div>
            )}
            {node.relatedCode && (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono">
                <Hash className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-cyan-300">{node.relatedCode}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {detailRows.map((row, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-700/60 bg-slate-800/40 p-3.5 transition hover:border-slate-600 hover:bg-slate-800/60"
            >
              <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                <Info className="h-3 w-3" />
                {row.label}
              </p>
              <p className="text-sm font-medium text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                {row.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-slate-700/60 pt-4">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-700">
            <FileText className="h-3.5 w-3.5" />
            查看完整记录
          </button>
          {node.status === 'active' && (
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-500/20 to-sky-500/20 px-3.5 py-2 text-xs font-semibold text-cyan-300 shadow-md shadow-cyan-500/10 transition hover:from-cyan-500/30 hover:to-sky-500/30">
              <Sparkles className="h-3.5 w-3.5" />
              立即处理
            </button>
          )}
          {node.status === 'done' && (
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20">
              <CheckCircle2 className="h-3.5 w-3.5" />
              确认信息正确
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryTimeline() {
  const done = pmFlowNodes.filter(n => n.status === 'done').length;
  const active = pmFlowNodes.filter(n => n.status === 'active').length;
  const pending = pmFlowNodes.filter(n => n.status === 'pending').length;
  const total = pmFlowNodes.length;
  const progress = Math.round(((done + active * 0.5) / total) * 100);

  return (
    <div className="grid gap-4 lg:grid-cols-4">
      <div className="lg:col-span-1 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25">
            <Workflow className="h-4.5 w-4.5 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">流程总览</h3>
            <p className="text-[11px] text-slate-400">PM工单自动生成</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-end justify-between text-xs">
            <span className="text-slate-400">整体进度</span>
            <span className="font-bold text-cyan-300 tabular-nums">{progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-700/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 shadow-lg shadow-cyan-500/20 transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-emerald-500/10 p-2.5 text-center ring-1 ring-emerald-500/20">
            <p className="text-xl font-bold text-emerald-400 tabular-nums">{done}</p>
            <p className="mt-0.5 text-[10px] text-emerald-300/70">已完成</p>
          </div>
          <div className="rounded-lg bg-cyan-500/10 p-2.5 text-center ring-1 ring-cyan-500/20">
            <p className="text-xl font-bold text-cyan-400 tabular-nums">{active}</p>
            <p className="mt-0.5 text-[10px] text-cyan-300/70">进行中</p>
          </div>
          <div className="rounded-lg bg-slate-700/40 p-2.5 text-center ring-1 ring-slate-600/40">
            <p className="text-xl font-bold text-slate-400 tabular-nums">{pending}</p>
            <p className="mt-0.5 text-[10px] text-slate-500">待处理</p>
          </div>
        </div>
      </div>

      {[
        { title: 'PM计划触发', value: 'PM-H-002', sub: '注塑机液压系统检修', icon: ClipboardList, color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30' },
        { title: '即将生成工单', value: 'WO-2026-0619-023', sub: '预计耗时: 12小时', icon: FileText, color: 'from-cyan-500/20 to-sky-500/10 border-cyan-500/30' },
        { title: '派工推荐', value: '李工 (98%)', sub: '技能匹配度最佳', icon: Users, color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30' },
      ].map((c, i) => {
        const Icon = c.icon;
        return (
          <div key={i} className={cn(
            'group rounded-2xl border bg-gradient-to-br p-5 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl',
            c.color,
          )}>
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">{c.title}</p>
              <Icon className="h-4 w-4 text-slate-500 transition group-hover:scale-110 group-hover:text-cyan-400" />
            </div>
            <p className="mt-2 text-base font-bold text-white">{c.value}</p>
            <p className="mt-1 text-xs text-slate-500">{c.sub}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function PMAutoFlowPage() {
  const [activeNode, setActiveNode] = useState<string | null>(pmFlowNodes.find(n => n.status === 'active')?.id ?? pmFlowNodes[0].id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      `}</style>

      <div className="mx-auto max-w-[1700px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25">
                <Sparkles className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">PM自动生成流程看板</h1>
                <p className="mt-0.5 text-sm text-slate-400">
                  Automated PM Workflow · 计划→检测→工单→备件→派工→通知 · 全链路可视化追踪
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs">
              <Bell className="h-3.5 w-3.5 text-cyan-400" />
              <span className="text-slate-300">智能通知：</span>
              <span className="font-bold text-cyan-300">已启用</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-xs">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-slate-300">监测服务：</span>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                正常运行中
              </span>
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 px-3.5 py-2 text-xs font-semibold text-violet-200 shadow-md shadow-violet-500/10 transition hover:from-violet-500/30 hover:to-fuchsia-500/30">
              <Workflow className="h-3.5 w-3.5" />
              查看全部流程
            </button>
          </div>
        </header>

        <section className="mb-8">
          <SummaryTimeline />
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 ring-1 ring-slate-700">
                <Workflow className="h-4.5 w-4.5 text-violet-400" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">PM工单生成流程</h2>
                <p className="text-xs text-slate-400">点击任一节点卡片展开详细信息，实时追踪流程进度</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px]">
              <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/50 px-2.5 py-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-500/30" />
                <span className="text-slate-400">已完成</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/50 px-2.5 py-1">
                <span className="relative h-2.5 w-2.5 rounded-full bg-cyan-500 ring-2 ring-cyan-500/30">
                  <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400 opacity-75" />
                </span>
                <span className="text-slate-400">处理中</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/50 px-2.5 py-1">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600 ring-2 ring-slate-600/30" />
                <span className="text-slate-400">待处理</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-start">
            {pmFlowNodes.map((node, idx) => (
              <FlowNodeCard
                key={node.id}
                node={node}
                index={idx}
                active={activeNode === node.id}
                onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
              />
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-2xl shadow-black/20 backdrop-blur">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-sky-500/20 ring-1 ring-cyan-500/30">
                <Smartphone className="h-4.5 w-4.5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">通知推送排期</h3>
                <p className="text-xs text-slate-400">多渠道消息触达确保关键信息不遗漏</p>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { t: '立即通知', d: '工单创建完成后即时推送', people: '李工、助手小王、注塑车间主任', icon: Bell, when: '08:05', color: 'border-cyan-500/30 bg-cyan-500/5' },
                { t: '执行前1天', d: '维护执行前24小时二次提醒', people: '李工、助手小王', icon: Calendar, when: '2026-06-27 09:00', color: 'border-amber-500/30 bg-amber-500/5' },
                { t: '执行前1小时', d: '执行前60分钟最后确认', people: '李工', icon: Clock, when: '2026-06-28 08:00', color: 'border-emerald-500/30 bg-emerald-500/5' },
                { t: '超时未启动', d: '预定时间后30分钟未启动告警', people: '液压维修组长、EHS部门', icon: AlertCircle, when: '触发式', color: 'border-red-500/30 bg-red-500/5' },
              ].map((n, i) => {
                const NIcon = n.icon;
                return (
                  <div key={i} className={cn(
                    'flex items-center gap-3 rounded-xl border p-3.5 transition hover:bg-slate-800/40',
                    n.color,
                  )}>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/60 ring-1 ring-slate-700">
                      <NIcon className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-white">{n.t}</p>
                        <span className="rounded-md bg-slate-800/60 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-slate-700">{n.when}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">{n.d}</p>
                      <p className="mt-1 text-[11px] text-slate-500">接收人：<span className="text-slate-300">{n.people}</span></p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-2xl shadow-black/20 backdrop-blur">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 ring-1 ring-amber-500/30">
                <Package className="h-4.5 w-4.5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">备件齐套进度</h3>
                <p className="text-xs text-slate-400">5/6 项已锁定 · 1项待采购</p>
              </div>
            </div>

            <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-700/60">
              <div className="h-full w-[83%] rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
            </div>

            <div className="space-y-2">
              {[
                { name: '抗磨液压油 HM46', qty: '220L', s: 'ok' },
                { name: '吸油/压力/回油滤芯', qty: '各1件', s: 'ok' },
                { name: '主油泵密封套件', qty: '1套', s: 'ok' },
                { name: '蓄能器充气阀', qty: '2件', s: 'warn', note: '预计6月22日到货' },
              ].map((p, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-slate-700/60 bg-slate-800/40 px-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-200">{p.name}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">{p.qty}</p>
                    {p.note && <p className="mt-0.5 text-[10px] text-amber-400">⚠ {p.note}</p>}
                  </div>
                  {p.s === 'ok' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Smartphone({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="7" y="2" width="10" height="20" rx="2" ry="2" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </svg>
  );
}

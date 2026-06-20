import { useState } from 'react';
import {
  Home, ClipboardList, QrCode, User, Bell, Search, ChevronRight,
  AlertCircle, CheckCircle2, Clock, MapPin, Calendar, UserCircle,
  Camera, Battery, Wifi, Signal, Smartphone, ScanLine,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';

type TabKey = 'home' | 'task' | 'scan' | 'me';

function StatusBar() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div className="flex h-9 items-center justify-between bg-slate-900 px-6 pt-1">
      <span className="text-[13px] font-semibold text-white">{timeStr}</span>
      <div className="flex items-center gap-1.5">
        <Signal className="h-3.5 w-3.5 text-white" />
        <Wifi className="h-3.5 w-3.5 text-white" />
        <div className="flex items-center">
          <Battery className="h-4 w-5 text-white" />
        </div>
      </div>
    </div>
  );
}

function ProgressRing({ progress, size = 120, strokeWidth = 10, color = '#06b6d4' }: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white tabular-nums">{progress}</span>
        <span className="text-[10px] text-slate-400">完成率%</span>
      </div>
    </div>
  );
}

function TaskCard({ task, onClick }: { task: any; onClick: () => void }) {
  const anomalyCount = task.anomalyPoints || 0;
  const completedPoints = task.completedPoints || 0;
  const totalPoints = task.totalPoints || 0;
  const pct = totalPoints > 0 ? Math.round((completedPoints / totalPoints) * 100) : 0;

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full rounded-2xl border p-4 text-left transition active:scale-[0.98]',
        anomalyCount > 0
          ? 'border-red-500/30 bg-gradient-to-br from-red-500/10 to-slate-800/50'
          : pct >= 100
            ? 'border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-slate-800/50'
            : 'border-slate-700/60 bg-slate-800/40',
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="truncate font-semibold text-white">{task.name}</h4>
            {anomalyCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-400 ring-1 ring-red-500/30">
                <AlertCircle className="h-3 w-3" />
                {anomalyCount}异常
              </span>
            )}
            {pct >= 100 && anomalyCount === 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400 ring-1 ring-emerald-500/30">
                <CheckCircle2 className="h-3 w-3" />
                完成
              </span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{task.location}</span>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
      </div>

      <div className="mb-3 flex items-center gap-3 text-[11px]">
        <div className="inline-flex items-center gap-1 text-slate-400">
          <MapPin className="h-3 w-3 text-cyan-400" />
          <span className="text-slate-300">
            <span className="font-semibold text-white">{completedPoints}</span>
            <span>/{totalPoints}</span>
            <span className="ml-0.5">巡检点</span>
          </span>
        </div>
        <div className="h-3 w-px bg-slate-700" />
        <div className="inline-flex items-center gap-1 text-slate-400">
          <Clock className="h-3 w-3 text-amber-400" />
          <span>{task.timeWindow}</span>
        </div>
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between text-[10px]">
          <span className="text-slate-500">巡检进度</span>
          <span className="font-semibold tabular-nums text-slate-300">{pct}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-700/60">
          <div
            className={cn(
              'h-full rounded-full transition-all',
              anomalyCount > 0
                ? 'bg-gradient-to-r from-red-500 to-orange-500'
                : pct >= 100
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                  : 'bg-gradient-to-r from-cyan-500 to-sky-500',
            )}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </button>
  );
}

function HomeTab() {
  const todayTasks = [
    {
      id: '1',
      name: 'A区机加工车间日常巡检',
      location: '机加工车间 · A区-01~08',
      completedPoints: 12,
      totalPoints: 18,
      anomalyPoints: 1,
      timeWindow: '08:00 - 10:00',
    },
    {
      id: '2',
      name: '注塑设备班前检查',
      location: '注塑车间 · B区全线',
      completedPoints: 15,
      totalPoints: 15,
      anomalyPoints: 0,
      timeWindow: '07:30 - 08:30',
    },
    {
      id: '3',
      name: '动力站周检任务',
      location: '动力站 · 空压/制冷机组',
      completedPoints: 4,
      totalPoints: 20,
      anomalyPoints: 0,
      timeWindow: '14:00 - 16:00',
    },
  ];

  const completed = todayTasks.filter(t => t.completedPoints >= t.totalPoints).length;
  const totalCompleted = todayTasks.reduce((s, t) => s + t.completedPoints, 0);
  const totalPoints = todayTasks.reduce((s, t) => s + t.totalPoints, 0);
  const overallPct = totalPoints > 0 ? Math.round((totalCompleted / totalPoints) * 100) : 0;

  return (
    <div className="space-y-5 px-4 pb-28 pt-4">
      <div className="rounded-3xl bg-gradient-to-br from-cyan-500 via-sky-500 to-blue-600 p-5 shadow-lg shadow-sky-500/20">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-xs font-medium text-cyan-100/80">今日巡检概览</div>
            <div className="mt-0.5 text-[11px] text-cyan-100/70">
              {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
            </div>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
            <Calendar className="h-5 w-5 text-white" />
          </div>
        </div>

        <div className="flex items-center gap-5">
          <ProgressRing progress={overallPct} size={110} strokeWidth={9} color="rgba(255,255,255,0.95)" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-cyan-100/80">任务总数</span>
              <span className="font-bold text-white">{todayTasks.length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-cyan-100/80">已完成</span>
              <span className="font-bold text-white">{completed}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-cyan-100/80">巡检点数</span>
              <span className="font-bold text-white">
                {totalCompleted}/{totalPoints}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-cyan-100/80">异常告警</span>
              <span className="font-bold text-amber-200">
                {todayTasks.reduce((s, t) => s + t.anomalyPoints, 0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {[
          { label: '待执行', value: 1, color: 'bg-slate-800 text-white', icon: Clock, dot: 'bg-amber-400' },
          { label: '执行中', value: 2, color: 'bg-slate-800 text-white', icon: ClipboardList, dot: 'bg-cyan-400' },
          { label: '已完成', value: 1, color: 'bg-slate-800 text-white', icon: CheckCircle2, dot: 'bg-emerald-400' },
          { label: '异常项', value: 1, color: 'bg-slate-800 text-white', icon: AlertCircle, dot: 'bg-red-400' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="relative rounded-2xl border border-slate-700/60 bg-slate-800/50 p-3">
              <span className={cn('absolute right-2.5 top-2.5 h-2 w-2 rounded-full', s.dot)} />
              <Icon className={cn('mb-2 h-5 w-5', s.dot.replace('bg-', 'text-'))} />
              <div className="text-xl font-bold text-white tabular-nums">{s.value}</div>
              <div className="mt-0.5 text-[10px] text-slate-400">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white">今日任务卡片</h3>
          <button className="text-xs font-medium text-cyan-400">全部</button>
        </div>
        <div className="space-y-3">
          {todayTasks.map((t) => (
            <TaskCard key={t.id} task={t} onClick={() => {}} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TaskTab() {
  const tasks = [
    {
      id: '1',
      name: 'A区机加工车间日常巡检',
      location: '机加工车间 · A区全线',
      completedPoints: 12,
      totalPoints: 18,
      anomalyPoints: 1,
      timeWindow: '08:00 - 10:00',
      status: '进行中',
    },
    {
      id: '2',
      name: '注塑设备班前检查',
      location: '注塑车间 · B区-01~06',
      completedPoints: 15,
      totalPoints: 15,
      anomalyPoints: 0,
      timeWindow: '07:30 - 08:30',
      status: '已完成',
    },
    {
      id: '3',
      name: '动力站周检任务',
      location: '动力站 · 空压/制冷机组',
      completedPoints: 4,
      totalPoints: 20,
      anomalyPoints: 0,
      timeWindow: '14:00 - 16:00',
      status: '进行中',
    },
    {
      id: '4',
      name: '涂装线月度深度检查',
      location: '喷涂车间 · 全线设备',
      completedPoints: 0,
      totalPoints: 35,
      anomalyPoints: 0,
      timeWindow: '本周内',
      status: '待执行',
    },
    {
      id: '5',
      name: '检测设备精度校准',
      location: '检测中心 · CMM-564等',
      completedPoints: 0,
      totalPoints: 8,
      anomalyPoints: 0,
      timeWindow: '明日 09:00',
      status: '待执行',
    },
  ];

  const [filter, setFilter] = useState<'all' | 'pending' | 'doing' | 'done'>('all');

  return (
    <div className="px-4 pb-28 pt-4">
      <div className="mb-4 flex items-center gap-2 rounded-2xl border border-slate-700/60 bg-slate-800/50 p-2">
        <Search className="ml-2 h-4 w-4 text-slate-500" />
        <input
          placeholder="搜索任务/车间/设备..."
          className="flex-1 bg-transparent py-1.5 pl-1 text-xs text-white placeholder-slate-500 outline-none"
        />
      </div>

      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {[
          { key: 'all', label: '全部', count: 5 },
          { key: 'pending', label: '待执行', count: 2 },
          { key: 'doing', label: '进行中', count: 2 },
          { key: 'done', label: '已完成', count: 1 },
        ].map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as any)}
              className={cn(
                'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition',
                active
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-800/60 text-slate-400 ring-1 ring-slate-700/60',
              )}
            >
              {f.label}
              <span className={cn('ml-1 rounded-full px-1.5 text-[10px]', active ? 'bg-white/20' : 'bg-slate-700/80 text-slate-300')}>
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {tasks.map((t) => (
          <TaskCard key={t.id} task={t} onClick={() => {}} />
        ))}
      </div>
    </div>
  );
}

function ScanTab() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 pb-28 pt-8">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/20 to-sky-500/20 ring-2 ring-cyan-500/40">
          <QrCode className="h-10 w-10 text-cyan-400" />
        </div>
        <h3 className="text-lg font-bold text-white">扫码巡检</h3>
        <p className="mt-1 text-xs text-slate-400">扫描设备二维码开始巡检任务</p>
      </div>

      <div className="relative mb-8 aspect-square w-[260px] overflow-hidden rounded-3xl border-2 border-slate-700 bg-slate-900">
        <div className="absolute inset-8 overflow-hidden rounded-2xl border-2 border-cyan-400/60">
          <div className="absolute left-0 top-0 h-6 w-6 border-l-4 border-t-4 border-cyan-400" />
          <div className="absolute right-0 top-0 h-6 w-6 border-r-4 border-t-4 border-cyan-400" />
          <div className="absolute bottom-0 left-0 h-6 w-6 border-b-4 border-l-4 border-cyan-400" />
          <div className="absolute bottom-0 right-0 h-6 w-6 border-b-4 border-r-4 border-cyan-400" />
          <div className="absolute inset-x-4 top-0 h-0.5 animate-pulse bg-gradient-to-r from-transparent via-cyan-400 to-transparent" style={{ animation: 'scan 2s ease-in-out infinite' }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/40 to-slate-900/80" />
      </div>

      <div className="grid w-full grid-cols-2 gap-3">
        <button className="flex flex-col items-center gap-2 rounded-2xl border border-slate-700/60 bg-slate-800/50 p-4 transition active:scale-95">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 ring-1 ring-indigo-500/30">
            <Camera className="h-5 w-5 text-indigo-400" />
          </div>
          <span className="text-xs font-medium text-slate-200">拍照记录</span>
        </button>
        <button className="flex flex-col items-center gap-2 rounded-2xl border border-slate-700/60 bg-slate-800/50 p-4 transition active:scale-95">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-500/30">
            <ScanLine className="h-5 w-5 text-emerald-400" />
          </div>
          <span className="text-xs font-medium text-slate-200">手动输入</span>
        </button>
      </div>
    </div>
  );
}

function MeTab() {
  const menuItems = [
    { label: '我的任务', value: '12项进行中', color: 'text-cyan-400' },
    { label: '巡检记录', value: '本月 48 次', color: 'text-emerald-400' },
    { label: '异常上报', value: '本月 3 项', color: 'text-amber-400' },
    { label: '消息通知', value: '5 条未读', color: 'text-rose-400' },
    { label: '工作统计', value: '完成率 92%', color: 'text-sky-400' },
    { label: '设置偏好', value: '', color: 'text-slate-400' },
  ];

  return (
    <div className="px-4 pb-28 pt-4">
      <div className="mb-5 rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-5 shadow-lg shadow-purple-500/20">
        <div className="mb-4 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 ring-2 ring-white/40">
            <UserCircle className="h-10 w-10 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-white">陈师傅</h3>
            <div className="mt-0.5 text-xs text-violet-100/80">
              甲班维修组 · 高级技师
            </div>
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-violet-100 ring-1 ring-white/20">
              <CheckCircle2 className="h-3 w-3" />
              实名认证
            </div>
          </div>
          <button className="rounded-xl bg-white/15 p-2 text-white ring-1 ring-white/20">
            <Bell className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
          <div className="text-center">
            <div className="text-xl font-bold text-white tabular-nums">128</div>
            <div className="mt-0.5 text-[10px] text-violet-100/80">累计巡检</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-white tabular-nums">92</div>
            <div className="mt-0.5 text-[10px] text-violet-100/80">完成率%</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-white tabular-nums">4.9</div>
            <div className="mt-0.5 text-[10px] text-violet-100/80">质量评分</div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-800/40">
        {menuItems.map((item, i) => (
          <button
            key={item.label}
            className={cn(
              'flex w-full items-center justify-between px-4 py-3.5 text-left transition active:bg-slate-700/30',
              i < menuItems.length - 1 && 'border-b border-slate-700/50',
            )}
          >
            <span className="text-sm font-medium text-white">{item.label}</span>
            <div className="flex items-center gap-2">
              <span className={cn('text-xs', item.color || 'text-slate-400')}>{item.value}</span>
              <ChevronRight className="h-4 w-4 text-slate-500" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function BottomTabBar({ active, onChange }: { active: TabKey; onChange: (k: TabKey) => void }) {
  const tabs: { key: TabKey; label: string; icon: typeof Home }[] = [
    { key: 'home', label: '首页', icon: Home },
    { key: 'task', label: '任务', icon: ClipboardList },
    { key: 'scan', label: '扫码', icon: QrCode },
    { key: 'me', label: '我的', icon: User },
  ];

  return (
    <div className="absolute inset-x-0 bottom-0 border-t border-slate-800 bg-slate-900/95 backdrop-blur">
      <div className="relative flex h-16 items-end justify-around pb-2 pt-1">
        {tabs.map((t) => {
          const isActive = active === t.key;
          const isScan = t.key === 'scan';
          const Icon = t.icon;

          if (isScan) {
            return (
              <button
                key={t.key}
                onClick={() => onChange(t.key)}
                className="-mt-8 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-lg shadow-cyan-500/40 ring-4 ring-slate-900 transition active:scale-95"
              >
                <Icon className="h-6 w-6" />
              </button>
            );
          }

          return (
            <button
              key={t.key}
              onClick={() => onChange(t.key)}
              className={cn(
                'flex min-w-[60px] flex-col items-center gap-0.5 py-1 transition',
                isActive ? 'text-cyan-400' : 'text-slate-500',
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{t.label}</span>
              {isActive && <span className="mt-0.5 h-1 w-4 rounded-full bg-cyan-400" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function MobileInspectionPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');

  return (
    <div className="min-h-screen bg-slate-950 py-8">
      <div className="mx-auto max-w-[1600px] px-6">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 shadow-lg shadow-sky-500/20">
              <Smartphone className="h-5.5 w-5.5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">移动端巡检占位</h1>
              <p className="mt-0.5 text-sm text-slate-400">Mobile Inspection · 现场巡检 · 扫码录入 · 实时上报</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 ring-1 ring-emerald-500/30">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-emerald-400">设备在线</span>
            </div>
            <span>分辨率 390 × 844 (iPhone 14 Pro)</span>
          </div>
        </header>

        <div className="flex justify-center">
          <div className="relative">
            <div className="relative rounded-[3.5rem] bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 p-3 shadow-2xl shadow-black/60 ring-1 ring-slate-500/30">
              <div className="absolute left-1/2 top-3 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-slate-900" />
              <div className="relative overflow-hidden rounded-[2.8rem] bg-slate-900" style={{ width: 390, height: 844 }}>
                <StatusBar />
                <div className="relative h-[calc(100%-36px)] overflow-y-auto bg-slate-950">
                  {activeTab === 'home' && <HomeTab />}
                  {activeTab === 'task' && <TaskTab />}
                  {activeTab === 'scan' && <ScanTab />}
                  {activeTab === 'me' && <MeTab />}
                  <BottomTabBar active={activeTab} onChange={setActiveTab} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(calc(100% - 4px)); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

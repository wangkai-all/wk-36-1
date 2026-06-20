import { useMemo, useState } from 'react';
import {
  Gauge, Activity, Wrench, AlertTriangle, TrendingUp, TrendingDown,
  BarChart3, Calendar as CalendarIcon, Target, Zap, Shield, Timer,
} from 'lucide-react';
import {
  RadialBarChart, RadialBar, ResponsiveContainer, Tooltip,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell,
  LineChart, Line, Area, AreaChart, ComposedChart,
} from 'recharts';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';

function generateOEEKPIs() {
  const avgOEE = mockData.equipments.reduce((s, e) => s + e.oee, 0) / mockData.equipments.length;
  const avgAvail = mockData.equipments.reduce((s, e) => s + e.availability, 0) / mockData.equipments.length;
  const avgPerf = mockData.equipments.reduce((s, e) => s + e.performance, 0) / mockData.equipments.length;
  const avgQual = mockData.equipments.reduce((s, e) => s + e.quality, 0) / mockData.equipments.length;
  return {
    oee: parseFloat(avgOEE.toFixed(1)),
    availability: parseFloat(avgAvail.toFixed(1)),
    performance: parseFloat(avgPerf.toFixed(1)),
    quality: parseFloat(avgQual.toFixed(1)),
    oeeTrend: 2.3,
    availTrend: 1.1,
    perfTrend: 0.8,
    qualTrend: 0.3,
  };
}

function generateMTBFRanking() {
  return mockData.equipments
    .slice()
    .sort((a, b) => b.oee - a.oee)
    .slice(0, 8)
    .map((eq, i) => ({
      name: eq.code,
      fullName: eq.name,
      mtbf: Math.round(120 + i * 35 + Math.random() * 50),
      downtime: Math.round(8 + i * 2 + Math.random() * 10),
      oee: eq.oee,
    }));
}

function generateMTTRData() {
  const categories = ['机械故障', '电气故障', '液压故障', '气动故障', '传感器', '润滑系统'];
  return categories.map((c, i) => {
    const base = [2, 3, 4, 5, 1.5, 2.5][i];
    const samples = Array.from({ length: 12 }, () => parseFloat((base + Math.random() * base * 1.5).toFixed(1)));
    samples.sort((a, b) => a - b);
    return {
      category: c,
      min: samples[0],
      q1: samples[2],
      median: samples[5],
      q3: samples[8],
      max: samples[11],
      mean: parseFloat((samples.reduce((a, b) => a + b, 0) / samples.length).toFixed(1)),
    };
  });
}

function generateFaultPareto() {
  const faults = [
    { name: '轴承磨损', count: 45 },
    { name: '电气老化', count: 32 },
    { name: '液压泄漏', count: 28 },
    { name: '传感器失灵', count: 19 },
    { name: '传动故障', count: 15 },
    { name: '润滑不足', count: 12 },
    { name: '其他原因', count: 9 },
  ];
  const total = faults.reduce((s, f) => s + f.count, 0);
  let cum = 0;
  return faults.map((f) => {
    cum += f.count;
    return {
      ...f,
      percentage: parseFloat(((f.count / total) * 100).toFixed(1)),
      cumulative: parseFloat(((cum / total) * 100).toFixed(1)),
    };
  });
}

function generate30DayCalendar() {
  const data: Array<{ date: string; day: number; week: number; oee: number; weekday: number }> = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const day = d.getDate();
    const weekday = d.getDay();
    const week = Math.ceil((day + new Date(d.getFullYear(), d.getMonth(), 1).getDay()) / 7);
    const oee = parseFloat((70 + Math.random() * 28).toFixed(1));
    data.push({
      date: d.toISOString().split('T')[0],
      day,
      week,
      oee,
      weekday,
    });
  }
  return data;
}

function getHeatmapColor(oee: number): string {
  if (oee >= 90) return 'bg-emerald-500';
  if (oee >= 80) return 'bg-emerald-400';
  if (oee >= 70) return 'bg-lime-400';
  if (oee >= 60) return 'bg-amber-400';
  if (oee >= 50) return 'bg-orange-400';
  return 'bg-red-500';
}

const PARETO_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#06b6d4'];

function GaugeChart({ value, label, color, icon: Icon, trend }: {
  value: number;
  label: string;
  color: string;
  icon: typeof Gauge;
  trend: number;
}) {
  const data = [{ name: label, value, fill: color }];
  const isPositive = trend > 0;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
      <div className={cn('absolute inset-x-0 top-0 h-1', {
        'bg-gradient-to-r from-emerald-500 to-teal-400': color.startsWith('#10') || color === '#22c55e',
        'bg-gradient-to-r from-cyan-500 to-sky-500': color === '#06b6d4',
        'bg-gradient-to-r from-amber-500 to-orange-500': color === '#f59e0b',
        'bg-gradient-to-r from-violet-500 to-purple-500': color === '#8b5cf6',
      })} />

      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</p>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-white tabular-nums">{value}</span>
            <span className="text-sm text-slate-400">%</span>
          </div>
        </div>
        <div className={cn(
          'flex h-11 w-11 items-center justify-center rounded-xl ring-1',
          {
            'bg-emerald-500/15 ring-emerald-500/30': color === '#22c55e',
            'bg-cyan-500/15 ring-cyan-500/30': color === '#06b6d4',
            'bg-amber-500/15 ring-amber-500/30': color === '#f59e0b',
            'bg-violet-500/15 ring-violet-500/30': color === '#8b5cf6',
          },
        )}>
          <Icon className={cn('h-5 w-5', {
            'text-emerald-400': color === '#22c55e',
            'text-cyan-400': color === '#06b6d4',
            'text-amber-400': color === '#f59e0b',
            'text-violet-400': color === '#8b5cf6',
          })} />
        </div>
      </div>

      <div className="h-28 -mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="100%"
            innerRadius="80%"
            outerRadius="140%"
            barSize={14}
            data={data}
            startAngle={180}
            endAngle={0}
          >
            <RadialBar
              background={{ fill: '#334155' }}
              dataKey="value"
              cornerRadius={10}
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>

      <div className="-mt-1 flex items-center gap-1.5 text-xs">
        {isPositive ? (
          <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
        ) : (
          <TrendingDown className="h-3.5 w-3.5 text-red-400" />
        )}
        <span className={cn('font-semibold tabular-nums', isPositive ? 'text-emerald-400' : 'text-red-400')}>
          {isPositive ? '+' : ''}{trend}%
        </span>
        <span className="text-slate-500">较上周</span>
        <span className="ml-auto text-slate-500">
          目标 {label === 'OEE' ? '85' : '95'}%
        </span>
      </div>
    </div>
  );
}

function RadarChartSection() {
  const data = useMemo(() => {
    return mockData.equipments.slice(0, 5).map((eq) => ({
      subject: eq.code,
      可用率: eq.availability,
      表现率: eq.performance,
      质量率: eq.quality,
      fullMark: 100,
    }));
  }, []);

  return (
    <div className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 ring-1 ring-violet-500/30">
          <Target className="h-4.5 w-4.5 text-violet-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">三率分布雷达</h3>
          <p className="text-xs text-slate-400">Top 5 设备可用率/表现率/质量率对比</p>
        </div>
      </div>
      <div className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
            <PolarGrid stroke="#334155" strokeWidth={1} />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <PolarRadiusAxis
              domain={[0, 100]}
              tick={{ fill: '#64748b', fontSize: 10 }}
              axisLine={false}
              tickCount={5}
            />
            <Radar
              name="可用率"
              dataKey="可用率"
              stroke="#06b6d4"
              fill="#06b6d4"
              fillOpacity={0.25}
              strokeWidth={2}
            />
            <Radar
              name="表现率"
              dataKey="表现率"
              stroke="#f59e0b"
              fill="#f59e0b"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Radar
              name="质量率"
              dataKey="质量率"
              stroke="#22c55e"
              fill="#22c55e"
              fillOpacity={0.15}
              strokeWidth={2}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 10 }}
              iconType="circle"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(v: number) => [`${v}%`]}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function HeatmapCalendar() {
  const data = useMemo(() => generate30DayCalendar(), []);
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const maxWeek = Math.max(...data.map((d) => d.week));

  const getCellData = (week: number, weekday: number) => {
    return data.find((d) => d.week === week && d.weekday === weekday);
  };

  const avgOEE = parseFloat((data.reduce((s, d) => s + d.oee, 0) / data.length).toFixed(1));
  const aboveTarget = data.filter((d) => d.oee >= 85).length;

  return (
    <div className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 ring-1 ring-sky-500/30">
            <CalendarIcon className="h-4.5 w-4.5 text-sky-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">30 日 OEE 热力日历</h3>
            <p className="text-xs text-slate-400">
              日均 OEE {avgOEE}% · 达标 {aboveTarget}/{data.length} 天 (≥85%)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span className="text-slate-400">低</span>
          <div className="flex items-center gap-1">
            {['bg-red-500', 'bg-orange-400', 'bg-amber-400', 'bg-lime-400', 'bg-emerald-400', 'bg-emerald-500'].map((c, i) => (
              <div
                key={i}
                className={cn('h-4 w-6 rounded first:rounded-l last:rounded-r', c)}
              />
            ))}
          </div>
          <span className="text-slate-400">高</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="mb-2 flex gap-1 pl-10">
            {weekDays.map((w) => (
              <div
                key={w}
                className="w-9 text-center text-[10px] font-medium text-slate-500"
              >
                {w}
              </div>
            ))}
          </div>
          <div className="space-y-1">
            {Array.from({ length: maxWeek }, (_, wi) => (
              <div key={wi} className="flex items-center gap-1">
                <div className="w-10 pr-2 text-right text-[10px] text-slate-500">
                  第{wi + 1}周
                </div>
                {weekDays.map((_, dayIdx) => {
                  const cell = getCellData(wi + 1, dayIdx);
                  return (
                    <div
                      key={dayIdx}
                      className={cn(
                        'group relative h-9 w-9 rounded-md transition',
                        cell ? getHeatmapColor(cell.oee) : 'bg-slate-800/30',
                        cell && 'cursor-pointer hover:scale-110 hover:shadow-lg',
                      )}
                    >
                      {cell && (
                        <>
                          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white/90">
                            {cell.day}
                          </div>
                          <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[10px] text-white shadow-lg ring-1 ring-slate-700 group-hover:block">
                            {cell.date} OEE {cell.oee}%
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MTBFRanking() {
  const data = useMemo(() => generateMTBFRanking(), []);

  return (
    <div className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-500/30">
          <Zap className="h-4.5 w-4.5 text-emerald-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">MTBF 可靠性排名</h3>
          <p className="text-xs text-slate-400">平均无故障工作时间 · 小时</p>
        </div>
      </div>

      <div className="space-y-2.5">
        {data.map((item, i) => {
          const maxMtbf = Math.max(...data.map((d) => d.mtbf));
          const pct = Math.round((item.mtbf / maxMtbf) * 100);
          return (
            <div key={item.name} className="group">
              <div className="mb-1 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold',
                    i === 0 ? 'bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-900' :
                    i === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-slate-800' :
                    i === 2 ? 'bg-gradient-to-br from-amber-700 to-orange-700 text-white' :
                    'bg-slate-700 text-slate-400',
                  )}>
                    {i + 1}
                  </span>
                  <span className="font-mono font-semibold text-white">{item.name}</span>
                  <span className="text-slate-500 truncate max-w-[140px]">{item.fullName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-500">停机 {item.downtime}h</span>
                  <span className="font-bold tabular-nums text-emerald-400">{item.mtbf}h</span>
                </div>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-700/60">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-700',
                    i === 0 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' :
                    i === 1 ? 'bg-gradient-to-r from-cyan-500 to-sky-500' :
                    i === 2 ? 'bg-gradient-to-r from-sky-600 to-blue-500' :
                    'bg-gradient-to-r from-slate-500 to-slate-400',
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MTTRBoxPlot() {
  const data = useMemo(() => generateMTTRData(), []);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const chartWidth = 600;
  const chartHeight = 300;
  const marginLeft = 50;
  const marginRight = 20;
  const marginTop = 20;
  const marginBottom = 50;
  const innerWidth = chartWidth - marginLeft - marginRight;
  const innerHeight = chartHeight - marginTop - marginBottom;

  const maxVal = Math.max(...data.map((d) => d.max)) * 1.1;
  const minVal = 0;
  const range = maxVal - minVal;

  const yTicks = 5;
  const yTickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    parseFloat(((range * i) / yTicks + minVal).toFixed(1)),
  );

  const yScale = (val: number) => {
    return innerHeight - ((val - minVal) / range) * innerHeight + marginTop;
  };

  const boxWidth = (innerWidth / data.length) * 0.55;
  const step = innerWidth / data.length;

  return (
    <div className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/15 ring-1 ring-orange-500/30">
          <Timer className="h-4.5 w-4.5 text-orange-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-white">MTTR 修复时长分布</h3>
          <p className="text-xs text-slate-400">平均修复时间 · 小时 · 按故障类型</p>
        </div>
      </div>
      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full"
          style={{ maxHeight: 340 }}
          preserveAspectRatio="xMidYMid meet"
        >
          {yTickValues.map((t, i) => (
            <g key={i}>
              <line
                x1={marginLeft}
                x2={chartWidth - marginRight}
                y1={yScale(t)}
                y2={yScale(t)}
                stroke="#334155"
                strokeDasharray="3 3"
              />
              <text
                x={marginLeft - 8}
                y={yScale(t) + 4}
                fill="#64748b"
                fontSize={10}
                textAnchor="end"
                fontFamily="monospace"
              >
                {t}
              </text>
            </g>
          ))}
          <text
            x={12}
            y={marginTop + innerHeight / 2}
            fill="#64748b"
            fontSize={11}
            transform={`rotate(-90, 12, ${marginTop + innerHeight / 2})`}
            textAnchor="middle"
          >
            小时
          </text>

          {data.map((d, i) => {
            const cx = marginLeft + step * (i + 0.5);
            const boxX = cx - boxWidth / 2;
            const boxTop = yScale(d.q3);
            const boxBottom = yScale(d.q1);
            const boxHeight = Math.max(2, boxBottom - boxTop);
            const isHovered = hoveredIdx === i;

            return (
              <g
                key={d.category}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ cursor: 'pointer' }}
              >
                <line
                  x1={cx}
                  x2={cx}
                  y1={yScale(d.max)}
                  y2={boxTop}
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                />
                <line
                  x1={cx}
                  x2={cx}
                  y1={boxBottom}
                  y2={yScale(d.min)}
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                />
                <line
                  x1={cx - boxWidth * 0.3}
                  x2={cx + boxWidth * 0.3}
                  y1={yScale(d.max)}
                  y2={yScale(d.max)}
                  stroke="#f59e0b"
                  strokeWidth={2}
                />
                <line
                  x1={cx - boxWidth * 0.3}
                  x2={cx + boxWidth * 0.3}
                  y1={yScale(d.min)}
                  y2={yScale(d.min)}
                  stroke="#f59e0b"
                  strokeWidth={2}
                />

                <rect
                  x={boxX}
                  y={boxTop}
                  width={boxWidth}
                  height={boxHeight}
                  fill="#f59e0b"
                  fillOpacity={isHovered ? 0.45 : 0.25}
                  stroke="#f59e0b"
                  strokeWidth={2}
                  rx={3}
                />

                <line
                  x1={boxX}
                  x2={boxX + boxWidth}
                  y1={yScale(d.median)}
                  y2={yScale(d.median)}
                  stroke="#fff"
                  strokeWidth={2.5}
                  rx={1}
                />

                <circle
                  cx={cx}
                  cy={yScale(d.mean)}
                  r={4}
                  fill="#f59e0b"
                  stroke="#fff"
                  strokeWidth={1.5}
                />

                <text
                  x={cx}
                  y={chartHeight - marginBottom + 20}
                  fill="#94a3b8"
                  fontSize={11}
                  textAnchor="middle"
                >
                  {d.category}
                </text>

                {isHovered && (
                  <g pointerEvents="none">
                    <rect
                      x={cx - 65}
                      y={yScale(d.max) - 110}
                      width={130}
                      height={96}
                      fill="#0f172a"
                      stroke="#334155"
                      rx={8}
                      ry={8}
                    />
                    <text x={cx - 55} y={yScale(d.max) - 92} fill="#94a3b8" fontSize={10}>
                      最小值
                    </text>
                    <text x={cx + 55} y={yScale(d.max) - 92} fill="#fff" fontSize={10} textAnchor="end" fontFamily="monospace">
                      {d.min} h
                    </text>
                    <text x={cx - 55} y={yScale(d.max) - 76} fill="#94a3b8" fontSize={10}>
                      Q1(25%)
                    </text>
                    <text x={cx + 55} y={yScale(d.max) - 76} fill="#fff" fontSize={10} textAnchor="end" fontFamily="monospace">
                      {d.q1} h
                    </text>
                    <text x={cx - 55} y={yScale(d.max) - 60} fill="#fbbf24" fontSize={10}>
                      中位数
                    </text>
                    <text x={cx + 55} y={yScale(d.max) - 60} fill="#fbbf24" fontSize={10} fontWeight="bold" textAnchor="end" fontFamily="monospace">
                      {d.median} h
                    </text>
                    <text x={cx - 55} y={yScale(d.max) - 44} fill="#94a3b8" fontSize={10}>
                      Q3(75%)
                    </text>
                    <text x={cx + 55} y={yScale(d.max) - 44} fill="#fff" fontSize={10} textAnchor="end" fontFamily="monospace">
                      {d.q3} h
                    </text>
                    <text x={cx - 55} y={yScale(d.max) - 28} fill="#94a3b8" fontSize={10}>
                      最大值
                    </text>
                    <text x={cx + 55} y={yScale(d.max) - 28} fill="#fff" fontSize={10} textAnchor="end" fontFamily="monospace">
                      {d.max} h
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function FaultPareto() {
  const data = useMemo(() => generateFaultPareto(), []);

  return (
    <div className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/60 p-5 shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/15 ring-1 ring-red-500/30">
            <AlertTriangle className="h-4.5 w-4.5 text-red-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">故障帕累托分析</h3>
            <p className="text-xs text-slate-400">故障频次 & 累计占比 · 识别 80/20 关键问题</p>
          </div>
        </div>
      </div>
      <div className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: '#334155' }}
              interval={0}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              label={{ value: '次数', angle: -90, position: 'insideLeft', fill: '#64748b', fontSize: 11 }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 100]}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
              label={{ value: '累计%', angle: 90, position: 'insideRight', fill: '#64748b', fontSize: 11 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: 8,
                fontSize: 12,
              }}
              formatter={(value: number | string, name: string) => {
                if (name === 'count') return [`${value} 次`, '故障次数'];
                if (name === 'cumulative') return [`${value}%`, '累计占比'];
                if (name === 'percentage') return [`${value}%`, '占比'];
                return [value, name];
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
              iconType="circle"
              formatter={(value) => {
                if (value === 'count') return '故障次数';
                if (value === 'cumulative') return '累计占比';
                return value;
              }}
            />
            <Bar
              yAxisId="left"
              dataKey="count"
              name="count"
              radius={[6, 6, 0, 0]}
              barSize={36}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={PARETO_COLORS[i % PARETO_COLORS.length]} />
              ))}
            </Bar>
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="cumulative"
              name="cumulative"
              stroke="#f59e0b"
              strokeWidth={3}
              dot={{ fill: '#f59e0b', r: 4, strokeWidth: 2, stroke: '#0f172a' }}
              activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2, fill: '#0f172a' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function OEEBoardPage() {
  const kpis = useMemo(() => generateOEEKPIs(), []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/20">
                <BarChart3 className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">效能综合看板</h1>
                <p className="mt-0.5 text-sm text-slate-400">Efficiency Board · OEE · KPI · 多维度分析</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              <span>实时数据</span>
            </div>
            <div>更新时间：{new Date().toLocaleString('zh-CN')}</div>
          </div>
        </header>

        <section className="mb-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <GaugeChart
            value={kpis.oee}
            label="OEE"
            color="#8b5cf6"
            icon={Gauge}
            trend={kpis.oeeTrend}
          />
          <GaugeChart
            value={kpis.availability}
            label="可用率"
            color="#06b6d4"
            icon={Shield}
            trend={kpis.availTrend}
          />
          <GaugeChart
            value={kpis.performance}
            label="表现率"
            color="#f59e0b"
            icon={TrendingUp}
            trend={kpis.perfTrend}
          />
          <GaugeChart
            value={kpis.quality}
            label="质量率"
            color="#22c55e"
            icon={Target}
            trend={kpis.qualTrend}
          />
        </section>

        <section className="mb-6 grid gap-6 xl:grid-cols-2">
          <RadarChartSection />
          <HeatmapCalendar />
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <MTBFRanking />
          <MTTRBoxPlot />
          <FaultPareto />
        </section>
      </div>
    </div>
  );
}

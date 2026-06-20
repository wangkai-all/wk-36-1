import { useState, useMemo } from 'react';
import {
  Package, FilePlus, ArrowLeftRight, BarChart3,
  Search, Plus, QrCode, ChevronDown, ChevronRight,
  CheckCircle2, AlertTriangle, X, Building2, Wrench,
  Calendar, DollarSign, MapPin, TrendingUp, Filter,
  Info, Layers3, User, Clock, ArrowUpDown,
  XCircle, RefreshCw, Download, PieChart as PieChartIcon,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, Cell, PieChart, Pie,
} from 'recharts';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';
import { format, parseISO } from 'date-fns';

type TabKey = 'apply' | 'return' | 'cost';
type CostDim = 'equipment' | 'department' | 'workorder';

const depts = ['机加工车间', '注塑车间', '装配车间', '喷涂车间', '动力站', '检测中心'];

const fmtCur = (v: number) => new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }).format(v);

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

export default function SpareFlowPage() {
  const [tab, setTab] = useState<TabKey>('apply');
  const [showAlt, setShowAlt] = useState<string | null>(null);
  const [costDim, setCostDim] = useState<CostDim>('equipment');
  const [scanInput, setScanInput] = useState('');
  const [selLot, setSelLot] = useState<Record<string, string>>({});
  const [woFilter, setWoFilter] = useState<string>('');

  const parts = useMemo(() => mockData.spareParts.slice(0, 20), []);
  const workOrders = useMemo(() => mockData.workOrders.filter(w => w.status !== 'CANCELLED'), []);
  const equipments = useMemo(() => mockData.equipments.slice(0, 10), []);
  const inventory = useMemo(() => mockData.inventories, []);

  const applyItems = useMemo(() => {
    return parts.slice(0, 8).map((p, i) => {
      const inv = inventory.find(inv => inv.partId === p.id);
      const reqQty = [2, 4, 1, 3, 6, 2, 1, 5][i];
      const avail = inv?.availableQuantity ?? p.availableStock;
      const wo = workOrders[i % workOrders.length];
      return {
        ...p, part: p, reqQty, avail,
        stockOk: avail >= reqQty,
        workOrder: wo,
        selected: i < 3,
        applyQty: reqQty,
        altParts: avail < reqQty ? parts.slice(i + 1, i + 4) : [],
      };
    });
  }, [parts, inventory, workOrders]);

  const returnItems = useMemo(() => {
    return parts.slice(8, 16).map((p, i) => ({
      ...p, part: p,
      returnQty: [2, 1, 3, 2, 1, 4, 2, 1][i],
      reason: ['未使用', '规格不符', '质量问题', '多领退库', '修旧利废', '项目取消', '变更替换', '超期退回'][i],
      returnDate: format(new Date(Date.now() - i * 86400000), 'yyyy-MM-dd'),
      status: ['待审核', '已入库', '待审核', '已入库', '质检中', '待审核', '已入库', '已入库'][i],
      operator: ['张工', '李工', '王工', '赵工', '刘工', '陈工', '周工', '吴工'][i],
      workOrderCode: workOrders[i % workOrders.length]?.code,
      lots: [`LOT${1000 + i}A`, `LOT${1000 + i}B`],
    }));
  }, [parts, workOrders]);

  const costData = useMemo(() => {
    if (costDim === 'equipment') {
      return equipments.map((eq, i) => ({
        name: eq.code,
        fullName: eq.name,
        备件成本: Math.round([12000, 28000, 8500, 45000, 15000, 32000, 6800, 22000, 9500, 55000][i]),
        人工成本: Math.round([4500, 9800, 3200, 15000, 5600, 11000, 2800, 7600, 3500, 18000][i]),
        外协成本: Math.round([2000, 5000, 1500, 8000, 3000, 6000, 1000, 4000, 1800, 10000][i]),
      }));
    }
    if (costDim === 'department') {
      return depts.map((d, i) => ({
        name: d,
        fullName: d,
        备件成本: Math.round([85000, 120000, 45000, 35000, 28000, 18000][i]),
        人工成本: Math.round([32000, 45000, 18000, 15000, 22000, 8000][i]),
        外协成本: Math.round([15000, 25000, 8000, 5000, 12000, 3000][i]),
      }));
    }
    return workOrders.slice(0, 8).map((wo, i) => ({
      name: wo.code,
      fullName: wo.title,
      备件成本: Math.round([15000, 32000, 8000, 45000, 22000, 12000, 58000, 28000][i]),
      人工成本: Math.round([5000, 11000, 3000, 16000, 7500, 4200, 19000, 9500][i]),
      外协成本: Math.round([2000, 6000, 1500, 8000, 3500, 2000, 10000, 4000][i]),
    }));
  }, [costDim, equipments, workOrders]);

  const costSummary = useMemo(() => {
    const pc = costData.reduce((s, d) => s + d.备件成本, 0);
    const lc = costData.reduce((s, d) => s + d.人工成本, 0);
    const oc = costData.reduce((s, d) => s + d.外协成本, 0);
    return { pc, lc, oc, total: pc + lc + oc };
  }, [costData]);

  const pieData = useMemo(() => [
    { name: '备件成本', value: costSummary.pc, color: '#6366f1' },
    { name: '人工成本', value: costSummary.lc, color: '#10b981' },
    { name: '外协成本', value: costSummary.oc, color: '#f59e0b' },
  ], [costSummary]);

  const renderTabs = () => (
    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
      {[
        { k: 'apply' as TabKey, l: '领用申请', i: FilePlus, c: applyItems.length },
        { k: 'return' as TabKey, l: '退库处理', i: ArrowLeftRight, c: returnItems.length },
        { k: 'cost' as TabKey, l: '成本归集', i: BarChart3, c: costData.length },
      ].map(t => {
        const TI = t.i;
        return (
          <button key={t.k} onClick={() => setTab(t.k)}
            className={cn('relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition whitespace-nowrap',
              tab === t.k ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/30' : 'text-slate-600 hover:bg-slate-50')}>
            <TI className="w-4 h-4" />{t.l}
            <span className={cn('px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums',
              tab === t.k ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600')}>{t.c}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-[1700px] px-6 py-6">
        <header className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">备件流转一体化</h1>
                <p className="mt-0.5 text-sm text-slate-500">Spare Parts Flow · 领用 · 退库 · 成本全流程管理</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition">
                <Download className="w-4 h-4" />导出数据
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/30 hover:shadow-lg transition">
                <Plus className="w-4 h-4" />新建流程
              </button>
            </div>
          </div>
          {renderTabs()}
        </header>

        {tab === 'apply' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input placeholder="搜索备件名称/编码/规格..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400" />
              </div>
              <div className="relative min-w-[200px]">
                <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select value={woFilter} onChange={e => setWoFilter(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none cursor-pointer">
                  <option value="">关联工单（全部）</option>
                  {workOrders.map(w => <option key={w.id} value={w.id}>{w.code} · {w.title.slice(0, 12)}</option>)}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white">
                <Filter className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">筛选</span>
              </div>
              <div className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 border border-indigo-200">
                <Info className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-semibold text-indigo-700">库存校验已启用</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {[{ l: '待申请', v: applyItems.filter(a => a.selected && a.stockOk).length, c: 'text-indigo-600', i: FilePlus, b: 'bg-indigo-100' },
                { l: '库存充足', v: applyItems.filter(a => a.stockOk).length, c: 'text-emerald-600', i: CheckCircle2, b: 'bg-emerald-100' },
                { l: '库存不足', v: applyItems.filter(a => !a.stockOk).length, c: 'text-amber-600', i: AlertTriangle, b: 'bg-amber-100' },
                { l: '申请总额', v: `¥${(applyItems.reduce((s, a) => s + a.unitPrice * a.applyQty, 0) / 1000).toFixed(1)}k`, c: 'text-violet-600', i: DollarSign, b: 'bg-violet-100' }].map((k, i) => {
                const KI = k.i;
                return <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
                  <div className="flex items-center justify-between"><div><p className="text-xs text-slate-400">{k.l}</p><p className={cn('mt-1 text-2xl font-bold tabular-nums', k.c)}>{k.v}</p></div>
                    <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', k.b)}><KI className={cn('w-5 h-5', k.c)} /></div></div>
                </div>;
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center"><FilePlus className="w-4 h-4 text-indigo-600" /></div>
                  <div><h3 className="text-sm font-bold">领用申请明细</h3><p className="text-[11px] text-slate-500">共 {applyItems.length} 项，{applyItems.filter(a => a.selected).length} 项已勾选</p></div></div>
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/20">
                  提交申请 ({applyItems.filter(a => a.selected).length})
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="bg-slate-50/60 text-xs text-slate-500 border-b border-slate-200">
                    <th className="px-4 py-3 w-10"></th>
                    <th className="px-4 py-3 text-left font-semibold">备件信息</th>
                    <th className="px-3 py-3 text-left font-semibold">规格型号</th>
                    <th className="px-3 py-3 text-left font-semibold">关联工单</th>
                    <th className="px-3 py-3 text-center font-semibold">申请数</th>
                    <th className="px-3 py-3 text-center font-semibold">可用库存</th>
                    <th className="px-3 py-3 text-left font-semibold">库存状态</th>
                    <th className="px-3 py-3 text-right font-semibold">单价</th>
                    <th className="px-3 py-3 text-right font-semibold">小计</th>
                    <th className="px-4 py-3 text-center font-semibold">操作</th>
                  </tr></thead>
                  <tbody>
                    {applyItems.map(a => (
                      <tr key={a.id} className={cn('border-b border-slate-100 hover:bg-slate-50/60 transition', !a.stockOk && 'bg-amber-50/20')}>
                        <td className="px-4 py-3.5 text-center">
                          <div className={cn('w-5 h-5 rounded border-2 flex items-center justify-center mx-auto cursor-pointer transition',
                            a.selected ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300 hover:border-indigo-400')}>
                            {a.selected && <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0">
                              <Layers3 className="w-5 h-5 text-slate-600" />
                            </div>
                            <div className="min-w-0"><p className="font-semibold text-slate-800 truncate max-w-[200px]">{a.name}</p>
                              <p className="text-[11px] font-mono text-slate-400">{a.code}</p></div>
                          </div>
                        </td>
                        <td className="px-3 py-3.5"><p className="text-xs text-slate-600">{a.specification}</p><p className="text-[11px] text-slate-400">{a.category}</p></td>
                        <td className="px-3 py-3.5">
                          <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-100 text-xs">
                            <Wrench className="w-3 h-3 text-slate-500" />
                            <span className="font-mono text-slate-700 font-semibold">{a.workOrder?.code}</span>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-400 max-w-[140px] truncate">{a.workOrder?.title}</p>
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <input type="number" defaultValue={a.applyQty} min={1}
                            className="w-16 px-2 py-1 text-center text-sm rounded-lg border border-slate-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-semibold tabular-nums" />
                        </td>
                        <td className="px-3 py-3.5 text-center">
                          <span className={cn('font-bold tabular-nums text-sm', a.avail >= a.reqQty ? 'text-emerald-600' : a.avail > 0 ? 'text-amber-600' : 'text-red-600')}>{a.avail}</span>
                          <span className="text-xs text-slate-400 ml-0.5">{a.unit}</span>
                        </td>
                        <td className="px-3 py-3.5">
                          {a.stockOk ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="w-3 h-3" />库存充足
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-700">
                              <AlertTriangle className="w-3 h-3" />缺 {a.reqQty - a.avail}{a.unit}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 text-right text-sm text-slate-600 tabular-nums">¥{a.unitPrice.toLocaleString()}</td>
                        <td className="px-3 py-3.5 text-right"><span className="font-bold text-indigo-600 tabular-nums text-sm">¥{(a.unitPrice * a.applyQty).toLocaleString()}</span></td>
                        <td className="px-4 py-3.5 text-center">
                          <div className="inline-flex items-center gap-1">
                            {a.altParts.length > 0 && (
                              <button onClick={() => setShowAlt(a.id)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-violet-200 bg-violet-50 text-violet-700 text-xs font-semibold hover:bg-violet-100 transition">
                                <RefreshCw className="w-3 h-3" />替代件
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {showAlt && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setShowAlt(null)}>
                <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in" onClick={e => e.stopPropagation()}>
                  <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-violet-50 to-indigo-50">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center"><RefreshCw className="w-4.5 h-4.5 text-violet-600" /></div>
                      <div><h3 className="text-base font-bold">替代件推荐</h3><p className="text-[11px] text-slate-500">基于功能相似性和兼容性智能匹配</p></div>
                    </div>
                    <button onClick={() => setShowAlt(null)} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-slate-100 transition"><X className="w-5 h-5 text-slate-500" /></button>
                  </div>
                  <div className="p-6 space-y-3">
                    {(applyItems.find(a => a.id === showAlt)?.altParts ?? []).map((ap, i) => {
                      const inv = inventory.find(inv => inv.partId === ap.id);
                      const matched = applyItems.find(a => a.id === showAlt);
                      const compat = [98, 92, 85][i];
                      return (
                        <div key={ap.id} className={cn('rounded-xl border p-4 transition hover:shadow-md', i === 0 ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200 bg-white')}>
                          <div className="flex items-start gap-3">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0">
                              <Package className="w-5.5 h-5.5 text-slate-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <p className="font-bold text-slate-800">{ap.name}</p>
                                {i === 0 && <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold"><CheckCircle2 className="w-3 h-3" />最佳匹配</span>}
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold">兼容度 {compat}%</span>
                              </div>
                              <p className="text-xs font-mono text-slate-400 mb-2">{ap.code} · {ap.specification}</p>
                              <div className="flex flex-wrap items-center gap-4 text-xs">
                                <span><MapPin className="w-3 h-3 inline mr-1 text-slate-400" />{ap.location}</span>
                                <span><Layers3 className="w-3 h-3 inline mr-1 text-emerald-500" />库存 <span className="font-bold text-emerald-600 tabular-nums">{inv?.availableQuantity ?? ap.availableStock}</span>{ap.unit}</span>
                                <span><DollarSign className="w-3 h-3 inline mr-1 text-amber-500" /><span className="font-bold text-slate-700 tabular-nums">¥{ap.unitPrice.toLocaleString()}</span>
                                  {matched && ap.unitPrice < matched.unitPrice && <span className="text-emerald-600 ml-1 font-semibold">省¥{(matched.unitPrice - ap.unitPrice).toLocaleString()}</span>}
                                </span>
                              </div>
                            </div>
                            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold shadow-md shadow-indigo-500/20 whitespace-nowrap">
                              选用
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 flex justify-end gap-2">
                    <button onClick={() => setShowAlt(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-white transition">取消</button>
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/20">全部应用推荐</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'return' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[280px] max-w-lg">
                <QrCode className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-500" />
                <input value={scanInput} onChange={e => setScanInput(e.target.value)}
                  placeholder="扫描或输入备件条码进行退库登记..."
                  className="w-full pl-12 pr-4 py-3 text-sm rounded-xl border-2 border-indigo-200 bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 font-medium" />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold cursor-pointer hover:bg-indigo-100 transition">
                  <QrCode className="w-3.5 h-3.5" />扫码
                </div>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600 tabular-nums">{format(new Date(), 'yyyy-MM-dd')}</span>
              </div>
              <div className="ml-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200">
                <User className="w-4 h-4 text-slate-400" />
                <span className="text-sm font-medium text-slate-700">退库员: 仓管王</span>
              </div>
            </div>

            {scanInput && (
              <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/50 p-5 flex flex-wrap items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-emerald-900">扫码识别成功：{scanInput}</p>
                  <p className="text-xs text-emerald-700">匹配备件：主轴轴承 7014C · 规格 SKF · 批次 LOT20240612</p>
                </div>
                <button onClick={() => setScanInput('')} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold shadow-md shadow-emerald-500/30 hover:bg-emerald-700 transition">
                  确认登记
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {[{ l: '今日退库', v: returnItems.filter(r => r.returnDate === format(new Date(), 'yyyy-MM-dd')).length, c: 'text-indigo-600', i: ArrowLeftRight, b: 'bg-indigo-100' },
                { l: '待审核', v: returnItems.filter(r => r.status === '待审核').length, c: 'text-amber-600', i: Clock, b: 'bg-amber-100' },
                { l: '已入库', v: returnItems.filter(r => r.status === '已入库').length, c: 'text-emerald-600', i: CheckCircle2, b: 'bg-emerald-100' },
                { l: '退库总值', v: `¥${(returnItems.reduce((s, r) => s + r.unitPrice * r.returnQty, 0) / 1000).toFixed(1)}k`, c: 'text-violet-600', i: DollarSign, b: 'bg-violet-100' }].map((k, i) => {
                const KI = k.i;
                return <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-xs text-slate-400">{k.l}</p><p className={cn('mt-1 text-2xl font-bold tabular-nums', k.c)}>{k.v}</p></div><div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', k.b)}><KI className={cn('w-5 h-5', k.c)} /></div></div></div>;
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center"><ArrowLeftRight className="w-4 h-4 text-teal-600" /></div>
                  <div><h3 className="text-sm font-bold">退库单列表</h3><p className="text-[11px] text-slate-500">近 7 日退库记录 · 支持批次选择与扫码追踪</p></div></div>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium hover:bg-slate-50 transition">
                  <ArrowUpDown className="w-4 h-4" />批量操作
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="bg-slate-50/60 text-xs text-slate-500 border-b border-slate-200">
                    <th className="px-4 py-3 text-left font-semibold">备件</th>
                    <th className="px-3 py-3 text-left font-semibold">退库数量</th>
                    <th className="px-3 py-3 text-left font-semibold">批次选择</th>
                    <th className="px-3 py-3 text-left font-semibold">关联工单</th>
                    <th className="px-3 py-3 text-left font-semibold">退库原因</th>
                    <th className="px-3 py-3 text-left font-semibold">状态</th>
                    <th className="px-3 py-3 text-left font-semibold">退库人/日期</th>
                    <th className="px-4 py-3 text-right font-semibold">操作</th>
                  </tr></thead>
                  <tbody>
                    {returnItems.map(r => (
                      <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50/60 transition">
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2.5"><div className="w-9 h-9 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center flex-shrink-0"><Package className="w-4 h-4 text-slate-600" /></div>
                            <div><p className="font-semibold text-slate-800 truncate max-w-[180px]">{r.name}</p><p className="text-[11px] font-mono text-slate-400">{r.code}</p></div></div>
                        </td>
                        <td className="px-3 py-3.5"><div className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-200"><span className="font-bold text-indigo-700 tabular-nums">{r.returnQty}</span><span className="text-xs text-indigo-500">{r.unit}</span></div></td>
                        <td className="px-3 py-3.5">
                          <div className="relative">
                            <select value={selLot[r.id] ?? r.lots[0]} onChange={e => setSelLot(s => ({ ...s, [r.id]: e.target.value }))}
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-white appearance-none cursor-pointer focus:border-indigo-400 focus:outline-none font-mono font-medium">
                              {r.lots.map(l => <option key={l} value={l}>{l}</option>)}
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                          </div>
                        </td>
                        <td className="px-3 py-3.5"><span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 text-xs font-mono font-semibold text-slate-700"><Wrench className="w-3 h-3 text-slate-500" />{r.workOrderCode}</span></td>
                        <td className="px-3 py-3.5"><span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold',
                          r.reason === '质量问题' ? 'bg-red-50 text-red-700' : r.reason === '规格不符' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-700')}>{r.reason}</span></td>
                        <td className="px-3 py-3.5">
                          {r.status === '已入库' ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700"><CheckCircle2 className="w-3 h-3" />{r.status}</span> :
                            r.status === '待审核' ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-700"><Clock className="w-3 h-3" />{r.status}</span> :
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-bold text-blue-700"><Search className="w-3 h-3" />{r.status}</span>}
                        </td>
                        <td className="px-3 py-3.5"><p className="text-xs font-medium text-slate-700">{r.operator}</p><p className="text-[11px] text-slate-400 tabular-nums">{r.returnDate}</p></td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            {r.status === '待审核' && <button className="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-sm">确认入库</button>}
                            {r.status === '质检中' && <button className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600">查看详情</button>}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'cost' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {[{ k: 'equipment' as CostDim, l: '按设备', i: Layers3 },
                  { k: 'department' as CostDim, l: '按部门', i: Building2 },
                  { k: 'workorder' as CostDim, l: '按工单', i: Wrench }].map(d => {
                  const DI = d.i;
                  return (
                    <button key={d.k} onClick={() => setCostDim(d.k)}
                      className={cn('inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap',
                        costDim === d.k ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/30' : 'text-slate-600 hover:bg-slate-50')}>
                      <DI className="w-4 h-4" />{d.l}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500"><Calendar className="w-4 h-4" />统计周期：<span className="font-semibold text-slate-700 tabular-nums">2026年Q2</span></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[{ l: '备件总成本', v: costSummary.pc, t: '占比 58%', c: 'text-indigo-600', i: Package, b: 'from-indigo-500/20', w: 'w-[58%]' },
                { l: '人工总成本', v: costSummary.lc, t: '占比 28%', c: 'text-emerald-600', i: User, b: 'from-emerald-500/20', w: 'w-[28%]' },
                { l: '外协总成本', v: costSummary.oc, t: '占比 14%', c: 'text-amber-600', i: Building2, b: 'from-amber-500/20', w: 'w-[14%]' },
                { l: '累计总成本', v: costSummary.total, t: '同比 +12.5%', c: 'text-violet-600', i: TrendingUp, b: 'from-violet-500/20', w: 'w-full' }].map((k, i) => {
                const KI = k.i;
                return (
                  <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition overflow-hidden relative">
                    <div className={cn('absolute inset-0 bg-gradient-to-br to-transparent pointer-events-none opacity-50', k.b)} />
                    <div className="relative">
                      <div className="flex items-center justify-between mb-3">
                        <div><p className="text-xs text-slate-400">{k.l}</p></div>
                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center"><KI className={cn('w-5 h-5', k.c)} /></div>
                      </div>
                      <p className={cn('text-2xl font-bold tabular-nums', k.c)}>{fmtCur(k.v)}</p>
                      <p className="mt-1.5 text-xs text-slate-500 mb-3">{k.t}</p>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className={cn('h-full rounded-full bg-gradient-to-r', k.b.replace('/20', ''))} style={{ width: i === 3 ? '100%' : k.w }} /></div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
                  <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center"><BarChart3 className="w-4 h-4 text-indigo-600" /></div>
                    <div><h3 className="text-sm font-bold">
                      {costDim === 'equipment' ? '设备维度成本分摊' : costDim === 'department' ? '部门维度成本分摊' : '工单维度成本分摊'}
                    </h3><p className="text-[11px] text-slate-500">单位：人民币元 · 堆叠柱状图展示</p></div></div>
                  <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition"><Download className="w-3.5 h-3.5" />导出</button>
                </div>
                <div className="p-4">
                  <div className="h-[380px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={costData} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} angle={costDim === 'equipment' ? -25 : 0} textAnchor="end" height={60} />
                        <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={v => `¥${(v / 1000).toFixed(0)}k`} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: 12, color: '#f1f5f9', fontSize: 12, padding: '10px 14px' }}
                          formatter={(v: number, n: string) => [fmtCur(v), n]}
                          labelStyle={{ color: '#94a3b8', marginBottom: 6 }}
                          label={({ payload }) => payload?.fullName || payload?.name}
                        />
                        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} iconType="rect" />
                        <Bar dataKey="备件成本" stackId="a" fill="#6366f1" radius={[4, 4, 0, 0]} name="备件成本" />
                        <Bar dataKey="人工成本" stackId="a" fill="#10b981" name="人工成本" />
                        <Bar dataKey="外协成本" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} name="外协成本" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
                <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center"><PieChartIcon className="w-4 h-4 text-violet-600" /></div>
                  <div><h3 className="text-sm font-bold">成本结构占比</h3><p className="text-[11px] text-slate-500">总成本构成分析</p></div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value" strokeWidth={0}>
                          {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: 12, color: '#f1f5f9', fontSize: 12, padding: '10px 14px' }}
                          formatter={(v: number, n: string) => [fmtCur(v) + ` (${((v / costSummary.total) * 100).toFixed(1)}%)`, n]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {pieData.map((p, i) => (
                      <div key={i} className="flex items-center justify-between gap-3 px-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3.5 h-3.5 rounded-md shadow-sm" style={{ backgroundColor: p.color }} />
                          <span className="text-xs font-semibold text-slate-700">{p.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-800 tabular-nums">{fmtCur(p.value)}</p>
                          <p className="text-[10px] text-slate-500 tabular-nums">{((p.value / costSummary.total) * 100).toFixed(1)}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-slate-50/50">
                <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center"><DollarSign className="w-4 h-4 text-emerald-600" /></div>
                  <div><h3 className="text-sm font-bold">成本明细表</h3><p className="text-[11px] text-slate-500">
                    {costDim === 'equipment' ? '按设备排序的成本明细' : costDim === 'department' ? '按部门排序的成本明细' : '按工单排序的成本明细'}
                  </p></div></div>
                <div className="text-xs text-slate-500">共 {costData.length} 条记录 · 合计 <span className="font-bold text-indigo-600 tabular-nums">{fmtCur(costSummary.total)}</span></div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="bg-slate-50/60 text-xs text-slate-500 border-b border-slate-200">
                    <th className="px-5 py-3 text-left font-semibold w-12">#</th>
                    <th className="px-4 py-3 text-left font-semibold">{costDim === 'equipment' ? '设备名称' : costDim === 'department' ? '部门名称' : '工单名称'}</th>
                    <th className="px-4 py-3 text-right font-semibold">备件成本</th>
                    <th className="px-4 py-3 text-right font-semibold">人工成本</th>
                    <th className="px-4 py-3 text-right font-semibold">外协成本</th>
                    <th className="px-4 py-3 text-right font-semibold">总成本</th>
                    <th className="px-5 py-3 text-right font-semibold">占比</th>
                  </tr></thead>
                  <tbody>
                    {costData.map((d, i) => {
                      const tot = d.备件成本 + d.人工成本 + d.外协成本;
                      const pct = (tot / costSummary.total) * 100;
                      const isTop = i < 3;
                      return (
                        <tr key={d.name} className={cn('border-b border-slate-100 hover:bg-slate-50/60 transition', isTop && 'bg-gradient-to-r from-amber-50/30 to-transparent')}>
                          <td className="px-5 py-3.5">
                            <span className={cn('w-6 h-6 rounded-lg inline-flex items-center justify-center text-xs font-bold',
                              i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-slate-200 text-slate-700' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-slate-50 text-slate-500')}>
                              {i + 1}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center',
                                costDim === 'equipment' ? 'bg-indigo-50' : costDim === 'department' ? 'bg-emerald-50' : 'bg-violet-50')}>
                                {costDim === 'equipment' ? <Layers3 className="w-4.5 h-4.5 text-indigo-600" /> :
                                  costDim === 'department' ? <Building2 className="w-4.5 h-4.5 text-emerald-600" /> :
                                    <Wrench className="w-4.5 h-4.5 text-violet-600" />}
                              </div>
                              <div className="min-w-0"><p className="font-semibold text-slate-800 truncate max-w-[220px]">{d.fullName}</p>
                                <p className="text-[11px] font-mono text-slate-400">{d.name}</p></div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-right"><span className="text-indigo-600 tabular-nums font-semibold">{fmtCur(d.备件成本)}</span></td>
                          <td className="px-4 py-3.5 text-right"><span className="text-emerald-600 tabular-nums font-semibold">{fmtCur(d.人工成本)}</span></td>
                          <td className="px-4 py-3.5 text-right"><span className="text-amber-600 tabular-nums font-semibold">{fmtCur(d.外协成本)}</span></td>
                          <td className="px-4 py-3.5 text-right"><span className="text-slate-900 tabular-nums font-bold text-base">{fmtCur(tot)}</span></td>
                          <td className="px-5 py-3.5 text-right">
                            <div className="flex items-center gap-2 justify-end">
                              <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" style={{ width: `${pct}%` }} /></div>
                              <span className="text-xs font-bold text-slate-700 tabular-nums min-w-[44px] text-right">{pct.toFixed(1)}%</span>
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
        )}
      </div>
    </div>
  );
}

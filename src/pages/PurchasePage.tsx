import { useState, useMemo } from 'react';
import {
  Search, ShoppingCart, TrendingUp, Clock, Star, Award, ChevronDown, ChevronUp,
  Plus, X, FileText, Package, Calendar, Truck, BadgeCheck, BarChart3,
} from 'lucide-react';
import {
  LineChart, Line, ResponsiveContainer, Tooltip, YAxis, CartesianGrid,
  BarChart, Bar, Cell,
} from 'recharts';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';
import { POStatus } from '@/types';

type TabKey = 'inquiry' | 'po';

function generatePriceHistory(basePrice: number) {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月'];
  return months.map((m, i) => ({
    month: m,
    price: parseFloat((basePrice * (0.92 + Math.random() * 0.18)).toFixed(2)),
  }));
}

function generateSupplierQuotes(partName: string, basePrice: number) {
  return mockData.suppliers.slice(0, 4).map((sup, idx) => {
    const priceVariation = [0.92, 0.98, 1.05, 1.12][idx];
    const price = parseFloat((basePrice * priceVariation).toFixed(2));
    const delivery = [3, 5, 7, 10][idx];
    const rating = parseFloat((4.2 + idx * 0.2).toFixed(1));
    return {
      supplierId: sup.id,
      supplierName: sup.name,
      contactPerson: sup.contactPerson,
      phone: sup.phone,
      price,
      deliveryDays: delivery,
      rating,
      onTimeRate: sup.onTimeDeliveryRate || 92 + idx,
      totalOrders: sup.totalOrders,
      isRecommended: idx === 0,
      priceHistory: generatePriceHistory(basePrice),
      partName,
      unit: '套',
      minOrderQty: [1, 5, 10, 20][idx],
    };
  });
}

const statusConfig: Record<POStatus, { label: string; color: string; bg: string; dot: string }> = {
  [POStatus.DRAFT]: { label: '草稿', color: 'text-slate-600', bg: 'bg-slate-100', dot: 'bg-slate-400' },
  [POStatus.SUBMITTED]: { label: '已提交', color: 'text-blue-600', bg: 'bg-blue-50', dot: 'bg-blue-400' },
  [POStatus.APPROVED]: { label: '已审批', color: 'text-indigo-600', bg: 'bg-indigo-50', dot: 'bg-indigo-400' },
  [POStatus.ORDERED]: { label: '已下单', color: 'text-sky-600', bg: 'bg-sky-50', dot: 'bg-sky-400' },
  [POStatus.PARTIAL_RECEIVED]: { label: '部分到货', color: 'text-amber-600', bg: 'bg-amber-50', dot: 'bg-amber-400' },
  [POStatus.RECEIVED]: { label: '已到货', color: 'text-emerald-600', bg: 'bg-emerald-50', dot: 'bg-emerald-400' },
  [POStatus.CLOSED]: { label: '已关闭', color: 'text-slate-500', bg: 'bg-slate-50', dot: 'bg-slate-400' },
  [POStatus.CANCELLED]: { label: '已取消', color: 'text-red-500', bg: 'bg-red-50', dot: 'bg-red-400' },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('zh-CN');
}

function InquiryTab() {
  const [searchTerm, setSearchTerm] = useState('主轴轴承');
  const searchedPart = mockData.spareParts[0];
  const quotes = useMemo(() => generateSupplierQuotes(searchedPart.name, searchedPart.unitPrice), [searchedPart]);

  const sortedQuotes = [...quotes].sort((a, b) => a.price - b.price);
  const bestPrice = sortedQuotes[0].price;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/50 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1 max-w-xl">
            <label className="mb-2 block text-xs font-medium text-slate-400">备件搜索</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="输入备件名称/编码/SKU进行搜索..."
                className="w-full rounded-xl border border-slate-600 bg-slate-900/60 py-3 pl-12 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-slate-700 bg-slate-800/60 px-4 py-2.5 text-xs">
              <span className="text-slate-400">历史搜索：</span>
              {['伺服电机', '滚珠丝杠', '变频器'].map((t) => (
                <button
                  key={t}
                  onClick={() => setSearchTerm(t)}
                  className="ml-2 rounded-md bg-slate-700/60 px-2 py-0.5 text-slate-300 transition hover:bg-cyan-500/20 hover:text-cyan-400"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {searchedPart && (
          <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-slate-700/60 bg-slate-900/40 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 ring-1 ring-cyan-500/30">
              <Package className="h-6 w-6 text-cyan-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white">{searchedPart.name}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                <span className="font-mono">{searchedPart.code}</span>
                <span>·</span>
                <span>{searchedPart.category}</span>
                <span>·</span>
                <span>规格 {searchedPart.specification}</span>
                <span>·</span>
                <span>单位 {searchedPart.unit}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center text-xs">
              <div>
                <div className="text-slate-400">参考单价</div>
                <div className="mt-0.5 font-bold text-white">¥{searchedPart.unitPrice.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-slate-400">当前库存</div>
                <div className="mt-0.5 font-bold text-emerald-400">{searchedPart.currentStock}</div>
              </div>
              <div>
                <div className="text-slate-400">安全库存</div>
                <div className="mt-0.5 font-bold text-amber-400">{searchedPart.safetyStock}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-500/30">
            <BarChart3 className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">供应商报价对比</h3>
            <p className="text-xs text-slate-400">共 {quotes.length} 家供应商参与报价，最优价 ¥{bestPrice.toLocaleString()}</p>
          </div>
        </div>
        <div className="text-xs text-slate-400">
          数据更新：{new Date().toLocaleDateString('zh-CN')}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {sortedQuotes.map((q, idx) => (
          <div
            key={q.supplierId}
            className={cn(
              'group relative rounded-2xl border p-5 transition-all hover:shadow-2xl',
              q.isRecommended
                ? 'border-cyan-500/50 bg-gradient-to-br from-cyan-500/10 via-slate-800/80 to-slate-900/60 shadow-lg shadow-cyan-500/10'
                : 'border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/50 hover:border-slate-600',
            )}
          >
            {q.isRecommended && (
              <div className="absolute -top-2.5 left-5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 px-3 py-1 text-[11px] font-bold text-white shadow-lg">
                <BadgeCheck className="h-3.5 w-3.5" />
                推荐供应商
              </div>
            )}

            <div className="mb-4 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h4 className="truncate font-semibold text-white">{q.supplierName}</h4>
                <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <span>{q.contactPerson}</span>
                  <span>·</span>
                  <span className="font-mono">{q.phone}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 ring-1 ring-amber-500/30">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-amber-400">{q.rating}</span>
              </div>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-900/50 p-3">
              <div>
                <div className="text-[11px] text-slate-500">报价单价</div>
                <div className={cn(
                  'mt-0.5 text-xl font-bold tabular-nums',
                  idx === 0 ? 'text-emerald-400' : 'text-white',
                )}>
                  ¥{q.price.toLocaleString()}
                </div>
                {idx === 0 && (
                  <div className="mt-0.5 text-[10px] font-semibold text-emerald-400">最低价</div>
                )}
              </div>
              <div>
                <div className="text-[11px] text-slate-500">交货周期</div>
                <div className="mt-0.5 flex items-baseline gap-1 text-xl font-bold text-white tabular-nums">
                  {q.deliveryDays}
                  <span className="text-xs font-normal text-slate-400">天</span>
                </div>
              </div>
            </div>

            <div className="mb-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-slate-400">
                  <TrendingUp className="h-3.5 w-3.5" />
                  准时交货率
                </span>
                <span className="font-semibold text-slate-200 tabular-nums">{q.onTimeRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-slate-400">
                  <Award className="h-3.5 w-3.5" />
                  历史订单
                </span>
                <span className="font-semibold text-slate-200 tabular-nums">{q.totalOrders} 单</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-slate-400">
                  <Package className="h-3.5 w-3.5" />
                  最小起订
                </span>
                <span className="font-semibold text-slate-200 tabular-nums">{q.minOrderQty} {q.unit}</span>
              </div>
            </div>

            <div className="mb-4 rounded-xl border border-slate-700/60 bg-slate-900/40 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-400">近6月历史价格</span>
                <span className="text-[10px] text-slate-500">单位: 元</span>
              </div>
              <div className="h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={q.priceHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <YAxis hide domain={['auto', 'auto']} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        border: '1px solid #334155',
                        borderRadius: 6,
                        fontSize: 11,
                      }}
                      labelStyle={{ color: '#cbd5e1' }}
                      formatter={(v: number) => [`¥${v.toLocaleString()}`, '价格']}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke={q.isRecommended ? '#06b6d4' : '#6366f1'}
                      strokeWidth={2}
                      dot={{ r: 2.5, fill: q.isRecommended ? '#06b6d4' : '#6366f1' }}
                      activeDot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex gap-2">
              <button className={cn(
                'flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition',
                q.isRecommended
                  ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40'
                  : 'bg-slate-700/60 text-slate-200 hover:bg-slate-700 ring-1 ring-slate-600/50',
              )}>
                <ShoppingCart className="h-3.5 w-3.5" />
                生成PO
              </button>
              <button className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800/40 px-3 py-2.5 text-slate-300 transition hover:border-slate-500 hover:bg-slate-700/40">
                <FileText className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function POTab() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [poList] = useState(mockData.purchaseOrders);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 ring-1 ring-sky-500/30">
            <FileText className="h-4.5 w-4.5 text-sky-400" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">PO订单占位管理</h3>
            <p className="text-xs text-slate-400">共 {poList.length} 笔PO订单，跟踪采购全流程状态</p>
          </div>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:shadow-cyan-500/40"
        >
          <Plus className="h-4 w-4" />
          创建PO占位
        </button>
      </div>

      <div className="grid gap-3">
        {poList.map((po) => {
          const cfg = statusConfig[po.status];
          const totalQty = po.items.reduce((s, it) => s + it.quantity, 0);
          const receivedQty = po.items.reduce((s, it) => s + it.receivedQuantity, 0);
          const fillRate = totalQty > 0 ? Math.round((receivedQty / totalQty) * 100) : 0;
          const isExpanded = expandedId === po.id;
          const progressSteps: POStatus[] = [
            POStatus.DRAFT, POStatus.SUBMITTED, POStatus.APPROVED,
            POStatus.ORDERED, POStatus.PARTIAL_RECEIVED, POStatus.RECEIVED, POStatus.CLOSED,
          ];
          const currentStepIdx = progressSteps.indexOf(po.status);

          return (
            <div
              key={po.id}
              className="overflow-hidden rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-800/80 to-slate-900/50 transition hover:border-slate-600"
            >
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="inline-flex items-center gap-1.5 rounded-lg bg-slate-700/50 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-slate-600/50">
                        <FileText className="h-3 w-3" />
                        {po.code}
                      </div>
                      <span className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ring-1',
                        cfg.bg, cfg.color,
                      )}>
                        <span className={cn('h-1.5 w-1.5 rounded-full', cfg.dot)} />
                        {cfg.label}
                      </span>
                      <span className="text-xs text-slate-400">
                        <Package className="mr-1 inline h-3 w-3 text-slate-500" />
                        {po.supplier?.name}
                      </span>
                    </div>
                    <h4 className="mt-3 font-semibold text-white">
                      {po.items.map((it) => it.part?.name).slice(0, 2).join('、')}
                      {po.items.length > 2 && ` 等${po.items.length}项物料`}
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      下单日期 {formatDate(po.orderDate)}
                      <span className="mx-2 text-slate-600">·</span>
                      申请人 {po.requestedBy}
                      {po.approvedBy && (
                        <>
                          <span className="mx-2 text-slate-600">·</span>
                          审批人 {po.approvedBy}
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-5">
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">占位率</div>
                      <div className="mt-1 flex items-baseline gap-1 text-xl font-bold text-white tabular-nums">
                        {fillRate}
                        <span className="text-xs font-normal text-slate-400">%</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">订单金额</div>
                      <div className="mt-1 text-xl font-bold text-cyan-400 tabular-nums">
                        ¥{po.totalAmount.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">预计到货</div>
                      <div className={cn(
                        'mt-1 inline-flex items-center gap-1 text-sm font-semibold',
                        fillRate >= 80 ? 'text-emerald-400' : fillRate >= 50 ? 'text-sky-400' : 'text-amber-400',
                      )}>
                        <Calendar className="h-3.5 w-3.5" />
                        {po.expectedDeliveryDate ? formatDate(po.expectedDeliveryDate) : '-'}
                      </div>
                    </div>
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : po.id)}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-800/40 p-2.5 text-slate-300 transition hover:border-slate-500 hover:bg-slate-700/40"
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <Truck className="h-3.5 w-3.5" />
                      状态流转 · 占位进度 {receivedQty}/{totalQty} 件
                    </span>
                    <span className="font-semibold tabular-nums text-slate-300">{fillRate}%</span>
                  </div>
                  <div className="relative h-3 overflow-hidden rounded-full bg-slate-700/60">
                    <div
                      className={cn(
                        'absolute inset-y-0 left-0 rounded-full transition-all duration-500',
                        fillRate >= 100 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' :
                        fillRate >= 60 ? 'bg-gradient-to-r from-sky-600 to-cyan-500' :
                        fillRate >= 30 ? 'bg-gradient-to-r from-amber-600 to-sky-500' :
                        'bg-gradient-to-r from-amber-500 to-orange-500',
                      )}
                      style={{ width: `${fillRate}%` }}
                    />
                  </div>
                  <div className="mt-4 flex items-center gap-1">
                    {progressSteps.slice(0, 6).map((step, i) => {
                      const sc = statusConfig[step];
                      const isPast = i <= currentStepIdx;
                      const isCurrent = i === currentStepIdx;
                      return (
                        <div key={step} className="flex flex-1 items-center">
                          <div className={cn(
                            'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition',
                            isCurrent
                              ? 'bg-gradient-to-br from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-500/30 ring-4 ring-cyan-500/20'
                              : isPast
                                ? 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30'
                                : 'bg-slate-700/60 text-slate-500 ring-1 ring-slate-600/40',
                          )}>
                            {i + 1}
                          </div>
                          <div className={cn(
                            'mx-1 h-0.5 flex-1 rounded-full',
                            isPast ? 'bg-gradient-to-r from-emerald-500/60 to-emerald-400/40' : 'bg-slate-700',
                          )} />
                          <span className={cn(
                            'shrink-0 text-[10px] font-medium',
                            isCurrent ? 'text-cyan-400' : isPast ? 'text-slate-300' : 'text-slate-500',
                          )}>
                            {sc.label}
                          </span>
                          {i < 5 && <div className="mx-1 h-0.5 flex-1 rounded-full bg-slate-700/60" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-slate-700/60 bg-slate-900/40 p-5">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Package className="h-4 w-4 text-slate-500" />
                    物料明细 · 共 {po.items.length} 项
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-700/60">
                    <table className="w-full text-xs">
                      <thead className="bg-slate-800/60">
                        <tr className="text-left text-[11px] font-medium uppercase tracking-wider text-slate-400">
                          <th className="px-4 py-3">备件名称</th>
                          <th className="px-4 py-3">规格</th>
                          <th className="px-4 py-3 text-right">单价</th>
                          <th className="px-4 py-3 text-right">订购量</th>
                          <th className="px-4 py-3 text-right">已到货</th>
                          <th className="px-4 py-3 w-32">到货进度</th>
                          <th className="px-4 py-3 text-right">小计</th>
                          <th className="px-4 py-3">预计到货</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-700/60">
                        {po.items.map((it) => {
                          const rate = it.quantity > 0 ? Math.round((it.receivedQuantity / it.quantity) * 100) : 0;
                          return (
                            <tr key={it.id} className="transition hover:bg-slate-800/30">
                              <td className="px-4 py-3">
                                <div className="font-medium text-white">{it.part?.name}</div>
                                <div className="mt-0.5 font-mono text-[11px] text-slate-500">{it.part?.code}</div>
                              </td>
                              <td className="px-4 py-3 text-slate-300">{it.part?.specification}</td>
                              <td className="px-4 py-3 text-right tabular-nums text-slate-200">¥{it.unitPrice.toLocaleString()}</td>
                              <td className="px-4 py-3 text-right tabular-nums text-slate-200">{it.quantity}</td>
                              <td className={cn(
                                'px-4 py-3 text-right font-semibold tabular-nums',
                                rate >= 100 ? 'text-emerald-400' : rate > 0 ? 'text-sky-400' : 'text-slate-400',
                              )}>
                                {it.receivedQuantity}
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-700">
                                    <div
                                      className={cn(
                                        'h-full rounded-full',
                                        rate >= 100 ? 'bg-emerald-500' : rate >= 50 ? 'bg-sky-500' : 'bg-amber-500',
                                      )}
                                      style={{ width: `${rate}%` }}
                                    />
                                  </div>
                                  <span className="w-9 text-right text-[10px] tabular-nums text-slate-400">{rate}%</span>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-right font-semibold tabular-nums text-white">
                                ¥{it.subtotal.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 text-[11px] text-slate-400">
                                {it.expectedDeliveryDate ? formatDate(it.expectedDeliveryDate) : '-'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot className="bg-slate-800/40">
                        <tr>
                          <td colSpan={6} className="px-4 py-3 text-right text-xs font-semibold text-slate-400">合计</td>
                          <td className="px-4 py-3 text-right text-sm font-bold text-cyan-400 tabular-nums">¥{po.subtotal.toLocaleString()}</td>
                          <td className="px-4 py-3" />
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 ring-1 ring-cyan-500/30">
                  <Plus className="h-4.5 w-4.5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">创建PO占位</h3>
                  <p className="text-xs text-slate-400">快速登记采购需求，锁定供应商报价</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">供应商 <span className="text-red-400">*</span></label>
                  <select className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20">
                    <option value="">请选择供应商</option>
                    {mockData.suppliers.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} - {s.category}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">备件 <span className="text-red-400">*</span></label>
                  <select className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20">
                    <option value="">请选择备件</option>
                    {mockData.spareParts.slice(0, 15).map((p) => (
                      <option key={p.id} value={p.id}>{p.code} - {p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">采购数量 <span className="text-red-400">*</span></label>
                  <div className="flex items-center rounded-xl border border-slate-600 bg-slate-800/60">
                    <button className="px-3 py-2.5 text-slate-400 transition hover:text-white">−</button>
                    <input
                      type="number"
                      defaultValue={10}
                      className="flex-1 bg-transparent py-2.5 text-center text-sm text-white outline-none"
                    />
                    <button className="px-3 py-2.5 text-slate-400 transition hover:text-white">+</button>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">单价 (元)</label>
                  <input
                    type="number"
                    defaultValue={mockData.spareParts[0]?.unitPrice}
                    className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">期望到货日期</label>
                  <input
                    type="date"
                    className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">付款条件</label>
                  <select className="w-full rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20">
                    <option>30天月结</option>
                    <option>60天月结</option>
                    <option>预付30%</option>
                    <option>货到付款</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">备注说明</label>
                  <textarea
                    rows={3}
                    placeholder="请输入采购备注、质量要求或特殊说明..."
                    className="w-full resize-none rounded-xl border border-slate-600 bg-slate-800/60 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-700/60 bg-slate-800/40 p-3">
                  <div className="text-[11px] text-slate-400">预估金额</div>
                  <div className="mt-1 text-lg font-bold text-cyan-400 tabular-nums">¥{(mockData.spareParts[0]?.unitPrice * 10).toLocaleString()}</div>
                </div>
                <div className="rounded-xl border border-slate-700/60 bg-slate-800/40 p-3">
                  <div className="text-[11px] text-slate-400">税费(13%)</div>
                  <div className="mt-1 text-lg font-semibold text-slate-200 tabular-nums">¥{Math.round(mockData.spareParts[0]?.unitPrice * 10 * 0.13).toLocaleString()}</div>
                </div>
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3">
                  <div className="text-[11px] text-cyan-400">合计金额</div>
                  <div className="mt-1 text-lg font-bold text-white tabular-nums">¥{Math.round(mockData.spareParts[0]?.unitPrice * 10 * 1.13).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-700 bg-slate-800/40 px-6 py-4">
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:bg-slate-700"
              >
                取消
              </button>
              <button className="rounded-xl bg-gradient-to-r from-slate-600 to-slate-700 px-5 py-2.5 text-sm font-medium text-white transition hover:from-slate-500 hover:to-slate-600">
                保存草稿
              </button>
              <button className="rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:shadow-cyan-500/40">
                提交审批
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PurchasePage() {
  const [tab, setTab] = useState<TabKey>('inquiry');

  const tabs: { key: TabKey; label: string; desc: string; icon: typeof Search }[] = [
    { key: 'inquiry', label: '供应商询价', desc: '备件搜索 · 报价对比 · 推荐选择', icon: Search },
    { key: 'po', label: 'PO占位管理', desc: '订单跟踪 · 状态流转 · 创建占位', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-[1600px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20">
                <ShoppingCart className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">采购联动中心</h1>
                <p className="mt-0.5 text-sm text-slate-400">Procurement · 智能寻源 · 比价决策 · 流程闭环</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <BarChart3 className="h-3.5 w-3.5" />
            <span>本月采购额：¥287,650 · 在途订单：{mockData.purchaseOrders.filter(p => p.status === POStatus.ORDERED || p.status === POStatus.PARTIAL_RECEIVED).length} 笔</span>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/60 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="border-b border-slate-800 px-6 py-3">
            <div className="flex flex-wrap gap-1">
              {tabs.map((t) => {
                const active = tab === t.key;
                const Icon = t.icon;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={cn(
                      'group relative flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition',
                      active ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50',
                    )}
                  >
                    <Icon className={cn('h-4 w-4 transition', active ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300')} />
                    <div className="text-left">
                      <div>{t.label}</div>
                      <div className="mt-0.5 text-[10px] font-normal text-slate-500">{t.desc}</div>
                    </div>
                    {active && (
                      <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6">
            {tab === 'inquiry' && <InquiryTab />}
            {tab === 'po' && <POTab />}
          </div>
        </section>
      </div>
    </div>
  );
}

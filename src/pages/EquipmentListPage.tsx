import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Filter, QrCode, ChevronLeft, ChevronRight,
  Cpu, ListFilter, X, Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  equipments, statusMap, type Equipment, type EquipmentStatus,
} from '@/mocks/equipment';

const statusFilters: Array<{ key: EquipmentStatus | 'all'; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'running', label: '运行中' },
  { key: 'idle', label: '待机' },
  { key: 'maintenance', label: '维护中' },
  { key: 'fault', label: '故障' },
  { key: 'offline', label: '离线' },
];

export default function EquipmentListPage() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<EquipmentStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const categories = useMemo<string[]>(() => {
    const set = new Set<string>(equipments.map(e => e.category));
    return Array.from(set);
  }, []);

  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredData = useMemo(() => {
    return equipments.filter(eq => {
      if (statusFilter !== 'all' && eq.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && eq.category !== categoryFilter) return false;
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        return (
          eq.code.toLowerCase().includes(term) ||
          eq.name.toLowerCase().includes(term) ||
          eq.location.toLowerCase().includes(term) ||
          eq.workshop.toLowerCase().includes(term) ||
          eq.manufacturer.toLowerCase().includes(term)
        );
      }
      return true;
    });
  }, [statusFilter, categoryFilter, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const showQRModal = (eq: Equipment) => {
    alert(`二维码弹窗:\n设备编码: ${eq.code}\n设备名称: ${eq.name}\n访问链接: /equipment/${eq.id}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-[1600px] mx-auto space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">设备台账</h1>
            <p className="mt-1 text-sm text-slate-500">
              共 {equipments.length} 台设备，当前筛选 {filteredData.length} 条
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="relative flex-1 w-full lg:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="搜索设备编码、名称、位置、车间、厂商..."
                value={searchTerm}
                onChange={e => { setSearchTerm(e.target.value); setPage(1); }}
                className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => { setSearchTerm(''); setPage(1); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors"
                >
                  <X className="w-3 h-3 text-slate-500" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs text-slate-600 font-medium">分类:</span>
                <select
                  value={categoryFilter}
                  onChange={e => { setCategoryFilter(e.target.value); setPage(1); }}
                  className="bg-transparent text-sm py-1 pr-2 focus:outline-none cursor-pointer text-slate-700"
                >
                  <option value="all">全部分类</option>
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50">
                <ListFilter className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs text-slate-600 font-medium">状态:</span>
                <select
                  value={statusFilter}
                  onChange={e => { setStatusFilter(e.target.value as EquipmentStatus | 'all'); setPage(1); }}
                  className="bg-transparent text-sm py-1 pr-2 focus:outline-none cursor-pointer text-slate-700"
                >
                  {statusFilters.map(f => (
                    <option key={f.key} value={f.key}>{f.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {statusFilters.map(f => {
              const count = f.key === 'all'
                ? equipments.length
                : equipments.filter(e => e.status === f.key).length;
              const isActive = statusFilter === f.key;
              const statusCfg = f.key !== 'all' ? statusMap[f.key] : null;
              return (
                <button
                  key={f.key}
                  onClick={() => { setStatusFilter(f.key); setPage(1); }}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                    isActive
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50',
                  )}
                >
                  {statusCfg && (
                    <span className={cn('w-1.5 h-1.5 rounded-full', statusCfg.dotColor)} />
                  )}
                  {f.label}
                  <span className={cn(
                    'px-1.5 py-0.5 rounded text-[10px]',
                    isActive ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500',
                  )}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    设备编码
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    设备名称
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    分类
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    状态
                  </th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    运行小时
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    安装日期
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    位置
                  </th>
                  <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3.5">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageData.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                          <Cpu className="w-7 h-7 text-slate-400" />
                        </div>
                        <p className="text-sm font-medium text-slate-500">暂无匹配的设备数据</p>
                        <p className="text-xs text-slate-400">请尝试调整筛选条件</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  pageData.map((eq: Equipment) => {
                    const s = statusMap[eq.status];
                    return (
                      <tr
                        key={eq.id}
                        onClick={() => navigate(`/equipment/${eq.id}`)}
                        className="hover:bg-indigo-50/50 transition-colors cursor-pointer group"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                              <Cpu className="w-4 h-4 text-slate-500 group-hover:text-indigo-600" />
                            </div>
                            <span className="text-sm font-mono font-semibold text-slate-900">{eq.code}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div>
                            <div className="text-sm font-medium text-slate-900">{eq.name}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{eq.manufacturer} · {eq.model}</div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                            {eq.category}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className={cn(
                            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium',
                            s.bgColor, s.color,
                          )}>
                            <span className={cn('w-1.5 h-1.5 rounded-full', s.dotColor)} />
                            {s.label}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <span className="text-sm font-semibold text-slate-900 tabular-nums">
                            {eq.runHours.toLocaleString()}
                          </span>
                          <span className="text-xs text-slate-400 ml-0.5">h</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-sm text-slate-600 tabular-nums">{eq.installDate}</span>
                        </td>
                        <td className="px-5 py-4">
                          <div>
                            <div className="text-sm text-slate-700">{eq.location}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{eq.workshop}</div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={(e) => { e.stopPropagation(); showQRModal(eq); }}
                              className="p-1.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all group/qr"
                              title="查看二维码"
                            >
                              <QrCode className="w-4 h-4 text-slate-500 group-hover/qr:text-indigo-600" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); navigate(`/equipment/${eq.id}`); }}
                              className="p-1.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all group/eye"
                              title="查看详情"
                            >
                              <Eye className="w-4 h-4 text-slate-500 group-hover/eye:text-indigo-600" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 bg-slate-50/50">
            <div className="text-sm text-slate-500">
              显示 <span className="font-medium text-slate-700">
                {filteredData.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
              </span> - <span className="font-medium text-slate-700">
                {Math.min(currentPage * pageSize, filteredData.length)}
              </span> 条，共 <span className="font-medium text-slate-700">{filteredData.length}</span> 条
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className={cn(
                  'p-1.5 rounded-md border transition-all',
                  currentPage === 1
                    ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                    : 'border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300',
                )}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    'min-w-[32px] h-8 px-2.5 rounded-md text-sm font-medium transition-all',
                    currentPage === p
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white border border-transparent hover:border-slate-200',
                  )}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className={cn(
                  'p-1.5 rounded-md border transition-all',
                  currentPage === totalPages
                    ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                    : 'border-slate-200 text-slate-600 hover:bg-white hover:border-slate-300',
                )}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

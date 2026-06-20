import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Cpu, Calendar, MapPin, Building2, Factory,
  Gauge, Activity, Wrench, Clock, QrCode, ChevronDown, ChevronRight,
  FileText, AlertCircle, ShieldCheck, Box, History,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  getEquipmentById, statusMap, bomStructure, maintenanceHistory, downtimeRecords,
  type BOMNode, type MaintenanceRecord, type DowntimeRecord,
} from '@/mocks/equipment';

type TabKey = 'overview' | 'bom' | 'maintenance' | 'downtime';

const tabs: Array<{ key: TabKey; label: string; icon: typeof FileText }> = [
  { key: 'overview', label: '概览', icon: FileText },
  { key: 'bom', label: 'BOM结构', icon: Box },
  { key: 'maintenance', label: '维护历史', icon: ShieldCheck },
  { key: 'downtime', label: '停机记录', icon: History },
];

const maintenanceTypeMap: Record<MaintenanceRecord['type'], { label: string; color: string; bg: string; dot: string }> = {
  preventive: { label: '预防性维护', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', dot: 'bg-emerald-500' },
  corrective: { label: '修复性维护', color: 'text-red-700', bg: 'bg-red-50 border-red-200', dot: 'bg-red-500' },
  inspection: { label: '检测/校准', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200', dot: 'bg-blue-500' },
};

const downtimeCategoryMap: Record<string, { color: string; bg: string }> = {
  '机械故障': { color: 'text-red-700', bg: 'bg-red-50' },
  '计划维护': { color: 'text-blue-700', bg: 'bg-blue-50' },
  '电气故障': { color: 'text-amber-700', bg: 'bg-amber-50' },
  '辅助系统': { color: 'text-purple-700', bg: 'bg-purple-50' },
};

interface InfoItemProps {
  icon: typeof Cpu;
  label: string;
  value: string;
  iconColor?: string;
  iconBg?: string;
}

function InfoItem({ icon: Icon, label, value, iconColor = 'text-indigo-600', iconBg = 'bg-indigo-50' }: InfoItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center shrink-0', iconBg)}>
        <Icon className={cn('w-4.5 h-4.5', iconColor)} />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-slate-500">{label}</div>
        <div className="text-sm font-semibold text-slate-900 mt-0.5 truncate">{value}</div>
      </div>
    </div>
  );
}

interface MetricCardProps {
  icon: typeof Gauge;
  label: string;
  value: string;
  unit: string;
  color: { bg: string; fg: string };
}

function MetricCard({ icon: Icon, label, value, unit, color }: MetricCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2.5 mb-3">
        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', color.bg)}>
          <Icon className={cn('w-4 h-4', color.fg)} />
        </div>
        <span className="text-xs font-medium text-slate-500">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-900 tracking-tight tabular-nums">{value}</span>
        <span className="text-xs font-medium text-slate-400">{unit}</span>
      </div>
    </div>
  );
}

interface BOMTreeItemProps {
  node: BOMNode;
  level: number;
  expandedNodes: Set<string>;
  onToggle: (id: string) => void;
}

function BOMTreeItem({ node, level, expandedNodes, onToggle }: BOMTreeItemProps) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedNodes.has(node.id);
  const hasNoLevelBg = level === 0;

  return (
    <div>
      <div
        className={cn(
          'flex items-center gap-2 py-2.5 px-3 rounded-lg cursor-pointer transition-all hover:bg-indigo-50/60 border border-transparent hover:border-indigo-100',
          hasNoLevelBg && 'bg-slate-50 hover:bg-slate-100 border-slate-100',
          level > 0 && 'ml-2',
        )}
        style={{ paddingLeft: `${level * 20 + 12}px` }}
        onClick={() => hasChildren && onToggle(node.id)}
      >
        <div className="w-5 h-5 flex items-center justify-center shrink-0">
          {hasChildren ? (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-500" />
            )
          ) : (
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 ml-1.5" />
          )}
        </div>
        <Box className={cn(
          'w-4 h-4 shrink-0',
          hasChildren ? 'text-indigo-500' : 'text-slate-400',
        )} />
        <div className="flex-1 min-w-0 flex items-center gap-3">
          <div className="min-w-0">
            <div className="text-sm font-medium text-slate-900 truncate">{node.name}</div>
            <div className="text-xs text-slate-400 font-mono mt-0.5">{node.code}</div>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-sm font-semibold text-indigo-600 tabular-nums">{node.quantity}</span>
          <span className="text-xs text-slate-400">{node.unit}</span>
        </div>
      </div>
      {hasChildren && isExpanded && (
        <div className="mt-0.5">
          {node.children!.map(child => (
            <BOMTreeItem
              key={child.id}
              node={child}
              level={level + 1}
              expandedNodes={expandedNodes}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function EquipmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(
    new Set(['bom-1', 'bom-1-1', 'bom-1-2', 'bom-1-3', 'bom-1-4', 'bom-1-5']),
  );

  const equipment = useMemo(() => (id ? getEquipmentById(id) : undefined), [id]);

  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  };

  const expandAll = () => {
    const all: string[] = [];
    const collect = (nodes: BOMNode[]) => {
      nodes.forEach(n => {
        if (n.children) {
          all.push(n.id);
          collect(n.children);
        }
      });
    };
    collect(bomStructure);
    setExpandedNodes(new Set(all));
  };

  const collapseAll = () => setExpandedNodes(new Set());

  if (!equipment) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-slate-400" />
          </div>
          <h2 className="text-lg font-semibold text-slate-800">设备未找到</h2>
          <p className="mt-1 text-sm text-slate-500 mb-4">无法找到 ID 为 {id} 的设备</p>
          <button
            onClick={() => navigate('/equipment')}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回列表
          </button>
        </div>
      </div>
    );
  }

  const s = statusMap[equipment.status];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-[1400px] mx-auto p-6 space-y-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/equipment')}
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-slate-700 hover:border-slate-300 transition-all"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                {equipment.code}
              </span>
              <div className={cn(
                'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium',
                s.bgColor, s.color,
              )}>
                <span className={cn('w-1.5 h-1.5 rounded-full', s.dotColor)} />
                {s.label}
              </div>
            </div>
            <h1 className="mt-1.5 text-xl font-bold text-slate-900 truncate">{equipment.name}</h1>
          </div>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all">
            <QrCode className="w-4 h-4" />
            设备二维码
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 px-2">
            <nav className="flex items-center gap-1 overflow-x-auto">
              {tabs.map(tab => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={cn(
                      'relative inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium whitespace-nowrap transition-colors',
                      isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700',
                    )}
                  >
                    <TabIcon className={cn('w-4 h-4', isActive ? 'text-indigo-600' : 'text-slate-400')} />
                    {tab.label}
                    {isActive && (
                      <div className="absolute bottom-0 left-3 right-3 h-0.5 bg-indigo-600 rounded-t" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <MetricCard
                    icon={Gauge}
                    label="设备综合效率"
                    value={equipment.oee.toFixed(1)}
                    unit="%"
                    color={{ bg: 'bg-indigo-50', fg: 'text-indigo-600' }}
                  />
                  <MetricCard
                    icon={Activity}
                    label="平均无故障时间"
                    value={equipment.mtbf.toString()}
                    unit="小时"
                    color={{ bg: 'bg-emerald-50', fg: 'text-emerald-600' }}
                  />
                  <MetricCard
                    icon={Wrench}
                    label="平均修复时间"
                    value={equipment.mttr.toFixed(1)}
                    unit="小时"
                    color={{ bg: 'bg-orange-50', fg: 'text-orange-600' }}
                  />
                  <MetricCard
                    icon={Clock}
                    label="设备可用率"
                    value={equipment.availability.toFixed(1)}
                    unit="%"
                    color={{ bg: 'bg-sky-50', fg: 'text-sky-600' }}
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-slate-50/50 rounded-xl border border-slate-200 p-5">
                    <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <div className="w-1 h-4 bg-indigo-500 rounded-full" />
                      基本信息
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                      <InfoItem icon={Cpu} label="设备编码" value={equipment.code} />
                      <InfoItem icon={Building2} label="设备分类" value={equipment.category} iconBg="bg-emerald-50" iconColor="text-emerald-600" />
                      <InfoItem icon={Factory} label="生产厂商" value={equipment.manufacturer} iconBg="bg-purple-50" iconColor="text-purple-600" />
                      <InfoItem icon={Box} label="设备型号" value={equipment.model} iconBg="bg-amber-50" iconColor="text-amber-600" />
                      <InfoItem icon={Calendar} label="安装日期" value={equipment.installDate} iconBg="bg-sky-50" iconColor="text-sky-600" />
                      <InfoItem icon={Clock} label="累计运行" value={`${equipment.runHours.toLocaleString()} 小时`} iconBg="bg-rose-50" iconColor="text-rose-600" />
                    </div>
                  </div>

                  <div className="bg-slate-50/50 rounded-xl border border-slate-200 p-5">
                    <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <div className="w-1 h-4 bg-emerald-500 rounded-full" />
                      位置信息
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                      <InfoItem icon={MapPin} label="工位位置" value={equipment.location} iconBg="bg-indigo-50" iconColor="text-indigo-600" />
                      <InfoItem icon={Factory} label="所属车间" value={equipment.workshop} iconBg="bg-teal-50" iconColor="text-teal-600" />
                    </div>
                    <div className="mt-5 pt-5 border-t border-slate-200">
                      <div className="aspect-[16/7] rounded-lg bg-gradient-to-br from-slate-100 via-slate-50 to-indigo-50 border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-40">
                          <div className="absolute left-8 top-6 right-8 h-px bg-slate-300" />
                          <div className="absolute left-8 top-14 right-8 h-px bg-slate-300" />
                          <div className="absolute left-8 top-22 right-8 h-px bg-slate-300" />
                          <div className="absolute left-1/4 top-6 bottom-6 w-px bg-slate-300" />
                          <div className="absolute left-1/2 top-6 bottom-6 w-px bg-slate-300" />
                          <div className="absolute left-3/4 top-6 bottom-6 w-px bg-slate-300" />
                        </div>
                        <div className="relative z-10 flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
                            <Cpu className="w-6 h-6" />
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-semibold text-slate-900">{equipment.code}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{equipment.location}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bom' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">设备 BOM 结构</h3>
                    <p className="mt-0.5 text-xs text-slate-500">多层级物料清单展开，点击节点折叠/展开</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={expandAll}
                      className="text-xs px-3 py-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-medium"
                    >
                      全部展开
                    </button>
                    <button
                      onClick={collapseAll}
                      className="text-xs px-3 py-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all font-medium"
                    >
                      全部折叠
                    </button>
                  </div>
                </div>
                <div className="bg-slate-50/50 rounded-xl border border-slate-200 p-4">
                  <div className="grid grid-cols-12 gap-2 px-3 py-2 border-b border-slate-200 mb-2">
                    <div className="col-span-9 text-xs font-semibold text-slate-500 uppercase tracking-wider">物料名称 / 编码</div>
                    <div className="col-span-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider pr-2">数量</div>
                  </div>
                  <div className="space-y-0.5">
                    {bomStructure.map(node => (
                      <BOMTreeItem
                        key={node.id}
                        node={node}
                        level={0}
                        expandedNodes={expandedNodes}
                        onToggle={toggleNode}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'maintenance' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">维护历史时间轴</h3>
                  <p className="mt-0.5 text-xs text-slate-500">共 {maintenanceHistory.length} 条维护记录</p>
                </div>
                <div className="relative pl-6">
                  <div className="absolute left-2.5 top-3 bottom-3 w-px bg-slate-200" />
                  <div className="space-y-5">
                    {maintenanceHistory.map((record, idx) => {
                      const typeCfg = maintenanceTypeMap[record.type];
                      const isLast = idx === maintenanceHistory.length - 1;
                      return (
                        <div key={record.id} className="relative">
                          <div className={cn(
                            'absolute -left-5 top-1.5 w-5 h-5 rounded-full border-2 border-white shadow-sm flex items-center justify-center z-10',
                            typeCfg.dot,
                          )}>
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          </div>
                          {!isLast && (
                            <div className="absolute -left-[14px] top-7 w-px h-[calc(100%+8px)] bg-slate-200" />
                          )}
                          <div className={cn(
                            'rounded-xl border p-4 transition-all hover:shadow-md',
                            typeCfg.bg,
                          )}>
                            <div className="flex items-start justify-between gap-3 flex-wrap">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className={cn('text-xs px-2 py-0.5 rounded-md font-medium', typeCfg.bg, typeCfg.color, 'border border-current/20')}>
                                    {typeCfg.label}
                                  </span>
                                  <h4 className="text-sm font-semibold text-slate-900">{record.title}</h4>
                                </div>
                                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{record.description}</p>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="text-xs text-slate-500">{record.date}</div>
                                <div className="mt-1 flex items-center justify-end gap-2 text-xs">
                                  <span className="text-slate-500">操作人:</span>
                                  <span className="font-medium text-slate-700">{record.operator}</span>
                                </div>
                                <div className="mt-0.5 flex items-center justify-end gap-2 text-xs">
                                  <span className="text-slate-500">耗时:</span>
                                  <span className="font-semibold text-indigo-600 tabular-nums">{record.duration} 小时</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'downtime' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">停机记录</h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    共 {downtimeRecords.length} 条停机记录，累计停机 <span className="font-semibold text-slate-700 tabular-nums">
                      {(downtimeRecords.reduce((s, r) => s + r.duration, 0) / 60).toFixed(1)}
                    </span> 小时
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">日期</th>
                          <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">开始时间</th>
                          <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">结束时间</th>
                          <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">停机时长</th>
                          <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">类别</th>
                          <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-5 py-3">原因说明</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {downtimeRecords.map((rec: DowntimeRecord) => {
                          const catCfg = downtimeCategoryMap[rec.category] || { color: 'text-slate-700', bg: 'bg-slate-50' };
                          const hours = Math.floor(rec.duration / 60);
                          const mins = rec.duration % 60;
                          return (
                            <tr key={rec.id} className="hover:bg-slate-50 transition-colors">
                              <td className="px-5 py-3.5">
                                <span className="text-sm text-slate-700 tabular-nums">{rec.date}</span>
                              </td>
                              <td className="px-5 py-3.5">
                                <span className="text-sm text-slate-600 tabular-nums font-mono">{rec.startTime}</span>
                              </td>
                              <td className="px-5 py-3.5">
                                <span className="text-sm text-slate-600 tabular-nums font-mono">{rec.endTime}</span>
                              </td>
                              <td className="px-5 py-3.5 text-right">
                                <span className="text-sm font-semibold text-red-600 tabular-nums">
                                  {hours > 0 ? `${hours}h${mins > 0 ? ` ${mins}m` : ''}` : `${mins}m`}
                                </span>
                              </td>
                              <td className="px-5 py-3.5">
                                <span className={cn(
                                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                                  catCfg.bg, catCfg.color,
                                )}>
                                  {rec.category}
                                </span>
                              </td>
                              <td className="px-5 py-3.5">
                                <span className="text-sm text-slate-700">{rec.reason}</span>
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
      </div>
    </div>
  );
}

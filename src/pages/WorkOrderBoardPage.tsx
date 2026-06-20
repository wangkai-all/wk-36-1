import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Wrench, User, Clock, Calendar, Package, ChevronRight,
  AlertCircle, Gauge, Filter, Search, Layers3, CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockData } from '@/mocks';
import {
  WorkOrder, WorkOrderStatus, WorkOrderPriority,
} from '@/types';
import { format, isBefore, parseISO } from 'date-fns';

type BoardColumn = 'PENDING' | 'IN_PROGRESS' | 'PENDING_ACCEPTANCE' | 'CLOSED';

const columnConfig: Record<BoardColumn, {
  title: string;
  subtitle: string;
  icon: typeof Layers3;
  headerBg: string;
  headerText: string;
  accent: string;
  dotColor: string;
  emptyText: string;
}> = {
  PENDING: {
    title: '待派工',
    subtitle: '等待分配人员',
    icon: Clock,
    headerBg: 'bg-slate-100',
    headerText: 'text-slate-700',
    accent: 'border-slate-300',
    dotColor: 'bg-slate-500',
    emptyText: '暂无待派工工单',
  },
  IN_PROGRESS: {
    title: '进行中',
    subtitle: '正在执行维修',
    icon: Wrench,
    headerBg: 'bg-blue-50',
    headerText: 'text-blue-700',
    accent: 'border-blue-300',
    dotColor: 'bg-blue-500',
    emptyText: '暂无进行中工单',
  },
  PENDING_ACCEPTANCE: {
    title: '待验收',
    subtitle: '等待质量验收',
    icon: Gauge,
    headerBg: 'bg-amber-50',
    headerText: 'text-amber-700',
    accent: 'border-amber-300',
    dotColor: 'bg-amber-500',
    emptyText: '暂无待验收工单',
  },
  CLOSED: {
    title: '已闭环',
    subtitle: '工单已完成',
    icon: CheckCircle2,
    headerBg: 'bg-emerald-50',
    headerText: 'text-emerald-700',
    accent: 'border-emerald-300',
    dotColor: 'bg-emerald-500',
    emptyText: '暂无已闭环工单',
  },
};

const priorityConfig: Record<WorkOrderPriority, {
  label: string;
  barColor: string;
  badgeBg: string;
  badgeText: string;
  icon: typeof AlertCircle;
}> = {
  CRITICAL: {
    label: '紧急',
    barColor: 'bg-gradient-to-r from-red-600 to-rose-500',
    badgeBg: 'bg-red-100',
    badgeText: 'text-red-700',
    icon: AlertCircle,
  },
  HIGH: {
    label: '高',
    barColor: 'bg-gradient-to-r from-orange-500 to-amber-500',
    badgeBg: 'bg-orange-100',
    badgeText: 'text-orange-700',
    icon: AlertCircle,
  },
  MEDIUM: {
    label: '中',
    barColor: 'bg-gradient-to-r from-blue-500 to-indigo-500',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-700',
    icon: AlertCircle,
  },
  LOW: {
    label: '低',
    barColor: 'bg-gradient-to-r from-slate-400 to-slate-500',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    icon: AlertCircle,
  },
};

function CheckCircle({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function mapStatusToColumn(status: WorkOrderStatus): BoardColumn {
  switch (status) {
    case WorkOrderStatus.PENDING:
      return 'PENDING';
    case WorkOrderStatus.IN_PROGRESS:
      return 'IN_PROGRESS';
    case WorkOrderStatus.COMPLETED:
      return 'PENDING_ACCEPTANCE';
    case WorkOrderStatus.CANCELLED:
      return 'CLOSED';
    default:
      return 'PENDING';
  }
}

function isOverdue(dueDate?: string): boolean {
  if (!dueDate) return false;
  return isBefore(parseISO(dueDate), new Date());
}

interface WorkOrderCardProps {
  workOrder: WorkOrder;
  onClick?: () => void;
  isDragging?: boolean;
}

function WorkOrderCard({ workOrder, onClick, isDragging }: WorkOrderCardProps) {
  const priority = priorityConfig[workOrder.priority];
  const overdue = workOrder.status !== WorkOrderStatus.COMPLETED && workOrder.status !== WorkOrderStatus.CANCELLED && isOverdue(workOrder.dueDate);
  const partsCount = workOrder.partsUsed?.length ?? 0;
  const estHours = Math.round((workOrder.estimatedDurationMinutes ?? 0) / 60);
  const PriorityIcon = priority.icon;

  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative bg-white rounded-xl border border-slate-200 overflow-hidden cursor-pointer transition-all',
        'hover:shadow-xl hover:-translate-y-0.5 hover:border-slate-300',
        isDragging && 'shadow-2xl scale-[1.02] border-indigo-400 rotate-1',
      )}
    >
      <div className={cn('h-1.5 w-full', priority.barColor)} />

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={cn('inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold', priority.badgeBg, priority.badgeText)}>
                <PriorityIcon className="w-2.5 h-2.5" />
                {priority.label}
              </span>
              {overdue && (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 animate-pulse">
                  <AlertCircle className="w-2.5 h-2.5" />
                  已逾期
                </span>
              )}
            </div>
            <h4 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-indigo-700 transition-colors">
              {workOrder.title}
            </h4>
            <p className="mt-0.5 text-[10px] font-mono text-slate-400">{workOrder.code}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1" />
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-50 border border-slate-100">
          <Layers3 className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-700 truncate">
              {workOrder.equipment?.name ?? '未知设备'}
            </p>
            <p className="text-[10px] text-slate-400 truncate">
              {workOrder.equipment?.code} · {workOrder.equipment?.location}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5 text-xs">
            <User className="w-3 h-3 text-slate-400 flex-shrink-0" />
            <span className={cn('truncate', workOrder.assignedTo ? 'text-slate-700' : 'text-slate-400')}>
              {workOrder.assignedTo ?? '未分配'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className="w-3 h-3 text-slate-400 flex-shrink-0" />
            <span className="text-slate-700 tabular-nums">{estHours}h</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 text-xs">
            <Calendar className={cn('w-3 h-3 flex-shrink-0', overdue ? 'text-red-500' : 'text-slate-400')} />
            <span className={cn('tabular-nums', overdue ? 'text-red-600 font-semibold' : 'text-slate-600')}>
              {workOrder.dueDate ? format(parseISO(workOrder.dueDate), 'MM-dd') : '--'}
            </span>
          </div>
          {partsCount > 0 && (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-semibold">
              <Package className="w-2.5 h-2.5" />
              {partsCount}件
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SortableCard({ workOrder, onClick }: WorkOrderCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: workOrder.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <WorkOrderCard workOrder={workOrder} onClick={onClick} isDragging={isDragging} />
    </div>
  );
}

interface BoardColumnProps {
  id: BoardColumn;
  items: WorkOrder[];
  onCardClick: (id: string) => void;
}

function BoardColumnComponent({ id, items, onCardClick }: BoardColumnProps) {
  const config = columnConfig[id];
  const ColIcon = config.icon;

  return (
    <div className="flex flex-col min-h-0 flex-1 min-w-[280px]">
      <div className={cn('flex items-center justify-between px-4 py-3 rounded-t-xl border border-b-0', config.accent, config.headerBg)}>
        <div className="flex items-center gap-2.5">
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center bg-white shadow-sm', config.headerText)}>
            <ColIcon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className={cn('text-sm font-bold', config.headerText)}>{config.title}</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-white text-slate-600 shadow-sm tabular-nums">
                {items.length}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">{config.subtitle}</p>
          </div>
        </div>
        <div className={cn('w-2 h-2 rounded-full', config.dotColor)} />
      </div>

      <div className={cn(
        'flex-1 rounded-b-xl border border-t-0 p-3 space-y-3 overflow-y-auto',
        config.accent,
        'bg-gradient-to-b from-white/80 to-slate-50',
      )}
        style={{ minHeight: '500px' }}
      >
        <SortableContext items={items.map(i => i.id)} strategy={verticalListSortingStrategy}>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className={cn('w-16 h-16 rounded-2xl flex items-center justify-center mb-3', config.headerBg)}>
                <ColIcon className={cn('w-8 h-8', config.headerText, 'opacity-50')} />
              </div>
              <p className="text-sm text-slate-400 font-medium">{config.emptyText}</p>
              <p className="text-xs text-slate-300 mt-1">拖拽工单到此处</p>
            </div>
          ) : (
            items.map(wo => (
              <SortableCard
                key={wo.id}
                workOrder={wo}
                onClick={() => onCardClick(wo.id)}
              />
            ))
          )}
        </SortableContext>
      </div>
    </div>
  );
}

export default function WorkOrderBoardPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<WorkOrderPriority | 'ALL'>('ALL');
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const columns = useMemo(() => {
    const raw: Record<BoardColumn, WorkOrder[]> = {
      PENDING: [],
      IN_PROGRESS: [],
      PENDING_ACCEPTANCE: [],
      CLOSED: [],
    };

    let filtered = mockData.workOrders;

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(wo =>
        wo.title.toLowerCase().includes(term) ||
        wo.code.toLowerCase().includes(term) ||
        wo.equipment?.name.toLowerCase().includes(term),
      );
    }

    if (priorityFilter !== 'ALL') {
      filtered = filtered.filter(wo => wo.priority === priorityFilter);
    }

    filtered.forEach(wo => {
      const col = mapStatusToColumn(wo.status);
      raw[col].push(wo);
    });

    const order: BoardColumn[] = ['PENDING', 'IN_PROGRESS', 'PENDING_ACCEPTANCE', 'CLOSED'];
    order.forEach(col => {
      raw[col].sort((a, b) => {
        const priorityOrder = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
    });

    return raw;
  }, [searchTerm, priorityFilter]);

  const [boardData, setBoardData] = useState(columns);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    let activeCol: BoardColumn | null = null;
    let overCol: BoardColumn | null = null;
    let activeIndex = -1;
    let overIndex = -1;

    const colKeys = Object.keys(boardData) as BoardColumn[];
    for (const col of colKeys) {
      const ai = boardData[col].findIndex(w => w.id === activeId);
      if (ai !== -1) {
        activeCol = col;
        activeIndex = ai;
      }
      const oi = boardData[col].findIndex(w => w.id === overId);
      if (oi !== -1) {
        overCol = col;
        overIndex = oi;
      }
    }

    if (!activeCol || !overCol) return;

    setBoardData(prev => {
      const next = { ...prev };
      if (activeCol === overCol) {
        next[activeCol] = arrayMove(next[activeCol], activeIndex, overIndex);
      } else {
        const [moved] = next[activeCol].splice(activeIndex, 1);
        next[overCol].splice(overIndex, 0, moved);
      }
      return next;
    });
  };

  const activeWorkOrder = useMemo(() => {
    if (!activeId) return null;
    for (const col of Object.keys(boardData) as BoardColumn[]) {
      const found = boardData[col].find(w => w.id === activeId);
      if (found) return found;
    }
    return null;
  }, [activeId, boardData]);

  const totalCount = Object.values(boardData).reduce((s, arr) => s + arr.length, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-[1800px] px-6 py-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 shadow-lg shadow-indigo-500/25">
                <Wrench className="h-5.5 w-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">工单看板</h1>
                <p className="mt-0.5 text-sm text-slate-500">
                  Work Order Board · 四象限拖拽管理 · 共 <span className="font-bold text-indigo-600 tabular-nums">{totalCount}</span> 张工单
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="搜索工单标题/编号/设备..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 w-64 transition-all"
              />
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
              <Filter className="w-4 h-4 text-slate-400 ml-2" />
              <select
                value={priorityFilter}
                onChange={e => setPriorityFilter(e.target.value as WorkOrderPriority | 'ALL')}
                className="px-2 py-1.5 text-sm bg-transparent focus:outline-none text-slate-700 cursor-pointer"
              >
                <option value="ALL">全部优先级</option>
                <option value="CRITICAL">紧急</option>
                <option value="HIGH">高</option>
                <option value="MEDIUM">中</option>
                <option value="LOW">低</option>
              </select>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {(Object.keys(columnConfig) as BoardColumn[]).map(col => {
            const cfg = columnConfig[col];
            const ColIcon = cfg.icon;
            const count = boardData[col].length;
            return (
              <div
                key={col}
                className={cn('rounded-xl border p-4 bg-white shadow-sm hover:shadow-md transition-shadow', cfg.accent)}
              >
                <div className="flex items-center justify-between">
                  <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', cfg.headerBg)}>
                    <ColIcon className={cn('w-4.5 h-4.5', cfg.headerText)} />
                  </div>
                  <span className="text-xs text-slate-400">工单</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">
                  {count}
                  <span className="ml-1 text-sm font-medium text-slate-400">张</span>
                </p>
                <div className="mt-2 flex items-center gap-1">
                  <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dotColor)} />
                  <span className={cn('text-xs font-medium', cfg.headerText)}>{cfg.title}</span>
                </div>
              </div>
            );
          })}
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 items-stretch overflow-x-auto pb-4">
            {(Object.keys(columnConfig) as BoardColumn[]).map(col => (
              <BoardColumnComponent
                key={col}
                id={col}
                items={boardData[col]}
                onCardClick={(id) => navigate(`/work-order/${id}`)}
              />
            ))}
          </div>

          <DragOverlay dropAnimation={null}>
            {activeWorkOrder ? (
              <div className="opacity-90 w-[280px] rotate-2">
                <WorkOrderCard workOrder={activeWorkOrder} />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}

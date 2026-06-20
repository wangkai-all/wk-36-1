import {
  Equipment,
  EquipmentStatus,
  SparePart,
  PMPlan,
  PMTriggerType,
  WorkOrder,
  WorkOrderStatus,
  WorkOrderPriority,
  WorkOrderType,
  Supplier,
  PurchaseOrder,
  POStatus,
  Inventory,
  DowntimeRecord,
  PMTriggerPrediction,
  OEEHistoryRecord,
  Reservation,
  BOMNode,
  InventoryTransaction,
  InventoryMovementType,
  DashboardSummary,
} from '../types';

function randomId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals = 2): number {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
}

function formatDate(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString();
}

const equipmentNames = [
  { name: 'CNC加工中心', category: '加工设备', model: 'VMC-850', manufacturer: '沈阳机床' },
  { name: '数控车床', category: '加工设备', model: 'CK6140', manufacturer: '大连机床' },
  { name: '注塑机', category: '成型设备', model: 'HT-320', manufacturer: '海天国际' },
  { name: '工业机器人', category: '自动化设备', model: 'IRB-6700', manufacturer: 'ABB' },
  { name: '激光切割机', category: '加工设备', model: 'LP-3015', manufacturer: '大族激光' },
  { name: '冲压机', category: '成型设备', model: 'JH21-200', manufacturer: '扬力集团' },
  { name: '焊接机器人', category: '自动化设备', model: 'FD-V8', manufacturer: '松下' },
  { name: '涂装线', category: '表面处理', model: 'TL-2024', manufacturer: '杜尔' },
  { name: '装配流水线', category: '装配设备', model: 'ASL-50M', manufacturer: '西门子' },
  { name: '检测设备', category: '质检设备', model: 'CMM-564', manufacturer: '海克斯康' },
  { name: '空气压缩机', category: '辅助设备', model: 'GA-75', manufacturer: '阿特拉斯' },
  { name: '冷水机组', category: '辅助设备', model: 'YSCACAS25CEE', manufacturer: '约克' },
  { name: '冷却塔', category: '辅助设备', model: 'CT-100', manufacturer: '良机' },
  { name: '变压器', category: '电力设备', model: 'S11-800', manufacturer: '特变电工' },
  { name: '配电柜', category: '电力设备', model: 'GCK-0.4', manufacturer: '正泰电器' },
  { name: 'UPS电源', category: '电力设备', model: 'Galaxy 300', manufacturer: '施耐德' },
  { name: '传送带系统', category: '物流设备', model: 'CS-2000', manufacturer: '德马泰克' },
  { name: 'AGV小车', category: '物流设备', model: 'AGV-Q3', manufacturer: '极智嘉' },
  { name: '立体仓库', category: '仓储设备', model: 'ASRS-1000', manufacturer: '胜斐迩' },
  { name: '真空镀膜机', category: '表面处理', model: 'VPP-1250', manufacturer: '光驰' },
];

const sparePartNames = [
  { name: '主轴轴承', category: '机械部件', specification: '7014C', unit: '套', critical: true },
  { name: '伺服电机', category: '电气元件', specification: 'MSM042A1A', unit: '台', critical: true },
  { name: '滚珠丝杠', category: '机械部件', specification: 'DFU4010', unit: '根', critical: true },
  { name: '线性导轨', category: '机械部件', specification: 'HGW30CC', unit: '根', critical: false },
  { name: 'PLC控制器', category: '电气元件', specification: 'S7-1200', unit: '台', critical: true },
  { name: '触摸屏', category: '电气元件', specification: 'MT8071IP', unit: '台', critical: false },
  { name: '变频器', category: '电气元件', specification: 'MD380T5.5G', unit: '台', critical: true },
  { name: '电磁阀', category: '气动元件', specification: '4V210-08', unit: '个', critical: false },
  { name: '气缸', category: '气动元件', specification: 'SC63X200', unit: '个', critical: false },
  { name: '液压泵', category: '液压元件', specification: 'PV2R1-19', unit: '台', critical: true },
  { name: '密封圈套件', category: '密封件', specification: '标准件', unit: '套', critical: false },
  { name: '滤芯', category: '耗材', specification: 'HF30721', unit: '个', critical: false },
  { name: '润滑油', category: '耗材', specification: 'VG68', unit: '桶', critical: false },
  { name: '冷却风扇', category: '电气元件', specification: '4715MS', unit: '个', critical: false },
  { name: '继电器', category: '电气元件', specification: 'MY2N-J', unit: '个', critical: false },
  { name: '断路器', category: '电气元件', specification: 'C65N-C16', unit: '个', critical: false },
  { name: '接近开关', category: '传感器', specification: 'E2E-X10D1', unit: '个', critical: false },
  { name: '压力传感器', category: '传感器', specification: 'PT-506', unit: '个', critical: false },
  { name: '温度传感器', category: '传感器', specification: 'PT100', unit: '个', critical: false },
  { name: '编码器', category: '电气元件', specification: 'E6B2-CWZ6C', unit: '个', critical: true },
  { name: '切削刀具', category: '刀具', specification: 'APMT1604', unit: '片', critical: false },
  { name: '卡盘', category: '工装夹具', specification: '三爪250', unit: '个', critical: false },
  { name: '液压缸', category: '液压元件', specification: 'MOB80X200', unit: '个', critical: false },
  { name: '减压阀', category: '气动元件', specification: 'AR2000', unit: '个', critical: false },
  { name: '油雾器', category: '气动元件', specification: 'AL2000', unit: '个', critical: false },
  { name: '接触器', category: '电气元件', specification: 'CJX2-3210', unit: '个', critical: false },
  { name: '热继电器', category: '电气元件', specification: 'JR28-33', unit: '个', critical: false },
  { name: '开关电源', category: '电气元件', specification: 'S-240-24', unit: '台', critical: false },
  { name: '钢丝绳', category: '机械部件', specification: '8X19S', unit: '米', critical: false },
  { name: '链条', category: '机械部件', specification: '16A-1', unit: '米', critical: false },
  { name: '链轮', category: '机械部件', specification: '16A-20T', unit: '个', critical: false },
  { name: '皮带', category: '传动件', specification: 'HTD5M', unit: '条', critical: false },
  { name: '皮带轮', category: '传动件', specification: 'HT150', unit: '个', critical: false },
  { name: '齿轮', category: '传动件', specification: 'M2Z30', unit: '个', critical: false },
  { name: '齿条', category: '传动件', specification: 'M2-1000L', unit: '根', critical: false },
  { name: '联轴器', category: '传动件', specification: 'HL5', unit: '个', critical: false },
  { name: '缓冲器', category: '气动元件', specification: 'AC2525', unit: '个', critical: false },
  { name: '真空吸盘', category: '气动元件', specification: 'PJG-50', unit: '个', critical: false },
  { name: '真空发生器', category: '气动元件', specification: 'ZH10BS', unit: '个', critical: false },
  { name: '消声器', category: '气动元件', specification: 'BSL-02', unit: '个', critical: false },
  { name: '气管', category: '气动元件', specification: 'PU-8X5', unit: '米', critical: false },
  { name: '快速接头', category: '气动元件', specification: 'PC8-02', unit: '个', critical: false },
  { name: '润滑泵', category: '机械部件', specification: 'AMO-II-150S', unit: '台', critical: false },
  { name: '分配器', category: '机械部件', specification: 'JPQ1-12', unit: '个', critical: false },
  { name: '油冷却器', category: '液压元件', specification: 'AH1470', unit: '台', critical: false },
  { name: '水冷机滤芯', category: '耗材', specification: '5μm', unit: '个', critical: false },
  { name: '除尘器滤芯', category: '耗材', specification: '3266', unit: '个', critical: false },
  { name: '机床照明灯', category: '电气元件', specification: 'LED-24V', unit: '套', critical: false },
  { name: '三色警示灯', category: '电气元件', specification: 'STP5-24', unit: '个', critical: false },
  { name: '蜂鸣器', category: '电气元件', specification: 'HRB-N80', unit: '个', critical: false },
];

const supplierNames = [
  { name: '上海精密机械有限公司', category: '机械部件', contact: '张经理' },
  { name: '深圳自动化科技有限公司', category: '电气元件', contact: '李工' },
  { name: '广州气动元件有限公司', category: '气动元件', contact: '王总' },
  { name: '苏州液压设备有限公司', category: '液压元件', contact: '赵工' },
  { name: '北京工控电子有限公司', category: '综合供应商', contact: '孙经理' },
];

const locations = ['A区-01', 'A区-02', 'A区-03', 'B区-01', 'B区-02', 'B区-03', 'C区-01', 'C区-02', 'C区-03', 'D区-01'];
const areas = ['机加工车间', '注塑车间', '装配车间', '喷涂车间', '仓储区', '动力站', '检测中心'];
const operators = ['陈师傅', '刘师傅', '周师傅', '吴师傅', '郑师傅', '孙师傅', '钱师傅', '赵师傅'];
const teams = ['甲班维修组', '乙班维修组', '丙班维修组', '电气组', '液压组', '机械组'];
const reasons = ['正常磨损', '润滑不足', '过载运行', '环境因素', '操作不当', '维护不当', '零件老化', '电气故障'];

function createEquipmentFactory(): Equipment[] {
  const equipments: Equipment[] = [];
  const statuses = Object.values(EquipmentStatus);
  const statusWeights = [0.45, 0.15, 0.15, 0.1, 0.15];

  for (let i = 0; i < 20; i++) {
    const template = equipmentNames[i % equipmentNames.length];
    let r = Math.random();
    let cumulative = 0;
    let statusIndex = 0;
    for (let j = 0; j < statusWeights.length; j++) {
      cumulative += statusWeights[j];
      if (r <= cumulative) {
        statusIndex = j;
        break;
      }
    }
    const status = statuses[statusIndex];
    const totalRunHours = randomInt(1000, 45000);
    const availability = randomFloat(85, 99, 1);
    const performance = randomFloat(80, 98, 1);
    const quality = randomFloat(92, 99.9, 1);
    const oee = parseFloat((availability * performance * quality / 10000).toFixed(2));

    equipments.push({
      id: randomId('EQ'),
      code: `EQ-${String(i + 1).padStart(4, '0')}`,
      name: `${template.name} #${i + 1}`,
      category: template.category,
      model: template.model,
      manufacturer: template.manufacturer,
      serialNumber: `SN${randomInt(100000, 999999)}`,
      location: randomChoice(locations),
      area: randomChoice(areas),
      status,
      installDate: randomDate(new Date(2018, 0, 1), new Date(2023, 11, 31)),
      lastMaintenanceDate: status === EquipmentStatus.MAINTENANCE ? formatDate(-randomInt(1, 10)) : formatDate(-randomInt(10, 180)),
      nextMaintenanceDate: formatDate(randomInt(5, 90)),
      totalRunHours,
      currentRunHours: status === EquipmentStatus.RUNNING ? randomInt(1, 24) : 0,
      oee,
      availability,
      performance,
      quality,
      temperature: status !== EquipmentStatus.OFFLINE ? randomFloat(25, 78, 1) : undefined,
      vibration: status !== EquipmentStatus.OFFLINE ? randomFloat(0.5, 8.5, 2) : undefined,
      pressure: status !== EquipmentStatus.OFFLINE ? randomFloat(0.3, 12.5, 2) : undefined,
      description: `${template.manufacturer}生产的${template.name}，型号${template.model}`,
      criticality: randomChoice(['A', 'A', 'B', 'B', 'B', 'C'] as const),
      operator: randomChoice(operators),
      maintenanceTeam: randomChoice(teams),
      createdAt: formatDate(-365 - i),
      updatedAt: formatDate(-i),
    });
  }
  return equipments;
}

function createSparePartFactory(): SparePart[] {
  const parts: SparePart[] = [];
  for (let i = 0; i < 50; i++) {
    const template = sparePartNames[i % sparePartNames.length];
    const variant = Math.floor(i / sparePartNames.length) + 1;
    const unitPrice = randomFloat(20, 8500, 2);
    const safetyStock = randomInt(2, 20);
    const maxStock = safetyStock * randomInt(4, 8);
    const currentStock = randomInt(0, maxStock);
    const reservedStock = Math.min(currentStock, randomInt(0, 5));

    parts.push({
      id: randomId('SP'),
      code: `SP-${String(i + 1).padStart(5, '0')}`,
      name: `${template.name}${variant > 1 ? ` (规格${variant})` : ''}`,
      category: template.category,
      specification: `${template.specification}-${variant}`,
      unit: template.unit,
      unitPrice,
      currency: 'CNY',
      safetyStock,
      reorderPoint: safetyStock * 2,
      maxStock,
      currentStock,
      reservedStock,
      availableStock: currentStock - reservedStock,
      location: randomChoice(locations),
      supplierIds: [randomInt(0, 4), randomInt(0, 4)].filter((v, i, a) => a.indexOf(v) === i).map(idx => `SUP-${String(idx + 1).padStart(4, '0')}`),
      isCritical: template.critical || Math.random() < 0.2,
      leadTimeDays: randomInt(1, 45),
      description: `${template.category} - ${template.name}`,
      createdAt: formatDate(-730 - i),
      updatedAt: formatDate(-i),
    });
  }
  return parts;
}

function createPMPlanFactory(equipments: Equipment[], parts: SparePart[]): PMPlan[] {
  const plans: PMPlan[] = [];
  const triggerTypes = [
    { type: PMTriggerType.TIME_BASED, count: 4 },
    { type: PMTriggerType.USAGE_BASED, count: 3 },
    { type: PMTriggerType.CONDITION_BASED, count: 3 },
  ];

  const planNames = {
    [PMTriggerType.TIME_BASED]: ['日常巡检', '月度保养', '季度深度保养', '年度大修'],
    [PMTriggerType.USAGE_BASED]: ['运行500小时保养', '运行2000小时更换', '运行5000小时大修'],
    [PMTriggerType.CONDITION_BASED]: ['温度异常维护', '振动超限处理', '压力异常检修'],
  };

  let planId = 0;
  for (const tt of triggerTypes) {
    for (let i = 0; i < tt.count; i++) {
      const eq = equipments[planId % equipments.length];
      const selectedParts = parts.slice(planId * 2 % parts.length, (planId * 2 % parts.length) + randomInt(1, 3));
      const checkItemCount = randomInt(3, 6);
      const checkList = Array.from({ length: checkItemCount }, (_, idx) => ({
        id: randomId('CHK'),
        item: `${['检查', '清洁', '紧固', '润滑', '调整', '测试', '更换'][idx % 7]}${['润滑油', '过滤器', '密封件', '紧固件', '传动带', '电气接线', '传感器'][idx % 7]}`,
        isRequired: idx < checkItemCount - 1,
      }));

      plans.push({
        id: randomId('PM'),
        code: `PM-${String(planId + 1).padStart(4, '0')}`,
        name: `${eq.name.slice(0, 8)} - ${planNames[tt.type][i]}`,
        equipmentId: eq.id,
        equipment: eq,
        triggerType: tt.type,
        description: `针对${eq.name}的${planNames[tt.type][i]}计划`,
        frequencyDays: tt.type === PMTriggerType.TIME_BASED ? [7, 30, 90, 365][i] : undefined,
        frequencyHours: tt.type === PMTriggerType.USAGE_BASED ? [500, 2000, 5000][i] : undefined,
        thresholdValue: tt.type === PMTriggerType.CONDITION_BASED ? [65, 5.5, 8.0][i] : undefined,
        thresholdMetric: tt.type === PMTriggerType.CONDITION_BASED ? ['温度(°C)', '振动(mm/s)', '压力(MPa)'][i] : undefined,
        estimatedDurationMinutes: randomInt(60, 480),
        estimatedCost: randomFloat(500, 15000, 2),
        priority: randomChoice(Object.values(WorkOrderPriority)),
        maintenanceType: tt.type === PMTriggerType.CONDITION_BASED ? WorkOrderType.PREDICTIVE : WorkOrderType.PREVENTIVE,
        requiredParts: selectedParts.map(p => ({
          partId: p.id,
          part: p,
          quantity: randomInt(1, 4),
        })),
        checkList,
        lastExecutionDate: formatDate(-randomInt(10, 120)),
        nextExecutionDate: formatDate(randomInt(3, 60)),
        executionCount: randomInt(1, 25),
        isActive: Math.random() > 0.1,
        createdBy: randomChoice(operators),
        createdAt: formatDate(-365 - planId),
        updatedAt: formatDate(-planId),
      });
      planId++;
    }
  }
  return plans;
}

function createWorkOrderFactory(equipments: Equipment[], pmPlans: PMPlan[], parts: SparePart[]): WorkOrder[] {
  const workOrders: WorkOrder[] = [];
  const statuses = [
    WorkOrderStatus.PENDING, WorkOrderStatus.PENDING,
    WorkOrderStatus.IN_PROGRESS, WorkOrderStatus.IN_PROGRESS, WorkOrderStatus.IN_PROGRESS,
    WorkOrderStatus.COMPLETED, WorkOrderStatus.COMPLETED, WorkOrderStatus.COMPLETED, WorkOrderStatus.COMPLETED, WorkOrderStatus.COMPLETED,
    WorkOrderStatus.CANCELLED, WorkOrderStatus.CANCELLED,
    WorkOrderStatus.PENDING,
    WorkOrderStatus.IN_PROGRESS,
    WorkOrderStatus.COMPLETED,
  ];

  const titles = [
    '主轴异响检修', '液压系统泄漏维修', '电器柜散热故障处理', '传动带更换', '润滑油补充',
    '传感器校准', '控制面板维修', '夹具修复', '冷却系统维护', '气动系统调试',
    '紧急停机故障排查', '定期保养执行', '精度校准', '换油保养', '磨损部件更换',
  ];

  for (let i = 0; i < 15; i++) {
    const status = statuses[i];
    const eq = equipments[i % equipments.length];
    const usePMPlan = Math.random() > 0.4;
    const pmPlan = usePMPlan ? pmPlans[i % pmPlans.length] : undefined;
    const type = pmPlan ? pmPlan.maintenanceType : randomChoice([WorkOrderType.CORRECTIVE, WorkOrderType.EMERGENCY]);
    const estimatedCost = randomFloat(800, 25000, 2);
    const actualCost = status === WorkOrderStatus.COMPLETED ? estimatedCost * randomFloat(0.85, 1.2, 2) : undefined;
    const estimatedDuration = randomInt(90, 720);
    const actualDuration = status === WorkOrderStatus.COMPLETED ? Math.round(estimatedDuration * randomFloat(0.7, 1.3)) : undefined;

    const usedParts = parts.slice(i * 3 % parts.length, (i * 3 % parts.length) + randomInt(0, 4));
    const partsUsed = usedParts.map(p => ({
      partId: p.id,
      part: p,
      quantity: randomInt(1, 3),
      unitPrice: p.unitPrice,
    }));

    const checkListCount = randomInt(3, 6);
    const checkList = Array.from({ length: checkListCount }, (_, idx) => ({
      id: randomId('CHK'),
      item: `${['检查', '清洁', '紧固', '润滑', '调整', '测试'][idx % 6]}项目${idx + 1}`,
      isRequired: idx < checkListCount - 1,
      isCompleted: status === WorkOrderStatus.COMPLETED ? true : (status === WorkOrderStatus.IN_PROGRESS ? idx < 2 : false),
    }));

    workOrders.push({
      id: randomId('WO'),
      code: `WO-${String(i + 1).padStart(6, '0')}`,
      title: titles[i],
      description: `${titles[i]}任务，涉及${eq.name}的维修保养工作。`,
      equipmentId: eq.id,
      equipment: eq,
      pmPlanId: pmPlan?.id,
      pmPlan,
      status,
      type,
      priority: type === WorkOrderType.EMERGENCY ? WorkOrderPriority.CRITICAL : randomChoice(Object.values(WorkOrderPriority)),
      assignedTo: status !== WorkOrderStatus.PENDING && status !== WorkOrderStatus.CANCELLED ? randomChoice(operators) : undefined,
      maintenanceTeam: status !== WorkOrderStatus.CANCELLED ? randomChoice(teams) : undefined,
      estimatedDurationMinutes: estimatedDuration,
      actualDurationMinutes: actualDuration,
      scheduledDate: status === WorkOrderStatus.PENDING ? formatDate(randomInt(1, 10)) : formatDate(-randomInt(1, 30)),
      startedDate: status === WorkOrderStatus.IN_PROGRESS || status === WorkOrderStatus.COMPLETED ? formatDate(-randomInt(1, 20)) : undefined,
      completedDate: status === WorkOrderStatus.COMPLETED ? formatDate(-randomInt(0, 5)) : undefined,
      dueDate: formatDate(randomInt(-5, 15)),
      estimatedCost,
      actualCost,
      partsUsed,
      checkList,
      faultReport: type === WorkOrderType.CORRECTIVE || type === WorkOrderType.EMERGENCY ? `设备${randomChoice(['运行中异响', '效率下降', '温度过高', '漏油', '跳闸'])}，需尽快处理。` : undefined,
      resolution: status === WorkOrderStatus.COMPLETED ? `已完成${titles[i]}，设备恢复正常运行。采取措施：${randomChoice(['更换部件', '调整参数', '清洁润滑', '重新校准', '紧固连接'])}。` : undefined,
      failureAnalysis: status === WorkOrderStatus.COMPLETED && (type === WorkOrderType.CORRECTIVE || type === WorkOrderType.EMERGENCY) ? `根本原因：${randomChoice(reasons)}。预防措施：加强日常巡检，定期检查相关系统。` : undefined,
      createdBy: randomChoice(operators),
      createdAt: formatDate(-30 - i),
      updatedAt: formatDate(-Math.floor(i / 2)),
    });
  }
  return workOrders;
}

function createSupplierFactory(): Supplier[] {
  const suppliers: Supplier[] = [];
  for (let i = 0; i < 5; i++) {
    const template = supplierNames[i];
    suppliers.push({
      id: `SUP-${String(i + 1).padStart(4, '0')}`,
      code: `SUP${String(i + 1).padStart(3, '0')}`,
      name: template.name,
      category: template.category,
      contactPerson: template.contact,
      phone: `138${randomInt(10000000, 99999999)}`,
      email: `contact${i + 1}@supplier${i + 1}.com.cn`,
      address: `${['上海市浦东新区', '深圳市南山区', '广州市天河区', '苏州市工业园区', '北京市朝阳区'][i]}某某路${randomInt(100, 999)}号`,
      city: ['上海', '深圳', '广州', '苏州', '北京'][i],
      country: '中国',
      postalCode: `${randomInt(100000, 999999)}`,
      website: `https://www.supplier${i + 1}.com.cn`,
      creditRating: randomChoice(['A', 'A', 'B', 'B', 'C'] as const),
      paymentTerms: randomChoice(['30天月结', '60天月结', '预付30%', '货到付款', '信用证']),
      currency: 'CNY',
      taxId: `91${randomInt(100000, 999999)}${randomInt(100000, 999999)}X`,
      bankAccount: `${randomInt(100000, 999999)}${randomInt(1000000000, 2147483647)}`,
      isActive: true,
      rating: randomFloat(3.5, 5.0, 1),
      totalOrders: randomInt(20, 200),
      totalAmount: randomFloat(100000, 5000000, 2),
      onTimeDeliveryRate: randomFloat(85, 99, 1),
      qualityRating: randomFloat(3.8, 5.0, 1),
      notes: `${template.category}领域的优质供应商，合作良好。`,
      createdAt: formatDate(-730 - i * 30),
      updatedAt: formatDate(-i * 7),
    });
  }
  return suppliers;
}

function createPurchaseOrderFactory(suppliers: Supplier[], parts: SparePart[]): PurchaseOrder[] {
  const purchaseOrders: PurchaseOrder[] = [];
  const statuses = Object.values(POStatus);

  for (let i = 0; i < 10; i++) {
    const supplier = suppliers[i % suppliers.length];
    const status = statuses[i % statuses.length];
    const itemCount = randomInt(2, 5);
    const items: PurchaseOrder['items'] = [];
    let subtotal = 0;

    for (let j = 0; j < itemCount; j++) {
      const part = parts[(i * 5 + j) % parts.length];
      const quantity = randomInt(5, 100);
      const unitPrice = part.unitPrice * randomFloat(0.9, 1.1, 2);
      const received = status === POStatus.RECEIVED ? quantity : (status === POStatus.PARTIAL_RECEIVED ? Math.floor(quantity * randomFloat(0.3, 0.7)) : 0);
      const itemSubtotal = parseFloat((quantity * unitPrice).toFixed(2));
      subtotal += itemSubtotal;

      items.push({
        id: randomId('POI'),
        purchaseOrderId: '',
        partId: part.id,
        part,
        description: part.description,
        quantity,
        receivedQuantity: received,
        unitPrice,
        taxRate: 0.13,
        discountRate: randomFloat(0, 0.1, 2),
        subtotal: itemSubtotal,
        totalAmount: parseFloat((itemSubtotal * (1 + 0.13) * (1 - (randomFloat(0, 0.1, 2)))).toFixed(2)),
        expectedDeliveryDate: formatDate(randomInt(-30, 30)),
        actualDeliveryDate: status === POStatus.RECEIVED ? formatDate(-randomInt(0, 10)) : undefined,
      });
    }

    const taxAmount = parseFloat((subtotal * 0.13).toFixed(2));
    const discountRate = randomFloat(0, 0.05, 2);
    const discountAmount = parseFloat((subtotal * discountRate).toFixed(2));
    const shippingCost = randomFloat(100, 2000, 2);
    const totalAmount = parseFloat((subtotal + taxAmount - discountAmount + shippingCost).toFixed(2));

    const poId = randomId('PO');
    items.forEach(item => (item.purchaseOrderId = poId));

    purchaseOrders.push({
      id: poId,
      code: `PO-${new Date().getFullYear()}-${String(i + 1).padStart(5, '0')}`,
      supplierId: supplier.id,
      supplier,
      status,
      orderDate: formatDate(-randomInt(1, 60)),
      expectedDeliveryDate: formatDate(randomInt(-10, 30)),
      actualDeliveryDate: status === POStatus.RECEIVED || status === POStatus.CLOSED ? formatDate(-randomInt(0, 15)) : undefined,
      items,
      subtotal: parseFloat(subtotal.toFixed(2)),
      taxRate: 0.13,
      taxAmount,
      discountRate,
      discountAmount,
      shippingCost,
      otherCost: randomFloat(0, 500, 2),
      totalAmount,
      currency: supplier.currency,
      paymentTerms: supplier.paymentTerms,
      deliveryAddress: '公司仓库 - 收货区B',
      billingAddress: '公司财务部门',
      requestedBy: randomChoice(operators),
      approvedBy: status !== POStatus.DRAFT ? randomChoice(operators) : undefined,
      approvedDate: status !== POStatus.DRAFT ? formatDate(-randomInt(1, 5)) : undefined,
      trackingNumber: status === POStatus.ORDERED || status === POStatus.PARTIAL_RECEIVED || status === POStatus.RECEIVED ? `SF${randomInt(1000000000, 2147483647)}` : undefined,
      notes: status === POStatus.DRAFT ? '待审批的采购订单' : `常规备件采购，订单状态：${status}`,
      createdAt: formatDate(-60 - i),
      updatedAt: formatDate(-Math.floor(i / 2)),
    });
  }
  return purchaseOrders;
}

function createInventoryFactory(parts: SparePart[]): Inventory[] {
  return parts.map((part, i) => {
    const quantity = part.currentStock;
    return {
      id: randomId('INV'),
      partId: part.id,
      part,
      location: part.location,
      bin: `${randomChoice(['A', 'B', 'C', 'D'])}-${randomInt(1, 20).toString().padStart(2, '0')}`,
      lotNumber: `LOT${randomInt(100000, 999999)}`,
      quantity,
      reservedQuantity: part.reservedStock,
      availableQuantity: quantity - part.reservedStock,
      unitPrice: part.unitPrice,
      totalValue: parseFloat((quantity * part.unitPrice).toFixed(2)),
      expirationDate: Math.random() > 0.6 ? formatDate(randomInt(30, 730)) : undefined,
      lastCountDate: formatDate(-randomInt(30, 180)),
      nextCountDate: formatDate(randomInt(30, 90)),
      createdAt: part.createdAt,
      updatedAt: formatDate(-i),
    };
  });
}

function createDowntimeRecordFactory(equipments: Equipment[], workOrders: WorkOrder[]): DowntimeRecord[] {
  const records: DowntimeRecord[] = [];
  const categories: DowntimeRecord['category'][] = ['PLANNED', 'UNPLANNED', 'BREAKDOWN', 'SETUP', 'OTHER'];
  const impactLevels: DowntimeRecord['impactLevel'][] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  for (let i = 0; i < 25; i++) {
    const eq = equipments[i % equipments.length];
    const wo = Math.random() > 0.5 ? workOrders[i % workOrders.length] : undefined;
    const duration = randomInt(15, 1440);
    const startTime = new Date();
    startTime.setMinutes(startTime.getMinutes() - randomInt(duration, duration + 10000));

    records.push({
      id: randomId('DT'),
      equipmentId: eq.id,
      equipment: eq,
      workOrderId: wo?.id,
      workOrder: wo,
      startTime: startTime.toISOString(),
      endTime: new Date(startTime.getTime() + duration * 60000).toISOString(),
      durationMinutes: duration,
      category: randomChoice(categories),
      reason: randomChoice(reasons),
      description: `${eq.name}因${randomChoice(reasons)}导致停机${duration}分钟。`,
      impactLevel: randomChoice(impactLevels),
      productionLoss: randomFloat(0, 50000, 2),
      cost: randomFloat(500, 20000, 2),
      reportedBy: randomChoice(operators),
      createdAt: startTime.toISOString(),
    });
  }
  return records;
}

function createPMTriggerPredictionFactory(equipments: Equipment[], pmPlans: PMPlan[]): PMTriggerPrediction[] {
  const predictions: PMTriggerPrediction[] = [];
  const trends: PMTriggerPrediction['metricTrend'][] = ['STABLE', 'INCREASING', 'DECREASING', 'FLUCTUATING'];
  const risks: PMTriggerPrediction['riskLevel'][] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

  for (let i = 0; i < 15; i++) {
    const eq = equipments[i % equipments.length];
    const pm = pmPlans[i % pmPlans.length];
    const threshold = pm.thresholdValue || randomFloat(5, 100, 1);
    const current = threshold * randomFloat(0.6, 1.2, 2);

    predictions.push({
      id: randomId('PRED'),
      equipmentId: eq.id,
      equipment: eq,
      pmPlanId: pm.id,
      pmPlan: pm,
      predictedDate: formatDate(randomInt(1, 60)),
      confidenceLevel: randomFloat(65, 98, 1),
      currentMetricValue: current,
      thresholdValue: threshold,
      metricTrend: randomChoice(trends),
      riskLevel: current >= threshold ? (Math.random() > 0.5 ? 'HIGH' : 'CRITICAL') : randomChoice(risks),
      contributingFactors: [
        randomChoice(['运行时长增加', '环境温度变化', '负载波动', '润滑状态下降', '部件磨损']),
        randomChoice(['历史数据分析', '传感器异常趋势', '相似案例匹配', '振动频谱分析']),
      ],
      recommendedAction: randomChoice([
        '建议尽快安排预防性维护，检查关键部件',
        '建议增加巡检频率，密切关注运行状态',
        '建议准备备件，近期可能需要更换',
        '建议优化运行参数，降低设备负荷',
        '建议立即停机检查，防止故障扩大',
      ]),
      estimatedDaysUntilTrigger: randomInt(1, 45),
      modelVersion: 'v2.3.1',
      generatedAt: formatDate(0),
    });
  }
  return predictions;
}

function createOEEHistoryFactory(equipments: Equipment[]): OEEHistoryRecord[] {
  const records: OEEHistoryRecord[] = [];

  for (let i = 0; i < 60; i++) {
    const eq = equipments[i % equipments.length];
    const daysAgo = Math.floor(i / equipments.length) * 7;
    const availability = randomFloat(80, 99, 1);
    const performance = randomFloat(75, 98, 1);
    const quality = randomFloat(90, 99.9, 1);
    const oee = parseFloat(((availability * performance * quality) / 10000).toFixed(2));
    const plannedProduction = 1440 * 6;
    const run = Math.round(plannedProduction * (availability / 100));
    const downtime = plannedProduction - run;
    const idealCycle = randomFloat(30, 180, 0);
    const totalUnits = Math.floor((run * 60 * (performance / 100)) / idealCycle);

    let oeeClass: OEEHistoryRecord['oeeClass'] = 'F';
    if (oee >= 85) oeeClass = 'A';
    else if (oee >= 75) oeeClass = 'B';
    else if (oee >= 60) oeeClass = 'C';
    else if (oee >= 40) oeeClass = 'D';

    records.push({
      id: randomId('OEE'),
      equipmentId: eq.id,
      equipment: eq,
      date: formatDate(-daysAgo).split('T')[0],
      period: 'WEEKLY',
      plannedProductionMinutes: plannedProduction,
      runMinutes: run,
      downtimeMinutes: downtime,
      plannedDowntimeMinutes: Math.round(downtime * 0.4),
      unplannedDowntimeMinutes: Math.round(downtime * 0.6),
      idealCycleTimeSeconds: idealCycle,
      actualCycleTimeSeconds: idealCycle * randomFloat(1.0, 1.3, 2),
      totalUnitsProduced: totalUnits,
      goodUnits: Math.floor(totalUnits * (quality / 100)),
      defectiveUnits: totalUnits - Math.floor(totalUnits * (quality / 100)),
      availability,
      performance,
      quality,
      oee,
      oeeClass,
      createdAt: formatDate(-daysAgo),
    });
  }
  return records;
}

function createReservationFactory(workOrders: WorkOrder[], parts: SparePart[]): Reservation[] {
  const reservations: Reservation[] = [];
  for (let i = 0; i < 20; i++) {
    const wo = workOrders[i % workOrders.length];
    const part = parts[i % parts.length];
    const qty = randomInt(1, 10);
    const statusChoices: Reservation['status'][] = ['ACTIVE', 'ACTIVE', 'CONSUMED', 'RELEASED', 'EXPIRED'];
    reservations.push({
      id: randomId('RES'),
      code: `RES-${String(i + 1).padStart(6, '0')}`,
      workOrderId: wo.id,
      workOrder: wo,
      partId: part.id,
      part,
      quantity: qty,
      reservedBy: randomChoice(operators),
      reservedDate: formatDate(-randomInt(1, 30)),
      expectedUseDate: formatDate(randomInt(-5, 15)),
      status: randomChoice(statusChoices),
      notes: `为工单 ${wo.code} 预留备件`,
      createdAt: formatDate(-30 - i),
    });
  }
  return reservations;
}

function createBOMNodeFactory(equipments: Equipment[], parts: SparePart[]): BOMNode[] {
  const nodes: BOMNode[] = [];
  for (let i = 0; i < equipments.length; i++) {
    const eq = equipments[i];
    const partCount = randomInt(8, 20);
    for (let j = 0; j < partCount; j++) {
      const part = parts[(i * 5 + j) % parts.length];
      const level = j < 3 ? 1 : (j < 8 ? 2 : 3);
      nodes.push({
        id: randomId('BOM'),
        equipmentId: eq.id,
        partId: part.id,
        parentId: level > 1 ? nodes[nodes.length - (level - 1)]?.id : undefined,
        quantity: randomInt(1, 12),
        unit: part.unit,
        sortOrder: j + 1,
        level,
        part,
      });
    }
  }
  return nodes;
}

function createInventoryTransactionFactory(parts: SparePart[], workOrders: WorkOrder[], purchaseOrders: PurchaseOrder[]): InventoryTransaction[] {
  const transactions: InventoryTransaction[] = [];
  const types: InventoryMovementType[] = [
    InventoryMovementType.INBOUND,
    InventoryMovementType.OUTBOUND,
    InventoryMovementType.TRANSFER,
    InventoryMovementType.ADJUSTMENT,
    InventoryMovementType.RESERVATION,
  ];

  for (let i = 0; i < 50; i++) {
    const type = types[i % types.length];
    const part = parts[i % parts.length];
    const qty = randomInt(1, 50);
    const refType = type === InventoryMovementType.INBOUND ? 'PURCHASE_ORDER' : (type === InventoryMovementType.OUTBOUND ? 'WORK_ORDER' : (type === InventoryMovementType.RESERVATION ? 'RESERVATION' : 'TRANSFER'));
    const refId = refType === 'PURCHASE_ORDER' ? purchaseOrders[i % purchaseOrders.length]?.id :
      refType === 'WORK_ORDER' ? workOrders[i % workOrders.length]?.id : undefined;

    transactions.push({
      id: randomId('TXN'),
      partId: part.id,
      part,
      type,
      quantity: type === InventoryMovementType.OUTBOUND || type === InventoryMovementType.ADJUSTMENT ? -qty : qty,
      unitPrice: part.unitPrice,
      referenceType: refType,
      referenceId: refId,
      fromLocation: type === InventoryMovementType.OUTBOUND || type === InventoryMovementType.TRANSFER ? randomChoice(locations) : undefined,
      toLocation: type === InventoryMovementType.INBOUND || type === InventoryMovementType.TRANSFER ? randomChoice(locations) : undefined,
      lotNumber: `LOT${randomInt(100000, 999999)}`,
      notes: `${type} - ${randomChoice(['正常操作', '调整库存', '盘点差异', '常规领用', '采购入库'])}`,
      createdBy: randomChoice(operators),
      createdAt: formatDate(-i),
    });
  }
  return transactions;
}

function createDashboardSummaryFactory(equipments: Equipment[], workOrders: WorkOrder[], parts: SparePart[], purchaseOrders: PurchaseOrder[]): DashboardSummary {
  const runningEq = equipments.filter(e => e.status === EquipmentStatus.RUNNING).length;
  const maintEq = equipments.filter(e => e.status === EquipmentStatus.MAINTENANCE).length;
  const faultEq = equipments.filter(e => e.status === EquipmentStatus.FAULT).length;
  const avgOEE = parseFloat((equipments.reduce((s, e) => s + e.oee, 0) / equipments.length).toFixed(2));
  const openWO = workOrders.filter(w => w.status === WorkOrderStatus.PENDING || w.status === WorkOrderStatus.IN_PROGRESS).length;
  const lowStock = parts.filter(p => p.currentStock < p.reorderPoint).length;
  const maintCost = workOrders.filter(w => w.status === WorkOrderStatus.COMPLETED && w.actualCost).reduce((s, w) => s + (w.actualCost || 0), 0);
  const activePO = purchaseOrders.filter(p => p.status !== POStatus.CLOSED && p.status !== POStatus.CANCELLED).length;
  const criticalParts = parts.filter(p => p.isCritical).length;
  return {
    totalEquipment: equipments.length,
    runningEquipment: runningEq,
    maintenanceEquipment: maintEq,
    faultEquipment: faultEq,
    averageOEE: avgOEE,
    openWorkOrders: openWO,
    pendingPMs: 8,
    lowStockAlerts: lowStock,
    monthlyMaintenanceCost: parseFloat(maintCost.toFixed(2)),
    totalDowntimeMinutes: 28800,
    activePurchaseOrders: activePO,
    criticalPartsCount: criticalParts,
  };
}

export function generateAllMockData() {
  const equipments = createEquipmentFactory();
  const spareParts = createSparePartFactory();
  const pmPlans = createPMPlanFactory(equipments, spareParts);
  const workOrders = createWorkOrderFactory(equipments, pmPlans, spareParts);
  const suppliers = createSupplierFactory();
  const purchaseOrders = createPurchaseOrderFactory(suppliers, spareParts);
  const inventories = createInventoryFactory(spareParts);
  const downtimeRecords = createDowntimeRecordFactory(equipments, workOrders);
  const pmPredictions = createPMTriggerPredictionFactory(equipments, pmPlans);
  const oeeHistory = createOEEHistoryFactory(equipments);
  const reservations = createReservationFactory(workOrders, spareParts);
  const bomNodes = createBOMNodeFactory(equipments, spareParts);
  const inventoryTransactions = createInventoryTransactionFactory(spareParts, workOrders, purchaseOrders);
  const dashboardSummary = createDashboardSummaryFactory(equipments, workOrders, spareParts, purchaseOrders);

  return {
    equipments,
    spareParts,
    pmPlans,
    workOrders,
    suppliers,
    purchaseOrders,
    inventories,
    downtimeRecords,
    pmPredictions,
    oeeHistory,
    reservations,
    bomNodes,
    inventoryTransactions,
    dashboardSummary,
  };
}

export const mockData = generateAllMockData();

export {
  createEquipmentFactory,
  createSparePartFactory,
  createPMPlanFactory,
  createWorkOrderFactory,
  createSupplierFactory,
  createPurchaseOrderFactory,
  createInventoryFactory,
  createDowntimeRecordFactory,
  createPMTriggerPredictionFactory,
  createOEEHistoryFactory,
  createReservationFactory,
  createBOMNodeFactory,
  createInventoryTransactionFactory,
  createDashboardSummaryFactory,
};

export default mockData;

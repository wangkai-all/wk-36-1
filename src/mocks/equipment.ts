export type EquipmentStatus = 'running' | 'idle' | 'maintenance' | 'fault' | 'offline';

export interface Equipment {
  id: string;
  code: string;
  name: string;
  category: string;
  status: EquipmentStatus;
  runHours: number;
  installDate: string;
  location: string;
  workshop: string;
  manufacturer: string;
  model: string;
  oee: number;
  mtbf: number;
  mttr: number;
  availability: number;
}

export interface KPIData {
  oee: number;
  oeeTrend: number;
  mtbf: number;
  mtbfTrend: number;
  mttr: number;
  mttrTrend: number;
  availability: number;
  availabilityTrend: number;
}

export interface OEETrendPoint {
  date: string;
  oee: number;
  target: number;
}

export interface FaultItem {
  name: string;
  count: number;
  percentage: number;
  cumulative: number;
}

export interface TodoItem {
  id: string;
  type: 'dispatch' | 'inventory' | 'pm';
  title: string;
  description: string;
  time: string;
  priority: 'high' | 'medium' | 'low';
}

export interface BOMNode {
  id: string;
  name: string;
  code: string;
  quantity: number;
  unit: string;
  children?: BOMNode[];
}

export interface MaintenanceRecord {
  id: string;
  date: string;
  type: 'preventive' | 'corrective' | 'inspection';
  title: string;
  operator: string;
  duration: number;
  description: string;
}

export interface DowntimeRecord {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  reason: string;
  category: string;
}

export const statusMap: Record<EquipmentStatus, { label: string; color: string; bgColor: string; dotColor: string }> = {
  running: { label: '运行中', color: 'text-emerald-700', bgColor: 'bg-emerald-50', dotColor: 'bg-emerald-500' },
  idle: { label: '待机', color: 'text-amber-700', bgColor: 'bg-amber-50', dotColor: 'bg-amber-500' },
  maintenance: { label: '维护中', color: 'text-blue-700', bgColor: 'bg-blue-50', dotColor: 'bg-blue-500' },
  fault: { label: '故障', color: 'text-red-700', bgColor: 'bg-red-50', dotColor: 'bg-red-500' },
  offline: { label: '离线', color: 'text-slate-600', bgColor: 'bg-slate-100', dotColor: 'bg-slate-400' },
};

export const kpiData: KPIData = {
  oee: 85.6,
  oeeTrend: 2.3,
  mtbf: 168,
  mtbfTrend: 12,
  mttr: 2.4,
  mttrTrend: -0.3,
  availability: 94.2,
  availabilityTrend: 1.1,
};

export const equipments: Equipment[] = [
  { id: '1', code: 'CNC-001', name: '立式加工中心 VMC-850', category: '数控机床', status: 'running', runHours: 12580, installDate: '2021-03-15', location: 'A区-01工位', workshop: '机加工车间A', manufacturer: '沈阳机床', model: 'VMC850B', oee: 88.2, mtbf: 185, mttr: 2.1, availability: 96.1 },
  { id: '2', code: 'CNC-002', name: '立式加工中心 VMC-850', category: '数控机床', status: 'running', runHours: 11980, installDate: '2021-03-15', location: 'A区-02工位', workshop: '机加工车间A', manufacturer: '沈阳机床', model: 'VMC850B', oee: 86.5, mtbf: 172, mttr: 2.3, availability: 95.2 },
  { id: '3', code: 'CNC-003', name: '卧式加工中心 HMC-630', category: '数控机床', status: 'idle', runHours: 9870, installDate: '2022-01-20', location: 'A区-03工位', workshop: '机加工车间A', manufacturer: '大连机床', model: 'HMC630', oee: 78.3, mtbf: 156, mttr: 2.8, availability: 91.5 },
  { id: '4', code: 'CNC-004', name: '数控车床 CK6150', category: '数控机床', status: 'running', runHours: 15620, installDate: '2020-06-10', location: 'A区-04工位', workshop: '机加工车间A', manufacturer: '宝鸡机床', model: 'CK6150', oee: 82.1, mtbf: 168, mttr: 2.5, availability: 93.0 },
  { id: '5', code: 'CNC-005', name: '数控车床 CK6150', category: '数控机床', status: 'maintenance', runHours: 14850, installDate: '2020-06-10', location: 'A区-05工位', workshop: '机加工车间A', manufacturer: '宝鸡机床', model: 'CK6150', oee: 80.5, mtbf: 162, mttr: 2.6, availability: 92.1 },
  { id: '6', code: 'GRD-001', name: '平面磨床 M7132', category: '磨床', status: 'running', runHours: 8960, installDate: '2022-05-18', location: 'B区-01工位', workshop: '机加工车间B', manufacturer: '杭州机床', model: 'M7132', oee: 84.6, mtbf: 175, mttr: 2.2, availability: 94.3 },
  { id: '7', code: 'GRD-002', name: '外圆磨床 M1432', category: '磨床', status: 'fault', runHours: 7820, installDate: '2022-05-18', location: 'B区-02工位', workshop: '机加工车间B', manufacturer: '上海机床', model: 'M1432B', oee: 72.1, mtbf: 142, mttr: 3.2, availability: 88.6 },
  { id: '8', code: 'GRD-003', name: '内圆磨床 M2120', category: '磨床', status: 'running', runHours: 6540, installDate: '2023-02-22', location: 'B区-03工位', workshop: '机加工车间B', manufacturer: '无锡机床', model: 'M2120A', oee: 86.8, mtbf: 188, mttr: 2.0, availability: 95.5 },
  { id: '9', code: 'PRS-001', name: '开式压力机 J23-63', category: '冲压设备', status: 'running', runHours: 10250, installDate: '2021-08-30', location: 'B区-04工位', workshop: '机加工车间B', manufacturer: '济南二机', model: 'J23-63', oee: 83.4, mtbf: 165, mttr: 2.4, availability: 93.7 },
  { id: '10', code: 'PRS-002', name: '闭式压力机 J31-125', category: '冲压设备', status: 'idle', runHours: 8760, installDate: '2021-11-12', location: 'B区-05工位', workshop: '机加工车间B', manufacturer: '济南二机', model: 'J31-125', oee: 79.6, mtbf: 158, mttr: 2.7, availability: 91.2 },
  { id: '11', code: 'WLD-001', name: '数控焊接机器人', category: '焊接设备', status: 'running', runHours: 6840, installDate: '2023-04-05', location: 'C区-01工位', workshop: '焊接车间', manufacturer: 'FANUC', model: 'R-0iB', oee: 91.2, mtbf: 205, mttr: 1.8, availability: 97.2 },
  { id: '12', code: 'WLD-002', name: '数控焊接机器人', category: '焊接设备', status: 'running', runHours: 6720, installDate: '2023-04-05', location: 'C区-02工位', workshop: '焊接车间', manufacturer: 'FANUC', model: 'R-0iB', oee: 90.5, mtbf: 198, mttr: 1.9, availability: 96.8 },
  { id: '13', code: 'WLD-003', name: 'CO2气体保护焊机', category: '焊接设备', status: 'offline', runHours: 5420, installDate: '2022-09-18', location: 'C区-03工位', workshop: '焊接车间', manufacturer: '松下', model: 'YD-500FR', oee: 0, mtbf: 0, mttr: 0, availability: 0 },
  { id: '14', code: 'WLD-004', name: '氩弧焊机 WS-400', category: '焊接设备', status: 'running', runHours: 4890, installDate: '2023-01-10', location: 'C区-04工位', workshop: '焊接车间', manufacturer: '瑞凌', model: 'WS-400', oee: 87.3, mtbf: 178, mttr: 2.2, availability: 95.0 },
  { id: '15', code: 'AST-001', name: '三坐标测量机', category: '检测设备', status: 'running', runHours: 3280, installDate: '2023-06-20', location: 'D区-01工位', workshop: '质检中心', manufacturer: '海克斯康', model: 'GLOBAL S', oee: 92.5, mtbf: 220, mttr: 1.5, availability: 98.1 },
  { id: '16', code: 'AST-002', name: '光谱分析仪', category: '检测设备', status: 'running', runHours: 2150, installDate: '2024-01-15', location: 'D区-02工位', workshop: '质检中心', manufacturer: '赛默飞', model: 'ARL iSpark', oee: 95.1, mtbf: 245, mttr: 1.2, availability: 98.8 },
  { id: '17', code: 'HTR-001', name: '箱式回火炉', category: '热处理设备', status: 'maintenance', runHours: 5680, installDate: '2021-12-08', location: 'E区-01工位', workshop: '热处理车间', manufacturer: '江苏丰东', model: 'RT2-90-9', oee: 76.8, mtbf: 148, mttr: 3.0, availability: 89.5 },
  { id: '18', code: 'HTR-002', name: '井式渗碳炉', category: '热处理设备', status: 'running', runHours: 6120, installDate: '2022-03-25', location: 'E区-02工位', workshop: '热处理车间', manufacturer: '江苏丰东', model: 'RQ3-75-9', oee: 85.2, mtbf: 172, mttr: 2.3, availability: 94.8 },
  { id: '19', code: 'SPR-001', name: '全自动喷粉线', category: '涂装设备', status: 'running', runHours: 4560, installDate: '2023-08-12', location: 'F区-01工位', workshop: '涂装车间', manufacturer: '金马', model: 'OptiFlex 2', oee: 88.9, mtbf: 182, mttr: 2.1, availability: 96.0 },
  { id: '20', code: 'ASP-001', name: '自动化装配线', category: '装配设备', status: 'fault', runHours: 7840, installDate: '2022-07-18', location: 'G区-01工位', workshop: '装配车间', manufacturer: '定制', model: 'ASL-2022', oee: 74.3, mtbf: 138, mttr: 3.4, availability: 87.2 },
];

export const oeeTrendData: OEETrendPoint[] = [
  { date: '06-13', oee: 82.1, target: 85 },
  { date: '06-14', oee: 84.5, target: 85 },
  { date: '06-15', oee: 83.8, target: 85 },
  { date: '06-16', oee: 86.2, target: 85 },
  { date: '06-17', oee: 85.1, target: 85 },
  { date: '06-18', oee: 87.3, target: 85 },
  { date: '06-19', oee: 85.6, target: 85 },
];

export const faultTop5: FaultItem[] = [
  { name: '主轴磨损', count: 28, percentage: 31.8, cumulative: 31.8 },
  { name: '液压系统故障', count: 19, percentage: 21.6, cumulative: 53.4 },
  { name: '电气元件老化', count: 15, percentage: 17.0, cumulative: 70.4 },
  { name: '传感器故障', count: 12, percentage: 13.6, cumulative: 84.0 },
  { name: '润滑不足', count: 8, percentage: 9.1, cumulative: 93.1 },
];

export const todoItems: TodoItem[] = [
  { id: 't1', type: 'dispatch', title: '工单 WO-20240619-001', description: 'CNC-002 主轴异响，需派工维修', time: '10分钟前', priority: 'high' },
  { id: 't2', type: 'inventory', title: '库存预警：轴承 6205-2RS', description: '当前库存 5 件，低于安全库存 20 件', time: '25分钟前', priority: 'high' },
  { id: 't3', type: 'pm', title: 'PM 到期提醒：CNC-004', description: '二级保养计划到期，建议安排维护', time: '1小时前', priority: 'medium' },
  { id: 't4', type: 'dispatch', title: '工单 WO-20240619-002', description: 'GRD-002 砂轮进给异常待处理', time: '2小时前', priority: 'high' },
  { id: 't5', type: 'inventory', title: '库存预警：液压油 L-HM46', description: '当前库存 120L，低于安全库存 500L', time: '3小时前', priority: 'medium' },
  { id: 't6', type: 'pm', title: 'PM 到期提醒：HTR-001', description: '季度保养即将到期', time: '5小时前', priority: 'medium' },
  { id: 't7', type: 'dispatch', title: '工单 WO-20240618-008', description: 'ASP-001 装配工位3定位不准', time: '昨天', priority: 'low' },
];

export const bomStructure: BOMNode[] = [
  {
    id: 'bom-1', name: '整机总成', code: 'ASM-001', quantity: 1, unit: '套',
    children: [
      {
        id: 'bom-1-1', name: '主轴系统', code: 'ASM-101', quantity: 1, unit: '套',
        children: [
          { id: 'bom-1-1-1', name: '主轴单元', code: 'SPN-201', quantity: 1, unit: '件' },
          { id: 'bom-1-1-2', name: '主轴电机', code: 'MTR-202', quantity: 1, unit: '台' },
          { id: 'bom-1-1-3', name: '主轴皮带', code: 'BLT-203', quantity: 2, unit: '条' },
          { id: 'bom-1-1-4', name: '主轴轴承组', code: 'BRG-204', quantity: 4, unit: '个' },
        ],
      },
      {
        id: 'bom-1-2', name: '进给系统', code: 'ASM-102', quantity: 1, unit: '套',
        children: [
          { id: 'bom-1-2-1', name: 'X轴丝杠', code: 'SCR-301', quantity: 1, unit: '根' },
          { id: 'bom-1-2-2', name: 'Y轴丝杠', code: 'SCR-302', quantity: 1, unit: '根' },
          { id: 'bom-1-2-3', name: 'Z轴丝杠', code: 'SCR-303', quantity: 1, unit: '根' },
          { id: 'bom-1-2-4', name: '伺服电机 X/Y/Z', code: 'SVM-304', quantity: 3, unit: '台' },
          {
            id: 'bom-1-2-5', name: '导轨组件', code: 'ASM-310', quantity: 6, unit: '套',
            children: [
              { id: 'bom-1-2-5-1', name: '直线导轨', code: 'RGL-401', quantity: 2, unit: '根' },
              { id: 'bom-1-2-5-2', name: '导轨滑块', code: 'BLK-402', quantity: 4, unit: '个' },
            ],
          },
        ],
      },
      {
        id: 'bom-1-3', name: '液压系统', code: 'ASM-103', quantity: 1, unit: '套',
        children: [
          { id: 'bom-1-3-1', name: '液压泵站', code: 'HPU-501', quantity: 1, unit: '套' },
          { id: 'bom-1-3-2', name: '液压油缸', code: 'CYL-502', quantity: 4, unit: '个' },
          { id: 'bom-1-3-3', name: '电磁阀组', code: 'SOL-503', quantity: 8, unit: '个' },
        ],
      },
      {
        id: 'bom-1-4', name: '电气控制系统', code: 'ASM-104', quantity: 1, unit: '套',
        children: [
          { id: 'bom-1-4-1', name: '数控系统', code: 'CNC-601', quantity: 1, unit: '套' },
          { id: 'bom-1-4-2', name: 'PLC控制器', code: 'PLC-602', quantity: 1, unit: '台' },
          { id: 'bom-1-4-3', name: '操作面板', code: 'OPM-603', quantity: 1, unit: '件' },
          { id: 'bom-1-4-4', name: '各类传感器', code: 'SEN-604', quantity: 24, unit: '个' },
        ],
      },
      {
        id: 'bom-1-5', name: '冷却润滑系统', code: 'ASM-105', quantity: 1, unit: '套',
        children: [
          { id: 'bom-1-5-1', name: '冷却泵', code: 'CLP-701', quantity: 2, unit: '台' },
          { id: 'bom-1-5-2', name: '润滑油泵', code: 'LBP-702', quantity: 1, unit: '台' },
          { id: 'bom-1-5-3', name: '冷却水箱', code: 'CLT-703', quantity: 1, unit: '个' },
        ],
      },
    ],
  },
];

export const maintenanceHistory: MaintenanceRecord[] = [
  { id: 'm1', date: '2024-06-18 14:30', type: 'corrective', title: '主轴异响排查与处理', operator: '张工', duration: 3.5, description: '发现主轴轴承磨损，更换轴承组并重新校准动平衡，测试运行正常' },
  { id: 'm2', date: '2024-06-10 09:00', type: 'preventive', title: '月度一级保养', operator: '李工', duration: 2.0, description: '清洁、润滑、紧固检查，更换过滤器，检查各轴精度' },
  { id: 'm3', date: '2024-05-28 10:15', type: 'inspection', title: '季度精度检测', operator: '王工', duration: 4.0, description: '使用激光干涉仪检测 X/Y/Z 轴定位精度和重复定位精度，结果合格' },
  { id: 'm4', date: '2024-05-15 08:30', type: 'preventive', title: '液压系统维护', operator: '张工', duration: 2.5, description: '更换液压油，清洗滤芯，检查密封件有无渗漏' },
  { id: 'm5', date: '2024-04-28 13:45', type: 'corrective', title: 'Y轴进给异常修复', operator: '赵工', duration: 5.0, description: 'Y轴联轴器松动，重新紧固并校准零点，更换磨损滑块2个' },
  { id: 'm6', date: '2024-04-10 09:00', type: 'preventive', title: '月度一级保养', operator: '李工', duration: 2.0, description: '例行保养，检查各系统运行状态' },
  { id: 'm7', date: '2024-03-15 10:00', type: 'preventive', title: '季度二级保养', operator: '张工、王工', duration: 8.0, description: '全面拆检主轴箱、进给系统，更换润滑油，校准几何精度' },
  { id: 'm8', date: '2024-02-20 11:20', type: 'corrective', title: '换刀机械手故障', operator: '赵工', duration: 3.0, description: '换刀位置偏移，重新调整零点位置，清洁传感器表面' },
];

export const downtimeRecords: DowntimeRecord[] = [
  { id: 'd1', date: '2024-06-18', startTime: '13:20', endTime: '16:50', duration: 210, reason: '主轴轴承磨损异响', category: '机械故障' },
  { id: 'd2', date: '2024-05-28', startTime: '09:15', endTime: '14:15', duration: 300, reason: 'Y轴进给异常维修', category: '机械故障' },
  { id: 'd3', date: '2024-05-15', startTime: '08:30', endTime: '11:00', duration: 150, reason: '计划液压系统维护', category: '计划维护' },
  { id: 'd4', date: '2024-04-28', startTime: '10:30', endTime: '15:30', duration: 300, reason: 'Y轴联轴器松动修复', category: '机械故障' },
  { id: 'd5', date: '2024-03-15', startTime: '08:00', endTime: '16:00', duration: 480, reason: '季度二级保养', category: '计划维护' },
  { id: 'd6', date: '2024-02-20', startTime: '09:00', endTime: '12:00', duration: 180, reason: '换刀机械手调整', category: '电气故障' },
  { id: 'd7', date: '2024-01-12', startTime: '14:00', endTime: '17:30', duration: 210, reason: '冷却液泵更换', category: '辅助系统' },
  { id: 'd8', date: '2023-12-28', startTime: '08:30', endTime: '11:45', duration: 195, reason: '传感器信号异常', category: '电气故障' },
];

export function getEquipmentById(id: string): Equipment | undefined {
  return equipments.find(e => e.id === id);
}

export function getEquipmentsByWorkshop(): Record<string, Equipment[]> {
  return equipments.reduce((acc, eq) => {
    if (!acc[eq.workshop]) acc[eq.workshop] = [];
    acc[eq.workshop].push(eq);
    return acc;
  }, {} as Record<string, Equipment[]>);
}

export interface SparePart {
  id: string;
  name: string;
  code: string;
  category: string;
  abcClass: 'A' | 'B' | 'C';
  currentStock: number;
  safetyStock: number;
  minStock: number;
  maxStock: number;
  unitPrice: number;
  location: string;
  lastUsedDate: string;
  supplier: string;
  leadTime: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  partId: string;
  partName: string;
  partCode: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  supplier: string;
  orderDate: string;
  expectedArrivalDate: string;
  status: '已下单' | '已发货' | '运输中' | '清关中' | '即将到货' | '已到货';
  progress: number;
  trackingNumber?: string;
  currentLocation?: string;
}

export interface InventoryKPI {
  label: string;
  value: string;
  unit: string;
  change: string;
  changeType: 'up' | 'down';
  icon: string;
}

export interface AgeDataItem {
  range: string;
  count: number;
  amount: number;
}

export const safetyStockParts: SparePart[] = [
  { id: '1', name: 'SKF主轴轴承', code: 'BRG-001-SKF', category: '轴承', abcClass: 'A', currentStock: 3, safetyStock: 10, minStock: 5, maxStock: 30, unitPrice: 2850, location: 'A-01-03', lastUsedDate: '2026-06-15', supplier: 'SKF授权经销商', leadTime: 14 },
  { id: '2', name: '西门子PLC模块', code: 'PLC-002-S7', category: '电气元件', abcClass: 'A', currentStock: 1, safetyStock: 4, minStock: 2, maxStock: 12, unitPrice: 15600, location: 'B-02-01', lastUsedDate: '2026-06-18', supplier: '西门子工业', leadTime: 21 },
  { id: '3', name: '液压油泵密封件', code: 'SEL-003-HP', category: '密封件', abcClass: 'B', currentStock: 5, safetyStock: 15, minStock: 8, maxStock: 50, unitPrice: 320, location: 'C-03-07', lastUsedDate: '2026-06-10', supplier: '派克汉尼汾', leadTime: 7 },
  { id: '4', name: '伺服电机编码器', code: 'ENC-004-ENC', category: '传感器', abcClass: 'A', currentStock: 0, safetyStock: 2, minStock: 1, maxStock: 6, unitPrice: 8900, location: 'B-01-09', lastUsedDate: '2026-05-28', supplier: '欧姆龙自动化', leadTime: 28 },
  { id: '5', name: '冷却系统滤芯', code: 'FLT-005-CL', category: '过滤元件', abcClass: 'C', currentStock: 8, safetyStock: 20, minStock: 12, maxStock: 80, unitPrice: 156, location: 'D-02-12', lastUsedDate: '2026-06-16', supplier: '唐纳森过滤', leadTime: 10 },
  { id: '6', name: '变频驱动板', code: 'PCB-006-VFD', category: '电路板', abcClass: 'A', currentStock: 2, safetyStock: 3, minStock: 2, maxStock: 8, unitPrice: 12400, location: 'B-03-04', lastUsedDate: '2026-06-05', supplier: 'ABB传动', leadTime: 35 },
  { id: '7', name: '气动电磁阀组', code: 'VL V-007-PN', category: '气动元件', abcClass: 'B', currentStock: 4, safetyStock: 8, minStock: 5, maxStock: 24, unitPrice: 1280, location: 'C-01-11', lastUsedDate: '2026-06-12', supplier: 'SMC气动', leadTime: 8 },
  { id: '8', name: '减速箱润滑油', code: 'LUB-008-GR', category: '润滑油脂', abcClass: 'C', currentStock: 2, safetyStock: 12, minStock: 6, maxStock: 48, unitPrice: 89, location: 'E-01-02', lastUsedDate: '2026-06-17', supplier: '美孚工业', leadTime: 5 },
];

export const purchaseOrders: PurchaseOrder[] = [
  { id: 'po1', poNumber: 'PO-2026-0615-001', partId: '1', partName: 'SKF主轴轴承', partCode: 'BRG-001-SKF', quantity: 30, unitPrice: 2750, totalAmount: 82500, supplier: 'SKF授权经销商', orderDate: '2026-06-10', expectedArrivalDate: '2026-06-24', status: '运输中', progress: 65, trackingNumber: 'SF1234567890CN', currentLocation: '上海转运中心' },
  { id: 'po2', poNumber: 'PO-2026-0612-003', partId: '2', partName: '西门子PLC模块', partCode: 'PLC-002-S7', quantity: 12, unitPrice: 15200, totalAmount: 182400, supplier: '西门子工业', orderDate: '2026-06-05', expectedArrivalDate: '2026-06-26', status: '已发货', progress: 38, trackingNumber: 'DHL99887766DE', currentLocation: '德国法兰克福机场' },
  { id: 'po3', poNumber: 'PO-2026-0618-007', partId: '3', partName: '液压油泵密封件', partCode: 'SEL-003-HP', quantity: 50, unitPrice: 310, totalAmount: 15500, supplier: '派克汉尼汾', orderDate: '2026-06-16', expectedArrivalDate: '2026-06-23', status: '即将到货', progress: 92, trackingNumber: 'JD5566778899', currentLocation: '本地配送站' },
  { id: 'po4', poNumber: 'PO-2026-0608-012', partId: '4', partName: '伺服电机编码器', partCode: 'ENC-004-ENC', quantity: 8, unitPrice: 8650, totalAmount: 69200, supplier: '欧姆龙自动化', orderDate: '2026-06-01', expectedArrivalDate: '2026-06-29', status: '清关中', progress: 78, trackingNumber: 'FEDEX445566JP', currentLocation: '上海海关' },
  { id: 'po5', poNumber: 'PO-2026-0617-021', partId: '7', partName: '气动电磁阀组', partCode: 'VL V-007-PN', quantity: 24, unitPrice: 1250, totalAmount: 30000, supplier: 'SMC气动', orderDate: '2026-06-15', expectedArrivalDate: '2026-06-23', status: '已下单', progress: 12, currentLocation: '供应商仓库' },
  { id: 'po6', poNumber: 'PO-2026-0619-004', partId: '8', partName: '减速箱润滑油', partCode: 'LUB-008-GR', quantity: 60, unitPrice: 85, totalAmount: 5100, supplier: '美孚工业', orderDate: '2026-06-18', expectedArrivalDate: '2026-06-23', status: '已到货', progress: 100, trackingNumber: 'YD1122334455', currentLocation: '仓库待验收' },
];

export const inventoryKPIs: InventoryKPI[] = [
  { label: 'A类备件金额', value: '¥ 328.5', unit: '万', change: '+5.2%', changeType: 'up', icon: 'TrendingUp' },
  { label: 'B类备件金额', value: '¥ 96.8', unit: '万', change: '-1.3%', changeType: 'down', icon: 'Package' },
  { label: 'C类备件金额', value: '¥ 42.3', unit: '万', change: '+0.8%', changeType: 'up', icon: 'Archive' },
  { label: '库存周转率', value: '6.8', unit: '次/年', change: '+0.4', changeType: 'up', icon: 'RefreshCw' },
  { label: '在途订单数', value: '23', unit: '单', change: '+3', changeType: 'up', icon: 'Truck' },
  { label: '呆滞备件数', value: '147', unit: '项', change: '-12', changeType: 'down', icon: 'AlertTriangle' },
];

export const ageDistribution: AgeDataItem[] = [
  { range: '0-3月', count: 523, amount: 186.5 },
  { range: '3-6月', count: 312, amount: 124.8 },
  { range: '6-12月', count: 198, amount: 98.3 },
  { range: '1-2年', count: 112, amount: 65.2 },
  { range: '2年以上', count: 35, amount: 28.7 },
];

export const idleParts6Months = [
  { id: 's1', name: '老型号继电器', code: 'RLY-OLD-001', category: '电气元件', stock: 45, unitPrice: 68, totalValue: 3060, lastUsed: '2025-12-10', daysIdle: 191, location: 'F-02-08' },
  { id: 's2', name: '停产版本PLC', code: 'PLC-OLD-M3', category: '电气元件', stock: 8, unitPrice: 9800, totalValue: 78400, lastUsed: '2025-11-22', daysIdle: 209, location: 'B-04-01' },
  { id: 's3', name: '专用夹具配件', code: 'FIX-OLD-77', category: '工装夹具', stock: 12, unitPrice: 450, totalValue: 5400, lastUsed: '2026-01-05', daysIdle: 165, location: 'G-01-03' },
  { id: 's4', name: '已淘汰传感器', code: 'SEN-OLD-T5', category: '传感器', stock: 28, unitPrice: 220, totalValue: 6160, lastUsed: '2025-12-28', daysIdle: 173, location: 'D-03-15' },
  { id: 's5', name: '旧款减速机齿轮', code: 'GR-OLD-22', category: '传动件', stock: 6, unitPrice: 1850, totalValue: 11100, lastUsed: '2025-10-15', daysIdle: 247, location: 'A-04-07' },
];

export const idleParts12Months = [
  { id: 'l1', name: '进口阀门套件', code: 'VLV-IMP-K1', category: '流体控制', stock: 4, unitPrice: 12800, totalValue: 51200, lastUsed: '2025-04-18', daysIdle: 427, location: 'H-01-02' },
  { id: 'l2', name: '已升级电机碳刷', code: 'BRH-OLD-99', category: '电机配件', stock: 60, unitPrice: 45, totalValue: 2700, lastUsed: '2025-02-28', daysIdle: 476, location: 'E-03-09' },
  { id: 'l3', name: '特殊型号密封圈', code: 'O-RING-SP', category: '密封件', stock: 150, unitPrice: 28, totalValue: 4200, lastUsed: '2024-12-20', daysIdle: 546, location: 'C-04-12' },
  { id: 'l4', name: '老款控制面板', code: 'CTR-OLD-V1', category: '控制面板', stock: 3, unitPrice: 8900, totalValue: 26700, lastUsed: '2025-03-12', daysIdle: 463, location: 'B-05-05' },
];

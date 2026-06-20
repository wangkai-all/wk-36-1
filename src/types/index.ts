export enum EquipmentStatus {
  RUNNING = 'RUNNING',
  IDLE = 'IDLE',
  MAINTENANCE = 'MAINTENANCE',
  FAULT = 'FAULT',
  OFFLINE = 'OFFLINE',
}

export enum PMTriggerType {
  TIME_BASED = 'TIME_BASED',
  USAGE_BASED = 'USAGE_BASED',
  CONDITION_BASED = 'CONDITION_BASED',
}

export enum WorkOrderStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum POStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  ORDERED = 'ORDERED',
  PARTIAL_RECEIVED = 'PARTIAL_RECEIVED',
  RECEIVED = 'RECEIVED',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED',
}

export enum WorkOrderPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export enum WorkOrderType {
  CORRECTIVE = 'CORRECTIVE',
  PREVENTIVE = 'PREVENTIVE',
  PREDICTIVE = 'PREDICTIVE',
  EMERGENCY = 'EMERGENCY',
}

export enum InventoryMovementType {
  INBOUND = 'INBOUND',
  OUTBOUND = 'OUTBOUND',
  TRANSFER = 'TRANSFER',
  ADJUSTMENT = 'ADJUSTMENT',
  RESERVATION = 'RESERVATION',
}

export interface Equipment {
  id: string;
  code: string;
  name: string;
  category: string;
  model: string;
  manufacturer: string;
  serialNumber: string;
  location: string;
  area: string;
  status: EquipmentStatus;
  installDate: string;
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  totalRunHours: number;
  currentRunHours: number;
  oee: number;
  availability: number;
  performance: number;
  quality: number;
  temperature?: number;
  vibration?: number;
  pressure?: number;
  description?: string;
  parentId?: string;
  criticality: 'A' | 'B' | 'C';
  operator?: string;
  maintenanceTeam?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SparePart {
  id: string;
  code: string;
  name: string;
  category: string;
  specification: string;
  unit: string;
  unitPrice: number;
  currency: string;
  safetyStock: number;
  reorderPoint: number;
  maxStock: number;
  currentStock: number;
  reservedStock: number;
  availableStock: number;
  location: string;
  supplierIds: string[];
  isCritical: boolean;
  leadTimeDays: number;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BOMNode {
  id: string;
  equipmentId: string;
  partId: string;
  parentId?: string;
  quantity: number;
  unit: string;
  sortOrder: number;
  level: number;
  children?: BOMNode[];
  part?: SparePart;
}

export interface PMPlan {
  id: string;
  code: string;
  name: string;
  equipmentId: string;
  equipment?: Equipment;
  triggerType: PMTriggerType;
  description?: string;
  frequencyDays?: number;
  frequencyHours?: number;
  thresholdValue?: number;
  thresholdMetric?: string;
  estimatedDurationMinutes: number;
  estimatedCost: number;
  priority: WorkOrderPriority;
  maintenanceType: WorkOrderType;
  requiredParts: {
    partId: string;
    part?: SparePart;
    quantity: number;
  }[];
  checkList: {
    id: string;
    item: string;
    isRequired: boolean;
  }[];
  lastExecutionDate?: string;
  nextExecutionDate?: string;
  executionCount: number;
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkOrder {
  id: string;
  code: string;
  title: string;
  description?: string;
  equipmentId: string;
  equipment?: Equipment;
  pmPlanId?: string;
  pmPlan?: PMPlan;
  status: WorkOrderStatus;
  type: WorkOrderType;
  priority: WorkOrderPriority;
  assignedTo?: string;
  maintenanceTeam?: string;
  estimatedDurationMinutes: number;
  actualDurationMinutes?: number;
  scheduledDate?: string;
  startedDate?: string;
  completedDate?: string;
  dueDate?: string;
  estimatedCost: number;
  actualCost?: number;
  partsUsed: {
    partId: string;
    part?: SparePart;
    quantity: number;
    unitPrice: number;
  }[];
  checkList: {
    id: string;
    item: string;
    isRequired: boolean;
    isCompleted: boolean;
  }[];
  faultReport?: string;
  resolution?: string;
  failureAnalysis?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Reservation {
  id: string;
  code: string;
  workOrderId: string;
  workOrder?: WorkOrder;
  partId: string;
  part?: SparePart;
  quantity: number;
  reservedBy: string;
  reservedDate: string;
  expectedUseDate?: string;
  status: 'ACTIVE' | 'RELEASED' | 'CONSUMED' | 'EXPIRED';
  notes?: string;
  createdAt: string;
}

export interface DowntimeRecord {
  id: string;
  equipmentId: string;
  equipment?: Equipment;
  workOrderId?: string;
  workOrder?: WorkOrder;
  startTime: string;
  endTime?: string;
  durationMinutes: number;
  category: 'PLANNED' | 'UNPLANNED' | 'BREAKDOWN' | 'SETUP' | 'OTHER';
  reason: string;
  description?: string;
  impactLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  productionLoss?: number;
  cost?: number;
  reportedBy: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  category: string;
  contactPerson: string;
  phone: string;
  email: string;
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  website?: string;
  creditRating?: 'A' | 'B' | 'C' | 'D';
  paymentTerms?: string;
  currency: string;
  taxId?: string;
  bankAccount?: string;
  isActive: boolean;
  rating?: number;
  totalOrders: number;
  totalAmount: number;
  onTimeDeliveryRate?: number;
  qualityRating?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderItem {
  id: string;
  purchaseOrderId: string;
  partId: string;
  part?: SparePart;
  description?: string;
  quantity: number;
  receivedQuantity: number;
  unitPrice: number;
  taxRate?: number;
  discountRate?: number;
  subtotal: number;
  totalAmount: number;
  expectedDeliveryDate?: string;
  actualDeliveryDate?: string;
}

export interface PurchaseOrder {
  id: string;
  code: string;
  supplierId: string;
  supplier?: Supplier;
  status: POStatus;
  orderDate: string;
  expectedDeliveryDate?: string;
  actualDeliveryDate?: string;
  items: PurchaseOrderItem[];
  subtotal: number;
  taxRate?: number;
  taxAmount?: number;
  discountRate?: number;
  discountAmount?: number;
  shippingCost?: number;
  otherCost?: number;
  totalAmount: number;
  currency: string;
  paymentTerms?: string;
  deliveryAddress?: string;
  billingAddress?: string;
  requestedBy: string;
  approvedBy?: string;
  approvedDate?: string;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryTransaction {
  id: string;
  partId: string;
  part?: SparePart;
  type: InventoryMovementType;
  quantity: number;
  unitPrice: number;
  referenceType?: 'WORK_ORDER' | 'PURCHASE_ORDER' | 'RESERVATION' | 'TRANSFER' | 'ADJUSTMENT';
  referenceId?: string;
  fromLocation?: string;
  toLocation?: string;
  lotNumber?: string;
  serialNumber?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
}

export interface Inventory {
  id: string;
  partId: string;
  part?: SparePart;
  location: string;
  bin?: string;
  lotNumber?: string;
  serialNumber?: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  unitPrice: number;
  totalValue: number;
  expirationDate?: string;
  lastCountDate?: string;
  nextCountDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PMTriggerPrediction {
  id: string;
  equipmentId: string;
  equipment?: Equipment;
  pmPlanId: string;
  pmPlan?: PMPlan;
  predictedDate: string;
  confidenceLevel: number;
  currentMetricValue?: number;
  thresholdValue?: number;
  metricTrend: 'STABLE' | 'INCREASING' | 'DECREASING' | 'FLUCTUATING';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  contributingFactors: string[];
  recommendedAction: string;
  estimatedDaysUntilTrigger: number;
  modelVersion: string;
  generatedAt: string;
}

export interface OEEHistoryRecord {
  id: string;
  equipmentId: string;
  equipment?: Equipment;
  date: string;
  period: 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY';
  plannedProductionMinutes: number;
  runMinutes: number;
  downtimeMinutes: number;
  plannedDowntimeMinutes: number;
  unplannedDowntimeMinutes: number;
  idealCycleTimeSeconds: number;
  actualCycleTimeSeconds: number;
  totalUnitsProduced: number;
  goodUnits: number;
  defectiveUnits: number;
  availability: number;
  performance: number;
  quality: number;
  oee: number;
  oeeClass: 'A' | 'B' | 'C' | 'D' | 'F';
  createdAt: string;
}

export interface DashboardSummary {
  totalEquipment: number;
  runningEquipment: number;
  maintenanceEquipment: number;
  faultEquipment: number;
  averageOEE: number;
  openWorkOrders: number;
  pendingPMs: number;
  lowStockAlerts: number;
  monthlyMaintenanceCost: number;
  totalDowntimeMinutes: number;
  activePurchaseOrders: number;
  criticalPartsCount: number;
}

export type DeepPartial<T> = T extends object
  ? { [P in keyof T]?: DeepPartial<T[P]> }
  : T;

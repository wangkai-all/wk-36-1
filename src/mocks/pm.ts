export interface PMPlan {
  id: string;
  code: string;
  name: string;
  equipmentId: string;
  equipmentName: string;
  equipmentCode: string;
  triggerType: '运行小时' | '日历' | '状态';
  triggerCondition: string;
  triggerValue: number;
  currentValue: number;
  lastExecutionDate: string;
  nextTriggerDate: string;
  progress: number;
  status: '进行中' | '待执行' | '已完成' | '已暂停';
  priority: '高' | '中' | '低';
  duration: string;
  assignee: string;
  department: string;
  description: string;
  createdAt: string;
}

export interface PMTaskStep {
  id: string;
  order: number;
  content: string;
  duration: string;
  requiredTools?: string[];
  safetyNote?: string;
}

export interface PMRequiredPart {
  id: string;
  partCode: string;
  partName: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  inStock: boolean;
  stockLocation?: string;
}

export interface PMSafetyMeasure {
  id: string;
  order: number;
  content: string;
  level: '必须' | '推荐' | '可选';
}

export interface PMExecutionRecord {
  id: string;
  executionDate: string;
  executor: string;
  duration: string;
  result: '完成' | '部分完成' | '异常';
  workOrderCode: string;
  notes: string;
  replacedParts?: string[];
}

export interface FlowNode {
  id: string;
  key: string;
  title: string;
  icon: string;
  status: 'done' | 'active' | 'pending' | 'error';
  description: string;
  detail: string;
  timestamp?: string;
  operator?: string;
  relatedCode?: string;
}

export const hourTriggeredPlans: PMPlan[] = [
  { id: 'h1', code: 'PM-H-001', name: 'CNC加工中心#1季度保养', equipmentId: 'eq1', equipmentName: 'DMG五轴加工中心', equipmentCode: 'CNC-001', triggerType: '运行小时', triggerCondition: '每运行2000小时', triggerValue: 2000, currentValue: 1650, lastExecutionDate: '2026-03-15', nextTriggerDate: '2026-07-10', progress: 82.5, status: '进行中', priority: '高', duration: '8小时', assignee: '张工', department: '机械维修部', description: '主轴润滑、导轨清洁、刀具更换精度校准', createdAt: '2025-12-01' },
  { id: 'h2', code: 'PM-H-002', name: '注塑机#3液压系统检修', equipmentId: 'eq2', equipmentName: '海天注塑机450T', equipmentCode: 'INJ-003', triggerType: '运行小时', triggerCondition: '每运行3000小时', triggerValue: 3000, currentValue: 2890, lastExecutionDate: '2026-02-20', nextTriggerDate: '2026-06-28', progress: 96.3, status: '待执行', priority: '高', duration: '12小时', assignee: '李工', department: '液压维修组', description: '液压油更换、密封件检查、压力阀校准', createdAt: '2025-11-15' },
  { id: 'h3', code: 'PM-H-003', name: '空压机#2年度大修', equipmentId: 'eq3', equipmentName: '阿特拉斯螺杆空压机', equipmentCode: 'AIR-002', triggerType: '运行小时', triggerCondition: '每运行8000小时', triggerValue: 8000, currentValue: 5200, lastExecutionDate: '2025-09-10', nextTriggerDate: '2026-12-20', progress: 65.0, status: '进行中', priority: '中', duration: '24小时', assignee: '王工', department: '动力设备组', description: '主机转子检修、冷却系统清洗、油滤更换', createdAt: '2025-06-01' },
  { id: 'h4', code: 'PM-H-004', name: '冲压机油泵润滑', equipmentId: 'eq4', equipmentName: '金丰冲压机200T', equipmentCode: 'PRS-004', triggerType: '运行小时', triggerCondition: '每运行500小时', triggerValue: 500, currentValue: 180, lastExecutionDate: '2026-06-05', nextTriggerDate: '2026-08-15', progress: 36.0, status: '进行中', priority: '低', duration: '2小时', assignee: '赵工', department: '机械维修部', description: '曲轴润滑、离合器检查、制动器调整', createdAt: '2026-01-10' },
];

export const calendarTriggeredPlans: PMPlan[] = [
  { id: 'c1', code: 'PM-C-001', name: '中央空调月度巡检', equipmentId: 'eq5', equipmentName: '开利中央空调系统', equipmentCode: 'HVAC-001', triggerType: '日历', triggerCondition: '每月15日', triggerValue: 30, currentValue: 12, lastExecutionDate: '2026-05-15', nextTriggerDate: '2026-06-15', progress: 40.0, status: '待执行', priority: '中', duration: '4小时', assignee: '陈工', department: '暖通组', description: '滤网清洗、制冷剂检测、风机盘管检查', createdAt: '2025-10-01' },
  { id: 'c2', code: 'PM-C-002', name: '消防系统季度测试', equipmentId: 'eq6', equipmentName: '海湾消防报警系统', equipmentCode: 'FIR-001', triggerType: '日历', triggerCondition: '每季度首月10日', triggerValue: 90, currentValue: 65, lastExecutionDate: '2026-04-10', nextTriggerDate: '2026-07-10', progress: 72.2, status: '进行中', priority: '高', duration: '6小时', assignee: '刘工', department: '安全保障部', description: '烟感测试、喷淋压力、应急电源检测', createdAt: '2025-01-01' },
  { id: 'c3', code: 'PM-C-003', name: '电梯半月维保', equipmentId: 'eq7', equipmentName: '三菱客梯3号', equipmentCode: 'ELE-003', triggerType: '日历', triggerCondition: '每月1日、15日', triggerValue: 15, currentValue: 8, lastExecutionDate: '2026-06-01', nextTriggerDate: '2026-06-15', progress: 53.3, status: '进行中', priority: '高', duration: '1.5小时', assignee: '孙工', department: '特种设备组', description: '门机检查、钢丝绳润滑、平层精度', createdAt: '2024-06-01' },
  { id: 'c4', code: 'PM-C-004', name: '发电机半年保养', equipmentId: 'eq8', equipmentName: '康明斯柴油发电机500KW', equipmentCode: 'GEN-001', triggerType: '日历', triggerCondition: '每半年一次', triggerValue: 180, currentValue: 145, lastExecutionDate: '2026-01-20', nextTriggerDate: '2026-07-20', progress: 80.6, status: '进行中', priority: '中', duration: '8小时', assignee: '周工', department: '动力设备组', description: '机油更换、三滤更换、蓄电池检查', createdAt: '2024-12-01' },
];

export const statusTriggeredPlans: PMPlan[] = [
  { id: 's1', code: 'PM-S-001', name: '主轴振动异常处理', equipmentId: 'eq1', equipmentName: 'DMG五轴加工中心', equipmentCode: 'CNC-001', triggerType: '状态', triggerCondition: '振动值>2.8mm/s', triggerValue: 2.8, currentValue: 2.5, lastExecutionDate: '2026-05-20', nextTriggerDate: '预计2026-07-05', progress: 89.3, status: '进行中', priority: '高', duration: '10小时', assignee: '张工', department: '机械维修部', description: '振动监测触发，需检查主轴轴承及动平衡', createdAt: '2026-03-15' },
  { id: 's2', code: 'PM-S-002', name: '温度异常冷却系统检查', equipmentId: 'eq2', equipmentName: '海天注塑机450T', equipmentCode: 'INJ-003', triggerType: '状态', triggerCondition: '油温>65°C', triggerValue: 65, currentValue: 62, lastExecutionDate: '2026-06-01', nextTriggerDate: '预计2026-06-25', progress: 95.4, status: '待执行', priority: '高', duration: '6小时', assignee: '李工', department: '液压维修组', description: '油温接近阈值，需清洗冷却器检查冷却水', createdAt: '2026-04-10' },
  { id: 's3', code: 'PM-S-003', name: '电流偏高电机检查', equipmentId: 'eq9', equipmentName: '流水线驱动电机', equipmentCode: 'MTR-012', triggerType: '状态', triggerCondition: '电流偏差>15%', triggerValue: 15, currentValue: 11, lastExecutionDate: '2026-04-28', nextTriggerDate: '预计2026-08-10', progress: 73.3, status: '进行中', priority: '中', duration: '4小时', assignee: '吴工', department: '电气维修组', description: '电机电流持续偏高，需检查轴承及绝缘', createdAt: '2026-02-20' },
  { id: 's4', code: 'PM-S-004', name: '压力异常液压系统', equipmentId: 'eq10', equipmentName: '液压站#2', equipmentCode: 'HYD-002', triggerType: '状态', triggerCondition: '压力波动>±8%', triggerValue: 8, currentValue: 5, lastExecutionDate: '2026-05-10', nextTriggerDate: '预计2026-09-15', progress: 62.5, status: '进行中', priority: '低', duration: '6小时', assignee: '李工', department: '液压维修组', description: '系统压力稳定性下降，需检查蓄能器和溢流阀', createdAt: '2026-01-05' },
];

export const pmDetailBasic = {
  id: 'h2',
  code: 'PM-H-002',
  name: '注塑机#3液压系统检修',
  equipmentName: '海天注塑机450T',
  equipmentCode: 'INJ-003',
  triggerType: '运行小时',
  triggerCondition: '每运行3000小时',
  currentRuntime: 2890,
  nextTriggerRuntime: 3000,
  lastExecutionDate: '2026-02-20',
  lastExecutor: '李工',
  lastDuration: '11.5小时',
  nextTriggerDate: '2026-06-28',
  estimatedDuration: '12小时',
  requiredManpower: '2人',
  priority: '高',
  department: '液压维修组',
  standardHours: 12,
  estimatedCost: 8650,
  description: '包括液压油更换、主泵密封件检查、压力控制阀组校准、冷却系统清洗、管路泄漏检查等内容。确保液压系统工作在额定压力范围内，油温控制在45-60°C之间。',
  safetyRequirements: ['高压区域作业许可', '液压系统完全卸压', '佩戴防油护目镜', '禁止明火作业'],
};

export const pmTaskSteps: PMTaskStep[] = [
  { id: 'st1', order: 1, content: '办理设备停机手续，切断主电源并挂牌上锁(LOTO)', duration: '15分钟', requiredTools: ['安全锁具', '警示牌'], safetyNote: '确认设备状态后执行LOTO程序' },
  { id: 'st2', order: 2, content: '排放旧液压油，收集至专用废油桶', duration: '45分钟', requiredTools: ['排油接头', '废油桶', '接油盘'], safetyNote: '注意高温油品，避免烫伤' },
  { id: 'st3', order: 3, content: '拆卸并清洗油箱，检查内壁锈蚀情况', duration: '60分钟', requiredTools: ['扳手', '清洗剂', '无纺布', '手电筒'], safetyNote: '进入有限空间需办理作业票' },
  { id: 'st4', order: 4, content: '更换吸油滤芯、压力滤芯、回油滤芯', duration: '45分钟', requiredTools: ['滤芯扳手', '新滤芯(3件)', '密封胶'], safetyNote: '安装前注满干净液压油' },
  { id: 'st5', order: 5, content: '检查主油泵密封件，更换磨损油封', duration: '90分钟', requiredTools: ['拉马', '内六角组', '油封套件'], safetyNote: '主轴密封安装注意方向' },
  { id: 'st6', order: 6, content: '拆卸清洗冷却器芯体，检查密封垫片', duration: '60分钟', requiredTools: ['清洗毛刷', '高压气枪', '垫片组'], safetyNote: '防止冷却水管路残留水进入液压系统' },
  { id: 'st7', order: 7, content: '校准压力控制阀组(溢流阀、减压阀、顺序阀)', duration: '60分钟', requiredTools: ['压力表组', '内六角', '测压接头'], safetyNote: '加压过程须缓慢进行' },
  { id: 'st8', order: 8, content: '检查所有管路接头，处理泄漏点', duration: '45分钟', requiredTools: ['扳手组', '密封带', '检漏喷剂'], safetyNote: '软管有龟裂必须更换' },
  { id: 'st9', order: 9, content: '加注新液压油至指定油位', duration: '30分钟', requiredTools: ['加油泵', '新液压油(220L)', '滤油机'], safetyNote: '必须经过滤油机加注' },
  { id: 'st10', order: 10, content: '启动设备排气，空载运行30分钟后检查压力', duration: '45分钟', requiredTools: ['听诊器', '测温枪', '振动仪'], safetyNote: '确认无异常噪音和振动' },
  { id: 'st11', order: 11, content: '带负载测试各执行机构动作', duration: '30分钟', requiredTools: ['秒表', '压力表'], safetyNote: '首次加压须有人监护' },
  { id: 'st12', order: 12, content: '清洁现场，填写维保记录并验收签字', duration: '15分钟', requiredTools: ['抹布', '记录表格'], safetyNote: '废油按危废流程处理' },
];

export const pmRequiredParts: PMRequiredPart[] = [
  { id: 'rp1', partCode: 'OIL-HM46', partName: '抗磨液压油HM46', category: '润滑油脂', quantity: 220, unit: 'L', unitPrice: 28, inStock: true, stockLocation: 'E-01-03' },
  { id: 'rp2', partCode: 'FIL-001-IN', partName: '吸油过滤器滤芯', category: '过滤元件', quantity: 1, unit: '件', unitPrice: 480, inStock: true, stockLocation: 'D-02-01' },
  { id: 'rp3', partCode: 'FIL-002-PR', partName: '压力管路滤芯', category: '过滤元件', quantity: 1, unit: '件', unitPrice: 860, inStock: true, stockLocation: 'D-02-02' },
  { id: 'rp4', partCode: 'FIL-003-RT', partName: '回油过滤器滤芯', category: '过滤元件', quantity: 1, unit: '件', unitPrice: 520, inStock: true, stockLocation: 'D-02-03' },
  { id: 'rp5', partCode: 'SEL-KIT-007', partName: '主油泵密封套件', category: '密封件', quantity: 1, unit: '套', unitPrice: 1680, inStock: true, stockLocation: 'C-03-05' },
  { id: 'rp6', partCode: 'GAS-002-ACC', partName: '蓄能器充气阀', category: '液压元件', quantity: 2, unit: '件', unitPrice: 180, inStock: false, stockLocation: '待采购' },
];

export const pmSafetyMeasures: PMSafetyMeasure[] = [
  { id: 'sm1', order: 1, content: '执行前必须办理《设备停机作业审批单》', level: '必须' },
  { id: 'sm2', order: 2, content: '严格执行LOTO(上锁挂牌)程序，钥匙由执行人保管', level: '必须' },
  { id: 'sm3', order: 3, content: '液压系统必须通过卸压阀完全释放压力(≤0.5bar)后方可开始作业', level: '必须' },
  { id: 'sm4', order: 4, content: '进入油箱内部检查前需办理《有限空间作业票》，配备气体检测仪', level: '必须' },
  { id: 'sm5', order: 5, content: '佩戴防油护目镜、耐油手套、防砸安全鞋，穿戴工作服系好袖口', level: '必须' },
  { id: 'sm6', order: 6, content: '作业区域设置安全警示带，悬挂"设备维修中"标识牌', level: '必须' },
  { id: 'sm7', order: 7, content: '配备灭火器，禁止明火及吸烟(液压油闪点约220°C)', level: '必须' },
  { id: 'sm8', order: 8, content: '废油必须分类收集至专用容器，禁止混入雨水系统', level: '必须' },
  { id: 'sm9', order: 9, content: '建议配备液压油泄漏应急吸附棉', level: '推荐' },
  { id: 'sm10', order: 10, content: '高空作业(>2米)须系安全带并使用合格梯子', level: '可选' },
];

export const pmExecutionHistory: PMExecutionRecord[] = [
  { id: 'eh1', executionDate: '2026-02-20', executor: '李工、助手小王', duration: '11.5小时', result: '完成', workOrderCode: 'WO-2026-0220-007', notes: '一切正常，液压油更换220L，滤芯三件更换，冷却器清洗效果良好，压力测试合格', replacedParts: ['OIL-HM46', 'FIL-001-IN', 'FIL-002-PR', 'FIL-003-RT'] },
  { id: 'eh2', executionDate: '2025-10-15', executor: '李工、老张', duration: '13小时', result: '部分完成', workOrderCode: 'WO-2025-1015-015', notes: '主油泵轴封有渗漏，更换了密封套件；冷却器水垢较厚，使用除垢剂清洗后效果改善；建议下次缩短周期至2500小时', replacedParts: ['OIL-HM46', 'FIL-001-IN', 'FIL-002-PR', 'FIL-003-RT', 'SEL-KIT-007'] },
  { id: 'eh3', executionDate: '2025-06-10', executor: '李工', duration: '10.5小时', result: '完成', workOrderCode: 'WO-2025-0610-003', notes: '按期完成，系统运行压力稳定在14-16MPa，油温空载48°C，负载57°C', replacedParts: ['OIL-HM46', 'FIL-001-IN', 'FIL-002-PR', 'FIL-003-RT'] },
  { id: 'eh4', executionDate: '2025-01-22', executor: '王工、李工', duration: '15小时', result: '异常', workOrderCode: 'WO-2025-0122-011', notes: '发现液压油严重乳化，更换全部液压油及滤芯；排查发现冷却器内漏，更换冷却器芯体一套', replacedParts: ['OIL-HM46×2', 'FIL-001-IN', 'FIL-002-PR', 'FIL-003-RT', 'CLR-CORE-HYD'] },
  { id: 'eh5', executionDate: '2024-09-05', executor: '王工', duration: '9.5小时', result: '完成', workOrderCode: 'WO-2024-0905-008', notes: '首次执行该标准计划，流程顺畅，归档完成' },
];

export const pmFlowNodes: FlowNode[] = [
  { id: 'fn1', key: 'plan', title: 'PM计划', icon: 'ClipboardList', status: 'done', description: '预防性维护计划配置完成', detail: '计划编号：PM-H-002\n计划名称：注塑机#3液压系统检修\n触发条件：每运行3000小时\n创建时间：2025-11-15\n负责人：液压维修组 李工', timestamp: '2025-11-15 09:30', operator: '系统管理员', relatedCode: 'PM-H-002' },
  { id: 'fn2', key: 'detect', title: '触发检测', icon: 'Activity', status: 'done', description: '运行小时触发条件已满足', detail: '触发类型：运行小时触发\n触发阈值：3000小时\n当前运行：2890小时\n触发进度：96.3%\n预计满足时间：2026-06-28', timestamp: '2026-06-19 08:00', operator: '监测系统', relatedCode: 'TRG-2026-0619-007' },
  { id: 'fn3', key: 'workorder', title: '工单创建', icon: 'FilePlus2', status: 'active', description: '正在自动生成维护工单', detail: '工单编号：WO-2026-0619-023(生成中)\n工单类型：预防性维护\n计划工时：12小时\n所需人员：2人\n预估费用：¥8,650\n备件清单：6项(其中1项待采购)', timestamp: '2026-06-19 08:05', operator: '系统自动', relatedCode: 'WO-2026-0619-023' },
  { id: 'fn4', key: 'reserve', title: '备件预留', icon: 'PackageCheck', status: 'pending', description: '等待备件库存锁定', detail: '预留仓库：主仓库A区+B区\n总项数：6项\n库存充足：5项\n待采购：1项(蓄能器充气阀)\n预计齐套时间：2026-06-22\n预留有效期：7天', operator: '仓储系统', relatedCode: 'RES-2026-0619-041' },
  { id: 'fn5', key: 'dispatch', title: '智能派工', icon: 'UserCheck', status: 'pending', description: '基于技能匹配自动分配人员', detail: '推荐执行人：\n1. 李工(技能匹配度：98%)\n   - 液压维修10年经验，持证上岗\n   - 历史完成同类工单：28次，平均评分4.9\n2. 助手小王(匹配度：85%)\n   - 液压维修3年经验\n3. 备选：张工(匹配度：92%)\n\n派工规则：优先工作日+人员负载+技能匹配', operator: '派工引擎', relatedCode: 'DSP-2026-0619-012' },
  { id: 'fn6', key: 'notify', title: '通知推送', icon: 'Bell', status: 'pending', description: '多渠道通知相关人员', detail: '通知对象：\n- 执行人：李工、助手小王(企业微信+短信+App)\n- 班组长：液压维修组组长(企业微信)\n- 设备使用方：注塑车间主任(邮件+企业微信)\n- 安全监督：EHS部门(抄送)\n\n通知时间：工单下达后立即发送\n提醒频率：执行前1天、执行前1小时', operator: '通知中心', relatedCode: 'NTF-2026-0619-088' },
];

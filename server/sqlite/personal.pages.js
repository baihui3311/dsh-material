// server/sqlite/personal.pages.js —— 个人版物资 19 个业务子页元数据、契约翻译与下游引用定义
import { convertRulesFor } from './personal.push.js'

const ORG_F = { metaKey: '使用组织', dbCol: 'FORGID', title: '使用组织', type: 'dict', dict: 'org', itemRef: 'GaOrg', readonly: true, showLock: true }
const ID_F = { metaKey: '单据内码', dbCol: 'FInterID', title: '内码', type: 'int', hidden: true }
const BILLNO_F = { metaKey: '单据编号', dbCol: 'FBillNo', title: '单据编号', type: 'text', readonly: true, showReadonly: true }
const TIME_FS = [
  { metaKey: '创建时间', dbCol: 'FCreateDate', title: '创建时间', type: 'datetime', readonly: true },
  { metaKey: '更新时间', dbCol: 'FModifyTime', title: '更新时间', type: 'datetime', readonly: true },
]

export const PAGE_DEFS = {
  '203502': {
    strFunc: '203502', name: '物资部件档案', table: 'T_Mtrl_Part', codeCol: 'FPartNumber',
    fields: [
      ORG_F, ID_F,
      { metaKey: '部件编号', dbCol: 'FPartNumber', title: '部件编号', type: 'text', required: true },
      { metaKey: '部件名称', dbCol: 'FName', title: '部件名称', type: 'text', required: true },
      { metaKey: '规格型号', dbCol: 'FModel', title: '规格型号', type: 'text' },
      { metaKey: '部件分类', dbCol: 'FPartClass', title: '部件分类', type: 'dict', dict: 'part_type', itemRef: 'MtrlPartClass' },
      { metaKey: '关联备件', dbCol: 'FRelatePart', title: '关联备件', type: 'text' },
      { metaKey: '单位', dbCol: 'FUnit', title: '单位', type: 'dict', dict: 'unit', itemRef: 'GaUnit' },
      { metaKey: '数量', dbCol: 'qty', title: '库存数量', type: 'decimal' },
      { metaKey: '单价', dbCol: 'FPrice', title: '单价', type: 'decimal' },
      { metaKey: '存放仓库', dbCol: 'FStock', title: '存放仓库', type: 'dict', dict: 'stock', itemRef: 'GaStock' },
      { metaKey: '存放仓位', dbCol: 'FStorageLoc', title: '存放仓位', type: 'dict', dict: 'storage_loc', itemRef: 'GaLocation' },
      { metaKey: '备注', dbCol: 'remark', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['部件编号', '部件名称', '部件分类', '关联备件'],
  },
  '203504': {
    strFunc: '203504', name: '物资备件档案', table: 'T_Mtrl_Spare', codeCol: 'FSpareNumber',
    fields: [
      ORG_F, ID_F,
      { metaKey: '备件编号', dbCol: 'FSpareNumber', title: '备件编号', type: 'text', required: true },
      { metaKey: '备件名称', dbCol: 'FName', title: '备件名称', type: 'text', required: true },
      { metaKey: '规格型号', dbCol: 'FModel', title: '规格型号', type: 'text' },
      { metaKey: '备件属性', dbCol: 'FProperty', title: '备件属性', type: 'dict', dict: 'spare_property' },
      { metaKey: '单位', dbCol: 'FUnit', title: '单位', type: 'dict', dict: 'unit', itemRef: 'GaUnit' },
      { metaKey: '库存数量', dbCol: 'qty', title: '库存数量', type: 'decimal' },
      { metaKey: '安全库存', dbCol: 'FSafeQty', title: '安全库存', type: 'decimal' },
      { metaKey: '单价', dbCol: 'FPrice', title: '单价', type: 'decimal' },
      { metaKey: '存放仓库', dbCol: 'FStock', title: '存放仓库', type: 'dict', dict: 'stock', itemRef: 'GaStock' },
      { metaKey: '存放仓位', dbCol: 'FStorageLoc', title: '存放仓位', type: 'dict', dict: 'storage_loc', itemRef: 'GaLocation' },
      { metaKey: '供应商', dbCol: 'FSupplier', title: '供应商', type: 'dict', dict: 'supplier', itemRef: 'GaSupplier' },
      { metaKey: '备注', dbCol: 'remark', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['备件编号', '备件名称', '备件属性', '供应商'],
  },
  '203503': {
    strFunc: '203503', name: '物资组', table: 'T_Mtrl_Group', codeCol: 'FNumber', auditable: true,
    fields: [
      ORG_F, ID_F,
      { metaKey: '物资组编码', dbCol: 'FNumber', title: '物资组编码', type: 'text', required: true },
      { metaKey: '物资组名称', dbCol: 'FName', title: '物资组名称', type: 'text', required: true },
      { metaKey: '物资类型', dbCol: 'FType', title: '物资类型', type: 'dict', dict: 'mtrl_type', itemRef: 'MtrlType' },
      { metaKey: '物资组状态', dbCol: 'FGroupStatus', title: '状态', type: 'enum', enum: ['启用', '停用'], default: '启用' },
      { metaKey: '备注', dbCol: 'remark', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['物资组编码', '物资组名称', '物资类型'],
  },
  '203510': {
    strFunc: '203510', name: '物资点检项目', table: 'T_Mtrl_ChkItem', codeCol: 'FItemNumber',
    fields: [
      ORG_F, ID_F,
      { metaKey: '点检项目编码', dbCol: 'FItemNumber', title: '点检项目编码', type: 'text', required: true },
      { metaKey: '点检项目', dbCol: 'FItemName', title: '点检项目', type: 'text', required: true },
      { metaKey: '点检项目类型', dbCol: 'FItemType', title: '点检项目类型', type: 'dict', dict: 'chk_item_type', itemRef: 'MtrlChkItemType' },
      { metaKey: '点检要求', dbCol: 'FRequire', title: '点检要求', type: 'text' },
      { metaKey: '点检标准', dbCol: 'FStandard', title: '点检标准', type: 'text' },
      { metaKey: '点检方法', dbCol: 'FMethod', title: '点检方法', type: 'text' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['点检项目编码', '点检项目', '点检项目类型'],
  },
  '203511': {
    strFunc: '203511', name: '物资点检方案', table: 'T_Mtrl_ChkSched', codeCol: 'FScheNumber', auditable: true,
    fields: [
      ORG_F, ID_F,
      { metaKey: '点检方案编码', dbCol: 'FScheNumber', title: '点检方案编码', type: 'text', required: true },
      { metaKey: '点检方案名称', dbCol: 'FScheName', title: '点检方案名称', type: 'text', required: true },
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '点检周期(天)', dbCol: 'FCycleDays', title: '点检周期(天)', type: 'int', default: '1' },
      { metaKey: '点检岗位', dbCol: 'FCheckRole', title: '点检岗位', type: 'dict', dict: 'position', itemRef: 'GaPosition' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '点检项目明细', table: 'T_Mtrl_ChkSchedEntry', fields: [
        { metaKey: '点检项目编码', dbCol: 'FItemNumber', title: '点检项目编码', type: 'text', required: true, refOf: '203510', attach: { 点检项目: 'FItemName', 点检项目类型: 'FItemType', 点检要求: 'FRequire', 点检标准: 'FStandard' } },
        { metaKey: '点检项目', dbCol: 'FItemName', title: '点检项目', type: 'text' },
        { metaKey: '点检项目类型', dbCol: 'FItemType', title: '点检项目类型', type: 'text' },
        { metaKey: '点检要求', dbCol: 'FRequire', title: '点检要求', type: 'text' },
        { metaKey: '点检标准', dbCol: 'FStandard', title: '点检标准', type: 'text' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['点检方案编码', '点检方案名称', '物资编码'],
  },
  '203514': {
    strFunc: '203514', name: '物资点检任务单', table: 'T_Mtrl_CheckTask', billNoPrefix: 'WZDJ',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '点检方案编码', dbCol: 'FScheNumber', title: '点检方案编码', type: 'text', refOf: '203511' },
      { metaKey: '计划日期', dbCol: 'FPlanDate', title: '计划日期', type: 'date' },
      { metaKey: '点检人', dbCol: 'FOperatEmp', title: '点检人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '点检明细', table: 'T_Mtrl_CheckTaskEntry', fields: [
        { metaKey: '点检项目编码', dbCol: 'FItemNumber', title: '点检项目编码', type: 'text', required: true, refOf: '203510', attach: { 点检项目: 'FItemName', 点检项目类型: 'FItemType', 点检要求: 'FRequire', 点检标准: 'FStandard' } },
        { metaKey: '点检项目', dbCol: 'FItemName', title: '点检项目', type: 'text' },
        { metaKey: '点检项目类型', dbCol: 'FItemType', title: '点检项目类型', type: 'text' },
        { metaKey: '点检要求', dbCol: 'FRequire', title: '点检要求', type: 'text' },
        { metaKey: '点检标准', dbCol: 'FStandard', title: '点检标准', type: 'text' },
        { metaKey: '点检数值', dbCol: 'FCheckVal', title: '点检数值', type: 'text' },
        { metaKey: '点检结果', dbCol: 'FResult', title: '点检结果', type: 'enum', enum: ['正常', '异常'], default: '正常' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['单据编号', '物资编码', '点检方案编码', '点检人'],
  },
  '203516': {
    strFunc: '203516', name: '物资点检记录', table: 'T_Mtrl_CheckRecord', billNoPrefix: 'WZDCR',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '点检方案编码', dbCol: 'FScheNumber', title: '点检方案编码', type: 'text', refOf: '203511' },
      { metaKey: '来源任务单号', dbCol: 'FSourceBillNo', title: '来源任务单号', type: 'text', readonly: true, showReadonly: true },
      { metaKey: '开始时间', dbCol: 'FChkStartTime', title: '开始时间', type: 'date' },
      { metaKey: '结束时间', dbCol: 'FChkEndTime', title: '结束时间', type: 'date' },
      { metaKey: '点检人', dbCol: 'FOperatEmp', title: '点检人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '点检结论', dbCol: 'FConclusion', title: '点检结论', type: 'enum', enum: ['正常', '异常'], default: '正常' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '点检明细', table: 'T_Mtrl_CheckRecordEntry', fields: [
        { metaKey: '点检项目编码', dbCol: 'FItemNumber', title: '点检项目编码', type: 'text', required: true, refOf: '203510', attach: { 点检项目: 'FItemName', 点检项目类型: 'FItemType', 点检要求: 'FRequire' } },
        { metaKey: '点检项目', dbCol: 'FItemName', title: '点检项目', type: 'text' },
        { metaKey: '点检项目类型', dbCol: 'FItemType', title: '点检项目类型', type: 'text' },
        { metaKey: '点检要求', dbCol: 'FRequire', title: '点检要求', type: 'text' },
        { metaKey: '点检数值', dbCol: 'FCheckVal', title: '点检数值', type: 'text' },
        { metaKey: '点检结果', dbCol: 'FResult', title: '点检结果', type: 'enum', enum: ['正常', '异常'], default: '正常' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
      { tab: 'B2', name: '备件消耗明细', table: 'T_Mtrl_CheckRecordEntry_A', fields: [
        { metaKey: '备件编码', dbCol: 'FMtrlNumber', title: '备件编码', type: 'text', required: true, refOf: '203504', attach: { 备件名称: 'FName', 单位: 'FUnit' } },
        { metaKey: '备件名称', dbCol: 'FMtrlName', title: '备件名称', type: 'text' },
        { metaKey: '备件用量', dbCol: 'FMtrlUseQty', title: '备件用量', type: 'decimal' },
        { metaKey: '单位', dbCol: 'FUnit', title: '单位', type: 'dict', dict: 'unit', itemRef: 'GaUnit' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['单据编号', '物资编码', '来源任务单号', '点检结论'],
  },
  '203520': {
    strFunc: '203520', name: '物资保养项目', table: 'T_Mtrl_MainItem', codeCol: 'FItemNumber',
    fields: [
      ORG_F, ID_F,
      { metaKey: '保养项目编码', dbCol: 'FItemNumber', title: '保养项目编码', type: 'text', required: true },
      { metaKey: '保养项目', dbCol: 'FItemName', title: '保养项目', type: 'text', required: true },
      { metaKey: '保养项目类型', dbCol: 'FItemType', title: '保养项目类型', type: 'dict', dict: 'main_item_type', itemRef: 'MtrlMainItemType' },
      { metaKey: '保养要求', dbCol: 'FRequire', title: '保养要求', type: 'text' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['保养项目编码', '保养项目', '保养项目类型'],
  },
  '203521': {
    strFunc: '203521', name: '物资保养方案', table: 'T_Mtrl_MainSched', codeCol: 'FScheNumber', auditable: true,
    fields: [
      ORG_F, ID_F,
      { metaKey: '保养方案编码', dbCol: 'FScheNumber', title: '保养方案编码', type: 'text', required: true },
      { metaKey: '保养方案名称', dbCol: 'FScheName', title: '保养方案名称', type: 'text', required: true },
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '保养周期(次)', dbCol: 'FCycleCount', title: '保养周期(次)', type: 'decimal', default: '500' },
      { metaKey: '保养岗位', dbCol: 'FMainRole', title: '保养岗位', type: 'dict', dict: 'position', itemRef: 'GaPosition' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '保养项目明细', table: 'T_Mtrl_MainSchedEntry', fields: [
        { metaKey: '保养项目编码', dbCol: 'FItemNumber', title: '保养项目编码', type: 'text', required: true, refOf: '203520', attach: { 保养项目: 'FItemName', 保养项目类型: 'FItemType', 保养要求: 'FRequire' } },
        { metaKey: '保养项目', dbCol: 'FItemName', title: '保养项目', type: 'text' },
        { metaKey: '保养项目类型', dbCol: 'FItemType', title: '保养项目类型', type: 'text' },
        { metaKey: '保养要求', dbCol: 'FRequire', title: '保养要求', type: 'text' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['保养方案编码', '保养方案名称', '物资编码'],
  },
  '203522': {
    strFunc: '203522', name: '物资保养任务单', table: 'T_Mtrl_MainTask', billNoPrefix: 'WZBY',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '保养方案编码', dbCol: 'FScheNumber', title: '保养方案编码', type: 'text', refOf: '203521' },
      { metaKey: '计划日期', dbCol: 'FPlanDate', title: '计划日期', type: 'date' },
      { metaKey: '保养人', dbCol: 'FOperatEmp', title: '保养人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '保养明细', table: 'T_Mtrl_MainTaskEntry', fields: [
        { metaKey: '保养项目编码', dbCol: 'FItemNumber', title: '保养项目编码', type: 'text', required: true, refOf: '203520', attach: { 保养项目: 'FItemName', 保养项目类型: 'FItemType', 保养要求: 'FRequire' } },
        { metaKey: '保养项目', dbCol: 'FItemName', title: '保养项目', type: 'text' },
        { metaKey: '保养项目类型', dbCol: 'FItemType', title: '保养项目类型', type: 'text' },
        { metaKey: '保养要求', dbCol: 'FRequire', title: '保养要求', type: 'text' },
        { metaKey: '保养结果', dbCol: 'FResult', title: '保养结果', type: 'enum', enum: ['合格', '不合格'], default: '合格' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['单据编号', '物资编码', '保养方案编码', '保养人'],
  },
  '203524': {
    strFunc: '203524', name: '物资保养记录', table: 'T_Mtrl_MainRecord', billNoPrefix: 'WZBYR',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '保养方案编码', dbCol: 'FScheNumber', title: '保养方案编码', type: 'text', refOf: '203521' },
      { metaKey: '来源任务单号', dbCol: 'FSourceBillNo', title: '来源任务单号', type: 'text', readonly: true, showReadonly: true },
      { metaKey: '开始时间', dbCol: 'FMainStartTime', title: '开始时间', type: 'date' },
      { metaKey: '结束时间', dbCol: 'FMainEndTime', title: '结束时间', type: 'date' },
      { metaKey: '保养人', dbCol: 'FOperatEmp', title: '保养人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '保养结果', dbCol: 'FResult', title: '保养结果', type: 'enum', enum: ['合格', '不合格'], default: '合格' },
      { metaKey: '保养费用', dbCol: 'FCost', title: '保养费用', type: 'decimal' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '保养明细', table: 'T_Mtrl_MainRecordEntry', fields: [
        { metaKey: '保养项目编码', dbCol: 'FItemNumber', title: '保养项目编码', type: 'text', required: true, refOf: '203520', attach: { 保养项目: 'FItemName', 保养项目类型: 'FItemType', 保养要求: 'FRequire' } },
        { metaKey: '保养项目', dbCol: 'FItemName', title: '保养项目', type: 'text' },
        { metaKey: '保养项目类型', dbCol: 'FItemType', title: '保养项目类型', type: 'text' },
        { metaKey: '保养要求', dbCol: 'FRequire', title: '保养要求', type: 'text' },
        { metaKey: '保养结果', dbCol: 'FResult', title: '保养结果', type: 'enum', enum: ['正常', '异常'], default: '正常' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
      { tab: 'B2', name: '备件消耗明细', table: 'T_Mtrl_MainRecordEntry_A', fields: [
        { metaKey: '备件编码', dbCol: 'FMtrlNumber', title: '备件编码', type: 'text', required: true, refOf: '203504', attach: { 备件名称: 'FName', 单位: 'FUnit' } },
        { metaKey: '备件名称', dbCol: 'FMtrlName', title: '备件名称', type: 'text' },
        { metaKey: '备件用量', dbCol: 'FMtrlUseQty', title: '备件用量', type: 'decimal' },
        { metaKey: '单位', dbCol: 'FUnit', title: '单位', type: 'dict', dict: 'unit', itemRef: 'GaUnit' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['单据编号', '物资编码', '来源任务单号', '保养结果'],
  },
  '203530': {
    strFunc: '203530', name: '物资报修单', table: 'T_Mtrl_Repair', billNoPrefix: 'WZBX',
    fields: [
      ORG_F, ID_F,
      { metaKey: '报修单号', dbCol: 'FBillNo', title: '报修单号', type: 'text', readonly: true, showReadonly: true },
      { metaKey: '报修物资', dbCol: 'FMtrlNumber', title: '报修物资', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '故障级别', dbCol: 'FFaultLevel', title: '故障级别', type: 'dict', dict: 'fault_level', default: '一般' },
      { metaKey: '故障描述', dbCol: 'FFaultDesc', title: '故障描述', type: 'memo', required: true },
      { metaKey: '报修人', dbCol: 'FReporter', title: '报修人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '报修时间', dbCol: 'FReportTime', title: '报修时间', type: 'date' },
      { metaKey: '处理状态', dbCol: 'FStatus', title: '处理状态', type: 'enum', enum: ['待处理', '维修中', '已修复'], default: '待处理' },
      { metaKey: '维修负责人', dbCol: 'FHandler', title: '维修负责人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['报修单号', '报修物资', '故障级别', '处理状态'],
  },
  '203531': {
    strFunc: '203531', name: '物资维修任务单', table: 'T_Mtrl_ServerTask', billNoPrefix: 'WZWX',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '来源报修单号', dbCol: 'FRepairBillNo', title: '来源报修单号', type: 'text', readonly: true, showReadonly: true },
      { metaKey: '维修类型', dbCol: 'FServerType', title: '维修类型', type: 'dict', dict: 'server_type', default: '内部维修' },
      { metaKey: '报修内容', dbCol: 'FRepairContent', title: '报修内容', type: 'memo' },
      { metaKey: '接收人', dbCol: 'FReceiverEmp', title: '接收人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '计划日期', dbCol: 'FPlanDate', title: '计划日期', type: 'date' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['单据编号', '物资编码', '来源报修单号', '接收人'],
  },
  '203533': {
    strFunc: '203533', name: '物资维修记录', table: 'T_Mtrl_Server', billNoPrefix: 'WZWXR',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '来源任务单号', dbCol: 'FSourceBillNo', title: '来源任务单号', type: 'text', readonly: true, showReadonly: true },
      { metaKey: '维修类型', dbCol: 'FServerType', title: '维修类型', type: 'dict', dict: 'server_type', default: '内部维修' },
      { metaKey: '维修内容', dbCol: 'FRepairContent', title: '维修内容', type: 'memo' },
      { metaKey: '报修人', dbCol: 'FRPTRepairerEmp', title: '报修人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '处理人', dbCol: 'FOperatEmp', title: '处理人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '负责人', dbCol: 'FPrincipal', title: '负责人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '维修日期', dbCol: 'FRepairDate', title: '维修日期', type: 'date' },
      { metaKey: '验收日期', dbCol: 'FCheckDate', title: '验收日期', type: 'date' },
      { metaKey: '维修结果', dbCol: 'FResult', title: '维修结果', type: 'enum', enum: ['合格', '不合格'], default: '合格' },
      { metaKey: '维修费用', dbCol: 'FCost', title: '维修费用', type: 'decimal' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '更换部件明细', table: 'T_Mtrl_ServerEntry', fields: [
        { metaKey: '部件编码', dbCol: 'FPartNumber', title: '部件编码', type: 'text', required: true, refOf: '203502', attach: { 部件名称: 'FName', 规格型号: 'FModel' } },
        { metaKey: '部件名称', dbCol: 'FPartName', title: '部件名称', type: 'text' },
        { metaKey: '规格型号', dbCol: 'FModel', title: '规格型号', type: 'text' },
        { metaKey: '数量', dbCol: 'FQty', title: '数量', type: 'decimal' },
        { metaKey: '单位', dbCol: 'FUnit', title: '单位', type: 'dict', dict: 'unit', itemRef: 'GaUnit' },
        { metaKey: '领用仓库', dbCol: 'FStock', title: '领用仓库', type: 'dict', dict: 'stock', itemRef: 'GaStock' },
        { metaKey: '领用仓位', dbCol: 'FStorageLoc', title: '领用仓位', type: 'dict', dict: 'storage_loc', itemRef: 'GaLocation' },
        { metaKey: '领用人', dbCol: 'FPickEmp', title: '领用人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['单据编号', '物资编码', '来源任务单号', '维修结果'],
  },
  // ---------- 业务处理 5 张单据 ----------
  '203551': {
    strFunc: '203551', name: '物资领用记录单', table: 'T_Mtrl_Pick', billNoPrefix: 'WZLY',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName', 领用前状态: 'FMStatus' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '领用前状态', dbCol: 'FBeforeStatus', title: '领用前状态', type: 'text' },
      { metaKey: '领用人', dbCol: 'FBorrower', title: '领用人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee', required: true },
      { metaKey: '领用部门', dbCol: 'FDept', title: '领用部门', type: 'dict', dict: 'dept', itemRef: 'GaDept' },
      { metaKey: '使用产线', dbCol: 'FProdLine', title: '使用产线', type: 'dict', dict: 'prod_line', itemRef: 'GaProdLine' },
      { metaKey: '领用日期', dbCol: 'FBorrowDate', title: '领用日期', type: 'date' },
      { metaKey: '预计归还日期', dbCol: 'FPlanReturnDate', title: '预计归还日期', type: 'date' },
      { metaKey: '领用用途', dbCol: 'FPurpose', title: '领用用途', type: 'text' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['单据编号', '物资编码', '领用人', '领用部门'],
  },
  '203552': {
    strFunc: '203552', name: '物资归还记录单', table: 'T_Mtrl_Return', billNoPrefix: 'WZGH',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '来源领用单号', dbCol: 'FSourceBillNo', title: '来源领用单号', type: 'text', readonly: true, showReadonly: true },
      { metaKey: '归还人', dbCol: 'FReturner', title: '归还人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee', required: true },
      { metaKey: '接收人', dbCol: 'FReceiver', title: '接收人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '归还日期', dbCol: 'FReturnDate', title: '归还日期', type: 'date' },
      { metaKey: '归还仓位', dbCol: 'FReturnPlace', title: '归还仓位', type: 'dict', dict: 'storage_loc', itemRef: 'GaLocation' },
      { metaKey: '归还状态', dbCol: 'FResult', title: '归还状态', type: 'enum', enum: ['完好', '异常需修'], default: '完好' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['单据编号', '物资编码', '来源领用单号', '归还状态'],
  },
  '203549': {
    strFunc: '203549', name: '物资使用汇报单', table: 'T_Mtrl_UseReport', billNoPrefix: 'WZHB',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName', 汇报前次数: 'used_count' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '汇报前次数', dbCol: 'FBeforeCount', title: '汇报前次数', type: 'decimal', readonly: true, showReadonly: true },
      { metaKey: '汇报使用次数', dbCol: 'FRptUseCount', title: '汇报使用次数', type: 'decimal', required: true },
      { metaKey: '班次', dbCol: 'FShift', title: '班次', type: 'enum', enum: ['白班', '夜班', '中班'], default: '白班' },
      { metaKey: '汇报人', dbCol: 'FReporter', title: '汇报人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '汇报日期', dbCol: 'FRptDate', title: '汇报日期', type: 'date' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['单据编号', '物资编码', '汇报人', '班次'],
  },
  '203556': {
    strFunc: '203556', name: '物资盘点记录单', table: 'T_Mtrl_Stocktaking', billNoPrefix: 'WZPD',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '盘点日期', dbCol: 'FStockDate', title: '盘点日期', type: 'date', required: true },
      { metaKey: '盘点人', dbCol: 'FOperatEmp', title: '盘点人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '盘点部门', dbCol: 'FDept', title: '盘点部门', type: 'dict', dict: 'dept', itemRef: 'GaDept' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    bodies: [
      { tab: 'B1', name: '盘点明细', table: 'T_Mtrl_StocktakingEntry', fields: [
        { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName', 账面仓位: 'FStorageLoc', 账面状态: 'FMStatus' } },
        { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
        { metaKey: '账面仓位', dbCol: 'FBookPlace', title: '账面仓位', type: 'text' },
        { metaKey: '账面状态', dbCol: 'FBookStatus', title: '账面状态', type: 'text' },
        { metaKey: '账面数量', dbCol: 'FBookQty', title: '账面数量', type: 'decimal', default: '1' },
        { metaKey: '实盘数量', dbCol: 'FActualQty', title: '实盘数量', type: 'decimal', default: '1' },
        { metaKey: '盈亏差额', dbCol: 'FDiffQty', title: '盈亏差额', type: 'decimal', readonly: true, showReadonly: true },
        { metaKey: '实盘状态', dbCol: 'FActualStatus', title: '实盘状态', type: 'enum', enum: ['在库', '生产', '点检', '保养', '维修', '停用', '报废'], default: '在库' },
        { metaKey: '盘点结果', dbCol: 'FResult', title: '盘点结果', type: 'enum', enum: ['盘平', '盘盈', '盘亏', '状态不符'], default: '盘平' },
        { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ] },
    ],
    filterKeys: ['单据编号', '盘点日期', '盘点人', '盘点部门'],
  },
  '203546': {
    strFunc: '203546', name: '物资报废单', table: 'T_Mtrl_Scrap', billNoPrefix: 'WZBF',
    fields: [
      ORG_F, ID_F, BILLNO_F,
      { metaKey: '物资编码', dbCol: 'FMtrlNumber', title: '物资编码', type: 'text', required: true, gaRef: true, attach: { 物资名称: 'FName' } },
      { metaKey: '物资名称', dbCol: 'FMtrlName', title: '物资名称', type: 'text' },
      { metaKey: '报废类型', dbCol: 'FScrapType', title: '报废类型', type: 'dict', dict: 'scrap_type', default: '正常报废' },
      { metaKey: '报废原因', dbCol: 'FScrapReason', title: '报废原因', type: 'memo', required: true },
      { metaKey: '申请人', dbCol: 'FApplyEmp', title: '申请人', type: 'dict', dict: 'employee', itemRef: 'GaEmployee' },
      { metaKey: '报废日期', dbCol: 'FApplyTime', title: '报废日期', type: 'date' },
      { metaKey: '备注', dbCol: 'FNote', title: '备注', type: 'memo' },
      ...TIME_FS,
    ],
    filterKeys: ['单据编号', '物资编码', '报废类型', '申请人'],
  },
}

export const isPageStrFunc = (sf) => Object.prototype.hasOwnProperty.call(PAGE_DEFS, String(sf))
export const auditableColOf = (sf) => {
  const s = String(sf)
  if (s === '203501') return 'FStatus'
  const def = PAGE_DEFS[s]
  if (!def) return ''
  return (def.billNoPrefix || def.auditable) ? 'FBillState' : ''
}

export const BILL_TABLE_NAMES = {
  T_Mtrl_Master: '物资档案',
  T_Mtrl_Part: '物资部件档案',
  T_Mtrl_Spare: '物资备件档案',
  T_Mtrl_Group: '物资组',
  T_Mtrl_ChkItem: '物资点检项目',
  T_Mtrl_ChkSched: '物资点检方案',
  T_Mtrl_CheckTask: '物资点检任务单',
  T_Mtrl_CheckRecord: '物资点检记录',
  T_Mtrl_MainItem: '物资保养项目',
  T_Mtrl_MainSched: '物资保养方案',
  T_Mtrl_MainTask: '物资保养任务单',
  T_Mtrl_MainRecord: '物资保养记录',
  T_Mtrl_Repair: '物资报修单',
  T_Mtrl_ServerTask: '物资维修任务单',
  T_Mtrl_Server: '物资维修记录',
  T_Mtrl_Pick: '物资领用记录单',
  T_Mtrl_Return: '物资归还记录单',
  T_Mtrl_UseReport: '物资使用汇报单',
  T_Mtrl_Stocktaking: '物资盘点记录单',
  T_Mtrl_Scrap: '物资报废单',
}

export const BILL_DOWNSTREAM_REFS = {
  '203501': [
    { table: 'T_Mtrl_Repair', col: 'FMtrlNumber', match: 'code' },
    { table: 'T_Mtrl_CheckTask', col: 'FMtrlNumber', match: 'code' },
    { table: 'T_Mtrl_MainTask', col: 'FMtrlNumber', match: 'code' },
    { table: 'T_Mtrl_Pick', col: 'FMtrlNumber', match: 'code' },
    { table: 'T_Mtrl_UseReport', col: 'FMtrlNumber', match: 'code' },
    { table: 'T_Mtrl_Scrap', col: 'FMtrlNumber', match: 'code' },
  ],
  '203502': [{ table: 'T_Mtrl_ServerEntry', head: 'T_Mtrl_Server', col: 'FPartNumber', match: 'code', entry: true }],
  '203504': [
    { table: 'T_Mtrl_CheckRecordEntry_A', head: 'T_Mtrl_CheckRecord', col: 'FMtrlNumber', match: 'code', entry: true },
    { table: 'T_Mtrl_MainRecordEntry_A', head: 'T_Mtrl_MainRecord', col: 'FMtrlNumber', match: 'code', entry: true },
  ],
  '203511': [{ table: 'T_Mtrl_CheckTask', col: 'FScheNumber', match: 'code' }],
  '203514': [{ table: 'T_Mtrl_CheckRecord', col: 'FSourceBillNo', match: 'billno' }],
  '203521': [{ table: 'T_Mtrl_MainTask', col: 'FScheNumber', match: 'code' }],
  '203522': [{ table: 'T_Mtrl_MainRecord', col: 'FSourceBillNo', match: 'billno' }],
  '203530': [{ table: 'T_Mtrl_ServerTask', col: 'FRepairBillNo', match: 'billno' }],
  '203531': [{ table: 'T_Mtrl_Server', col: 'FSourceBillNo', match: 'billno' }],
  '203551': [{ table: 'T_Mtrl_Return', col: 'FSourceBillNo', match: 'billno' }],
}

export const ITEM_BIZ_REFS = {
  MtrlType: [{ table: 'T_Mtrl_Master', col: 'FType' }],
  MtrlPartClass: [{ table: 'T_Mtrl_Part', col: 'FPartClass' }],
  GaLocation: [{ table: 'T_Mtrl_Master', col: 'FStorageLoc' }, { table: 'T_Mtrl_Return', col: 'FReturnPlace' }],
  GaDept: [{ table: 'T_Mtrl_Master', col: 'FDept' }, { table: 'T_Mtrl_Pick', col: 'FDept' }, { table: 'T_Mtrl_Stocktaking', col: 'FDept' }],
  GaProdLine: [{ table: 'T_Mtrl_Master', col: 'FProdLine' }, { table: 'T_Mtrl_Pick', col: 'FProdLine' }],
  GaStock: [{ table: 'T_Mtrl_Master', col: 'FStock' }, { table: 'T_Mtrl_Part', col: 'FStock' }, { table: 'T_Mtrl_Spare', col: 'FStock' }],
  GaSupplier: [{ table: 'T_Mtrl_Master', col: 'FSupplier' }, { table: 'T_Mtrl_Spare', col: 'FSupplier' }],
  GaEmployee: [
    { table: 'T_Mtrl_Repair', col: 'FReporter' },
    { table: 'T_Mtrl_Pick', col: 'FBorrower' },
    { table: 'T_Mtrl_Return', col: 'FReturner' },
    { table: 'T_Mtrl_UseReport', col: 'FReporter' },
  ],
  GaUnit: [{ table: 'T_Mtrl_Part', col: 'FUnit' }, { table: 'T_Mtrl_Spare', col: 'FUnit' }],
  GaPosition: [{ table: 'T_Mtrl_Master', col: 'FMainRole' }, { table: 'T_Mtrl_Master', col: 'FCheckRole' }],
  MtrlChkItemType: [{ table: 'T_Mtrl_ChkItem', col: 'FItemType' }],
  MtrlMainItemType: [{ table: 'T_Mtrl_MainItem', col: 'FItemType' }],
}

function dtypeOf(f) {
  switch (f.type) {
    case 'int': return { FDataType: 'Int', FInputType: '手工录入' }
    case 'decimal': return { FDataType: 'Decimal', FInputType: '手工录入' }
    case 'datetime': return { FDataType: 'DateTime', FInputType: '手工录入' }
    case 'date': return { FDataType: 'Date', FInputType: '手工录入' }
    case 'memo': return { FDataType: 'Varchar', FInputType: '手工录入' }
    case 'dict':
    case 'enum': return { FDataType: 'Varchar', FInputType: '下拉查询选择' }
    default: return { FDataType: 'Varchar', FInputType: (f.gaRef || f.refOf) ? '下拉查询选择' : '手工录入' }
  }
}

export function numericMetaKeys(sf) {
  const def = PAGE_DEFS[String(sf)]
  if (!def) return new Set()
  return new Set(def.fields.filter((f) => /^(int|decimal)$/i.test(f.type)).map((f) => f.metaKey))
}

export function pageColsInsert(sf) {
  const def = PAGE_DEFS[String(sf)]
  if (!def) return []
  return def.fields.filter((f) => !f.hidden && f.dbCol && f.dbCol !== 'FCreateDate' && f.dbCol !== 'FModifyTime').map((f) => f.dbCol)
}

export function pageContractToRow(sf, contract) {
  const def = PAGE_DEFS[String(sf)]
  if (!def) return {}
  const map = new Map(def.fields.map((f) => [f.metaKey, f.dbCol]))
  const out = {}
  for (const [k, v] of Object.entries(contract || {})) {
    const col = map.get(k)
    if (col) out[col] = v === undefined ? null : v
  }
  if (Object.prototype.hasOwnProperty.call(contract || {}, 'FCreater')) out.FCreater = contract.FCreater
  return out
}

export function pageRowToContract(sf, row) {
  const def = PAGE_DEFS[String(sf)]
  if (!def || !row) return null
  const out = {}
  for (const f of def.fields) {
    if (f.dbCol && Object.prototype.hasOwnProperty.call(row, f.dbCol)) out[f.metaKey] = row[f.dbCol]
  }
  const audCol = auditableColOf(sf)
  if (audCol && row[audCol] !== undefined) {
    out['FStatus'] = String(row[audCol])
    out['单据状态'] = ({ '1': '已审核', '6': '已关闭' })[String(row[audCol])] || '创建'
  }
  if (row.FCreater !== undefined) out['FCreater'] = row.FCreater
  if (row.FApproverID !== undefined) out['FApproverID'] = row.FApproverID
  if (row.FApproverDate !== undefined) out['FApproverDate'] = row.FApproverDate
  return out
}

export function pageBodyContractToRow(sf, tabName, contract) {
  const def = PAGE_DEFS[String(sf)]
  const bdef = def && (def.bodies || []).find((b) => b.tab === tabName)
  if (!bdef) return {}
  const map = new Map(bdef.fields.map((f) => [f.metaKey, f.dbCol]))
  const out = {}
  for (const [k, v] of Object.entries(contract || {})) {
    const col = map.get(k)
    if (col) out[col] = v === undefined ? null : v
  }
  return out
}

export function pageBodyRowToContract(sf, tabName, row) {
  const def = PAGE_DEFS[String(sf)]
  const bdef = def && (def.bodies || []).find((b) => b.tab === tabName)
  if (!bdef || !row) return {}
  const out = { FEntryID: row.FEntryID }
  for (const f of bdef.fields) {
    if (f.dbCol && Object.prototype.hasOwnProperty.call(row, f.dbCol)) out[f.metaKey] = row[f.dbCol]
  }
  return out
}

export function pageFilterColOf(sf, name) {
  const def = PAGE_DEFS[String(sf)]
  if (!def) return ''
  const base = String(name || '').replace(/^H_H_/, '').replace(/_(From|To)$/i, '')
  const f = def.fields.find((x) => x.metaKey === base)
  return f ? f.dbCol : ''
}

export function pageBillNo(sf, seq) {
  const def = PAGE_DEFS[String(sf)]
  const p = (def && def.billNoPrefix) || 'WZ'
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  return `${p}${d}${String(seq).padStart(4, '0')}`
}

function buildInfoField(f, fType, tabNo, ctx, attachedTargets = null) {
  const dt = dtypeOf(f)
  const isLocked = Boolean(f.readonly || (attachedTargets && attachedTargets.has(f.metaKey)))
  const row = {
    FField: f.metaKey,
    FFieldName: f.title || f.metaKey,
    FType: fType,
    FTABNumber: tabNo,
    FDataType: dt.FDataType,
    FInputType: dt.FInputType,
    FIsMust: f.required ? 1 : 0,
    FDefaultValue: f.showLock ? (ctx.curOrgName || '') : (f.default || ''),
    FIsAlter: isLocked ? 0 : 1,
    FIsAPAlter: 0,
    FDecPlaces: dt.FDataType === 'Decimal' ? 2 : (dt.FDataType === 'Int' ? 0 : -1),
    FLength: dt.FDataType === 'Varchar' ? 256 : 0,
  }
  let opts = null
  if (f.gaRef) opts = ctx.mtrlNumbers || []
  else if (f.refOf && ctx.refValues && Array.isArray(ctx.refValues[f.refOf])) opts = ctx.refValues[f.refOf]
  else if (f.itemRef && ctx.itemOptions && Array.isArray(ctx.itemOptions[f.itemRef])) opts = ctx.itemOptions[f.itemRef]
  else if (f.dict && ctx.dictOptions && Array.isArray(ctx.dictOptions[f.dict])) opts = ctx.dictOptions[f.dict]
  else if (Array.isArray(f.enum)) opts = f.enum
  if (opts && opts.length) row._options = opts.map((v) => ({ value: String(v), label: String(v) }))
  // itemRef/refOf/gaRef 字段源表 0 行时不再降级「手工录入」：保持下拉语义由前端空态下拉兜底（杜绝脏数据）。
  //   （同刀具个人版 2026-12-09 走查 #2 口径，同 personal.schema.js）。

  if (f.attach && typeof f.attach === 'object') {
    const srcTable = f.gaRef ? 'T_Mtrl_Master' : ((f.refOf && PAGE_DEFS[f.refOf] && PAGE_DEFS[f.refOf].table) || '')
    const valueCol = f.gaRef ? 'FNumber' : ((f.refOf && PAGE_DEFS[f.refOf] && PAGE_DEFS[f.refOf].codeCol) || '')
    const rows = f.gaRef ? (ctx.mtrlRows || []) : ((f.refOf && ctx.refRows && ctx.refRows[f.refOf]) || [])
    if (srcTable && valueCol && Array.isArray(rows)) {
      const attach = {}
      for (const [tgtMeta, srcCol] of Object.entries(f.attach)) {
        attach[tgtMeta] = { FInputType: '已有列属性', FInputInfo: `[${srcTable}].[${srcCol}]`, name: tgtMeta }
      }
      row._attach = attach
      row._dropRows = rows
      row._dropValueName = valueCol
    }
  }
  return row
}

export function buildPageFilterMeta(sf, ctx = {}) {
  const def = PAGE_DEFS[String(sf)]
  if (!def) return { ok: false, strFunc: sf, message: `未知页面 strFunc：${sf}` }
  const visibleHead = def.fields.filter((f) => !f.hidden && (!f.readonly || f.showLock || f.showReadonly))
  const headAttached = new Set(def.fields.flatMap((f) => (f.attach ? Object.keys(f.attach) : [])))
  const info = visibleHead.map((f) => buildInfoField(f, 'H', 'H', ctx, headAttached))
  const tabs = [
    { FTABNumber: 'H', FType: 'H', FTABName: '基础信息', FTableName: def.table, FIsMust: 0, FIsAlter: 1, FIndex: 1, FBodyIsDel: false, FBodyIsSave: true, FBodyIsVisable: true },
  ]
  const bodies = def.bodies || []
  bodies.forEach((b, idx) => {
    tabs.push({ FTABNumber: b.tab, FType: 'B', FTABName: b.name, FTableName: b.table, FIsMust: 0, FIsAlter: 1, FIndex: idx + 2, FBodyIsDel: true, FBodyIsSave: true, FBodyIsVisable: true })
    const bodyAttached = new Set(b.fields.flatMap((bf) => (bf.attach ? Object.keys(bf.attach) : [])))
    for (const bf of b.fields) info.push(buildInfoField(bf, 'B', b.tab, ctx, bodyAttached))
  })
  const filters = (def.filterKeys || []).map((k) => {
    const f = def.fields.find((x) => x.metaKey === k)
    if (!f) return null
    const dt = dtypeOf(f)
    return { 列名: f.title || f.metaKey, 数据类型: dt.FDataType, 类型: 'H', 数据字段: f.metaKey, FTABNumber: 'H' }
  }).filter(Boolean)

  return {
    ok: true,
    strFunc: String(sf),
    doc: {
      FName: def.name,
      FTableName: def.table,
      FIsBody: bodies.length > 0,
      FBodyName: bodies[0] ? bodies[0].name : '',
      FIsBillStatus: auditableColOf(sf) !== '',
      FIsCloseStatus: false,
      FIsPrint: false,
      FIsBRPrint: false,
      FDefDatediffType: 'M',
      FDefDatediff: 0,
    },
    columnCount: info.length,
    info,
    tabs,
    filters,
    actions: [],
    convertRules: convertRulesFor(sf),
    printTemplates: [],
    tpList: [],
    message: '',
  }
}

export function buildPageBillInit(sf, ctx = {}) {
  const meta = buildPageFilterMeta(sf, ctx)
  if (!meta.ok) return null
  const def = PAGE_DEFS[String(sf)]
  const bodyheader = {}
  for (const b of def.bodies || []) {
    bodyheader[b.tab] = b.fields.map((bf) => {
      const dt = dtypeOf(bf)
      return {
        name: bf.metaKey,
        title: bf.title || bf.metaKey,
        fix: '',
        type: 'normal',
        contentTip: true,
        must: bf.required === true,
        edit: !bf.readonly,
        hide: false,
        valueType: dt.FDataType === 'Int' ? 'System.Int32' : dt.FDataType === 'Decimal' ? 'System.Decimal' : 'System.String',
      }
    })
  }
  return {
    Info: meta.info,
    List: [meta.doc],
    Tab: meta.tabs,
    Action: [],
    BTF_ConvertRule: [],
    bodyheader,
    srcbtn: [],
    pageset: {},
    template: {},
  }
}

export function buildPageDataHead(sf) {
  const def = PAGE_DEFS[String(sf)]
  if (!def) return []
  return def.fields.filter((f) => !f.hidden).map((f) => {
    const dt = dtypeOf(f)
    return {
      name: f.metaKey,
      title: f.title || f.metaKey,
      fix: '',
      type: 'normal',
      contentTip: true,
      must: f.required === true,
      edit: false,
      hide: false,
      valueType: dt.FDataType === 'Int' ? 'System.Int32' : dt.FDataType === 'Decimal' ? 'System.Decimal' : 'System.String',
      fitWidth: false,
    }
  })
}

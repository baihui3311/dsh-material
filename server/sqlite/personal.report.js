// server/sqlite/personal.report.js —— 个人版物资 15 张统计报表（H001..H015，页号对齐企业版，H10 不补零）与钻取明细
export const REPORT_DEFS = {
  H015: { strFunc: 'H015', name: '物资履历', form: 'reportmulti' },
  H011: { strFunc: 'H011', name: '日、周、月物资使用情况统计', form: 'report' },
  H009: { strFunc: 'H009', name: '物资日常业务处理记录', form: 'report' },
  H013: { strFunc: 'H013', name: '月度物资保养计划执行情况统计', form: 'report' },
  H012: { strFunc: 'H012', name: '物资（保养、维修）周人员任务分配执行统计', form: 'reportmulti' },
  H10: { strFunc: 'H10', name: '近12个月物资故障次数统计', form: 'reportmulti' },
  H014: { strFunc: 'H014', name: '物资现存报废预测', form: 'report' },
  H005: { strFunc: 'H005', name: '物资领用记录', form: 'report' },
  H006: { strFunc: 'H006', name: '物资归还记录', form: 'report' },
  H001: { strFunc: 'H001', name: '物资点检记录', form: 'report' },
  H002: { strFunc: 'H002', name: '物资保养记录', form: 'report' },
  H003: { strFunc: 'H003', name: '物资报修记录', form: 'report' },
  H004: { strFunc: 'H004', name: '物资维修记录', form: 'report' },
  H008: { strFunc: 'H008', name: '物资盘点记录', form: 'report' },
  H007: { strFunc: 'H007', name: '物资寿命记录', form: 'report' },
}

export const isReportStrFunc = (sf) => Object.prototype.hasOwnProperty.call(REPORT_DEFS, String(sf))

function col(name, title = name) {
  return { name, field: name, title, width: 120, fix: '', contentTip: true, must: false, edit: false, hide: false, valueType: 'System.String', fitWidth: false }
}

export function buildReportFilterMeta(sf) {
  const def = REPORT_DEFS[String(sf)]
  if (!def) return { ok: false, strFunc: sf, message: `未知报表 strFunc：${sf}` }
  return {
    ok: true,
    strFunc: def.strFunc,
    doc: { FName: def.name, FIsBillStatus: false, FIsPrint: false, FDefDatediffType: 'M', FDefDatediff: 0 },
    filters: [
      { 列名: '物资编号', 数据类型: 'Varchar', 类型: 'H', 数据字段: 'FMtrlNumber', FTABNumber: 'H' },
      { 列名: '开始日期', 数据类型: 'Date', 类型: 'H', 数据字段: 'DateFrom', FTABNumber: 'H' },
      { 列名: '结束日期', 数据类型: 'Date', 类型: 'H', 数据字段: 'DateTo', FTABNumber: 'H' },
    ],
    info: [],
    tabs: [],
    actions: [],
    convertRules: [],
    message: '',
  }
}

export function runReport(db, sf, filterForm = {}) {
  const def = REPORT_DEFS[String(sf)]
  if (!def) return { ok: false, strFunc: sf, message: `未知报表：${sf}` }
  const code = String(filterForm.FMtrlNumber || filterForm['物资编号'] || filterForm.keyword || '').trim()
  const likeCode = code ? `%${code}%` : ''

  // reportFilter 出参（契约对齐模具版 buildReportFilter：行含 序号/关键字/标题/数据类型，前端 deriveFilterFields 读后三键）。
  // 仅下发已实现消费的条件：物资编号（下方 like 物资编号+名称）；开始/结束日期查询侧未消费，下发即假筛选，待补后追加。
  const RPT_FILTER = [
    { 序号: 1, 关键字: '物资编号', 标题: '物资编号', 数据类型: 'Varchar', 类型: 'H', 数据字段: 'FMtrlNumber', FTABNumber: 'H' },
  ]

  if (sf === 'H007') {
    const rows = db.prepare(`select FNumber, FName, FType, FMStatus, FDesignLife, used_count, FLifeWarn, maint_interval_count, last_maint_count from T_Mtrl_Master where deleted_at is null ${likeCode ? 'and (FNumber like ? or FName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => {
      const life = Number(r.FDesignLife) || 0
      const used = Number(r.used_count) || 0
      const rem = life > 0 ? Math.max(0, Math.round((life - used) * 100) / 100) : 0
      const pct = life > 0 ? `${Math.min(100, Math.round((used / life) * 100))}%` : '-'
      return { 物资编号: r.FNumber, 物资名称: r.FName, 物资类型: r.FType, 状态: r.FMStatus, '设计寿命(次)': life, 累计使用次数: used, '剩余寿命(次)': rem, 消耗占比: pct, '保养周期(次)': Number(r.maint_interval_count) || 0 }
    })
    return { ok: true, head: ['物资编号', '物资名称', '物资类型', '状态', '设计寿命(次)', '累计使用次数', '剩余寿命(次)', '消耗占比', '保养周期(次)'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H014') {
    const rows = db.prepare(`select FNumber, FName, FMStatus, FDesignLife, used_count, FLifeWarn from T_Mtrl_Master where deleted_at is null and FMStatus <> '报废' ${likeCode ? 'and (FNumber like ? or FName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => {
      const life = Number(r.FDesignLife) || 0
      const used = Number(r.used_count) || 0
      const rem = life > 0 ? Math.max(0, Math.round((life - used) * 100) / 100) : 0
      const warn = Number(r.FLifeWarn) || (life * 0.1)
      const risk = life > 0 && rem <= warn ? '高风险(临近报废)' : (life > 0 && rem <= life * 0.25 ? '中风险' : '正常')
      return { 物资编号: r.FNumber, 物资名称: r.FName, 当前状态: r.FMStatus, '设计寿命(次)': life, 累计使用次数: used, '剩余寿命(次)': rem, 预警等级: risk }
    })
    return { ok: true, head: ['物资编号', '物资名称', '当前状态', '设计寿命(次)', '累计使用次数', '剩余寿命(次)', '预警等级'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H015') {
    const rows = db.prepare(`select FNumber, FName, FModel, FType, FMStatus, FStorageLoc, FDept, used_count, FDesignLife, FEnableDate from T_Mtrl_Master where deleted_at is null ${likeCode ? 'and (FNumber like ? or FName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 物资编号: r.FNumber, 物资名称: r.FName, 规格型号: r.FModel, 物资类型: r.FType, 状态: r.FMStatus, 仓位: r.FStorageLoc, 所属部门: r.FDept, 累计使用次数: Number(r.used_count) || 0, '设计寿命(次)': Number(r.FDesignLife) || 0, 启用日期: r.FEnableDate }))
    return {
      ok: true,
      head: ['物资编号', '物资名称', '规格型号', '物资类型', '状态', '仓位', '所属部门', '累计使用次数', '设计寿命(次)', '启用日期'].map((k) => col(k)),
      data,
      totalCount: data.length,
      reportFilter: RPT_FILTER,
      RptTABGroup: [{ FGroupNumber: 'G1', FGroupName: '物资履历明细' }],
      RptTAB: [
        { FTABNumber: 'usage', FTABName: '物资使用汇报', FGroupNumber: 'G1' },
        { FTABNumber: 'maint', FTABName: '物资保养记录', FGroupNumber: 'G1' },
        { FTABNumber: 'repair', FTABName: '物资维修记录', FGroupNumber: 'G1' },
      ],
    }
  }

  if (sf === 'H011') {
    const rows = db.prepare(`select FMtrlNumber, FMtrlName, count(*) cnt, round(sum(FRptUseCount), 2) total_cnt from T_Mtrl_UseReport where deleted_at is null and FBillState = 1 ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} group by FMtrlNumber, FMtrlName order by total_cnt desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 汇报次数: Number(r.cnt) || 0, 累计汇报使用次数: Number(r.total_cnt) || 0 }))
    return { ok: true, head: ['物资编号', '物资名称', '汇报次数', '累计汇报使用次数'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H009') {
    const data = []
    const addRows = (type, list) => {
      for (const r of list) data.push({ 业务类型: type, 单据编号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 经办人: r.emp || '', 日期: r.dt || '', 状态: Number(r.FBillState) === 1 ? '已审核' : '创建' })
    }
    const w = likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''
    const p = likeCode ? [likeCode, likeCode] : []
    addRows('领用', db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FBorrower emp, FBorrowDate dt, FBillState from T_Mtrl_Pick where deleted_at is null ${w} order by FInterID desc limit 50`).all(...p))
    addRows('归还', db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FReturner emp, FReturnDate dt, FBillState from T_Mtrl_Return where deleted_at is null ${w} order by FInterID desc limit 50`).all(...p))
    addRows('使用汇报', db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FReporter emp, FRptDate dt, FBillState from T_Mtrl_UseReport where deleted_at is null ${w} order by FInterID desc limit 50`).all(...p))
    addRows('报废', db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FApplyEmp emp, FApplyTime dt, FBillState from T_Mtrl_Scrap where deleted_at is null ${w} order by FInterID desc limit 50`).all(...p))
    return { ok: true, head: ['业务类型', '单据编号', '物资编号', '物资名称', '经办人', '日期', '状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H013') {
    const rows = db.prepare(`select substr(FCreateDate,1,7) ym, count(*) total, sum(case when FBillState=1 then 1 else 0 end) done from T_Mtrl_MainRecord where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} group by ym order by ym desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 月份: r.ym, 保养单数: Number(r.total) || 0, 已完成数: Number(r.done) || 0, 完成率: r.total ? `${Math.round((r.done / r.total) * 100)}%` : '0%' }))
    return { ok: true, head: ['月份', '保养单数', '已完成数', '完成率'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H012') {
    const map = new Map()
    for (const r of db.prepare('select FOperatEmp emp, count(*) c from T_Mtrl_MainRecord where deleted_at is null group by FOperatEmp').all()) {
      const k = r.emp || '未指定'
      map.set(k, { 人员: k, 保养任务数: Number(r.c) || 0, 维修任务数: 0 })
    }
    for (const r of db.prepare('select FOperatEmp emp, count(*) c from T_Mtrl_Server where deleted_at is null group by FOperatEmp').all()) {
      const k = r.emp || '未指定'
      const cur = map.get(k) || { 人员: k, 保养任务数: 0, 维修任务数: 0 }
      cur.维修任务数 = Number(r.c) || 0
      map.set(k, cur)
    }
    const data = [...map.values()].map((x) => ({ ...x, 合计任务数: x.保养任务数 + x.维修任务数 }))
    return { ok: true, head: ['人员', '保养任务数', '维修任务数', '合计任务数'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H10') {
    const rows = db.prepare(`select substr(FCreateDate,1,7) ym, FMtrlNumber, FMtrlName, count(*) cnt from T_Mtrl_Repair where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} group by ym, FMtrlNumber, FMtrlName order by ym desc, cnt desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 月份: r.ym, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 故障次数: Number(r.cnt) || 0 }))
    return { ok: true, head: ['月份', '物资编号', '物资名称', '故障次数'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H005') {
    const rows = db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FBorrower, FDept, FBorrowDate, FPurpose, FBillState from T_Mtrl_Pick where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 单据编号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 领用人: r.FBorrower, 领用部门: r.FDept, 领用日期: r.FBorrowDate, 领用用途: r.FPurpose, 状态: Number(r.FBillState) === 1 ? '已审核' : '创建' }))
    return { ok: true, head: ['单据编号', '物资编号', '物资名称', '领用人', '领用部门', '领用日期', '领用用途', '状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H006') {
    const rows = db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FSourceBillNo, FReturner, FReceiver, FReturnDate, FReturnPlace, FResult, FBillState from T_Mtrl_Return where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 单据编号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 来源领用单号: r.FSourceBillNo, 归还人: r.FReturner, 接收人: r.FReceiver, 归还日期: r.FReturnDate, 归还仓位: r.FReturnPlace, 归还状态: r.FResult, 状态: Number(r.FBillState) === 1 ? '已审核' : '创建' }))
    return { ok: true, head: ['单据编号', '物资编号', '物资名称', '来源领用单号', '归还人', '接收人', '归还日期', '归还仓位', '归还状态', '状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H001') {
    const rows = db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FScheNumber, FOperatEmp, FChkEndTime, FConclusion, FBillState from T_Mtrl_CheckRecord where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 单据编号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 点检方案: r.FScheNumber, 点检人: r.FOperatEmp, 完成时间: r.FChkEndTime, 点检结论: r.FConclusion, 状态: Number(r.FBillState) === 1 ? '已审核' : '创建' }))
    return { ok: true, head: ['单据编号', '物资编号', '物资名称', '点检方案', '点检人', '完成时间', '点检结论', '状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H002') {
    const rows = db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FScheNumber, FOperatEmp, FMainEndTime, FResult, FCost, FBillState from T_Mtrl_MainRecord where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 单据编号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 保养方案: r.FScheNumber, 保养人: r.FOperatEmp, 完成时间: r.FMainEndTime, 保养结果: r.FResult, 保养费用: Number(r.FCost) || 0, 状态: Number(r.FBillState) === 1 ? '已审核' : '创建' }))
    return { ok: true, head: ['单据编号', '物资编号', '物资名称', '保养方案', '保养人', '完成时间', '保养结果', '保养费用', '状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H003') {
    const rows = db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FFaultLevel, FFaultDesc, FReporter, FStatus, FBillState from T_Mtrl_Repair where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 报修单号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 故障级别: r.FFaultLevel, 故障描述: r.FFaultDesc, 报修人: r.FReporter, 处理状态: r.FStatus, 单据状态: Number(r.FBillState) === 1 ? '已审核' : '创建' }))
    return { ok: true, head: ['报修单号', '物资编号', '物资名称', '故障级别', '故障描述', '报修人', '处理状态', '单据状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H004') {
    const rows = db.prepare(`select FBillNo, FMtrlNumber, FMtrlName, FServerType, FOperatEmp, FRepairDate, FResult, FCost, FBillState from T_Mtrl_Server where deleted_at is null ${likeCode ? 'and (FMtrlNumber like ? or FMtrlName like ?)' : ''} order by FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 单据编号: r.FBillNo, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 维修类型: r.FServerType, 处理人: r.FOperatEmp, 维修日期: r.FRepairDate, 维修结果: r.FResult, 维修费用: Number(r.FCost) || 0, 状态: Number(r.FBillState) === 1 ? '已审核' : '创建' }))
    return { ok: true, head: ['单据编号', '物资编号', '物资名称', '维修类型', '处理人', '维修日期', '维修结果', '维修费用', '状态'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  if (sf === 'H008') {
    const rows = db.prepare(`select h.FBillNo, h.FStockDate, e.FMtrlNumber, e.FMtrlName, e.FBookQty, e.FActualQty, e.FDiffQty, e.FResult from T_Mtrl_StocktakingEntry e join T_Mtrl_Stocktaking h on h.FInterID = e.FInterID where h.deleted_at is null ${likeCode ? 'and (e.FMtrlNumber like ? or e.FMtrlName like ?)' : ''} order by h.FInterID desc`).all(...(likeCode ? [likeCode, likeCode] : []))
    const data = rows.map((r) => ({ 盘点单号: r.FBillNo, 盘点日期: r.FStockDate, 物资编号: r.FMtrlNumber, 物资名称: r.FMtrlName, 账面数量: Number(r.FBookQty) || 0, 实盘数量: Number(r.FActualQty) || 0, 盈亏差额: Number(r.FDiffQty) || 0, 盘点结果: r.FResult }))
    return { ok: true, head: ['盘点单号', '盘点日期', '物资编号', '物资名称', '账面数量', '实盘数量', '盈亏差额', '盘点结果'].map((k) => col(k)), data, totalCount: data.length, reportFilter: RPT_FILTER }
  }

  return { ok: true, head: [], data: [], totalCount: 0 }
}

export function runReportDetail(db, sf, row = {}, strTab = 'usage') {
  const code = String(row['物资编号'] || row.FMtrlNumber || '').trim()
  if (!code) return { ok: true, data: [], tabs: [] }
  const usage = db.prepare('select FBillNo 单据编号, FRptDate 日期, FRptUseCount 使用次数, FReporter 汇报人 from T_Mtrl_UseReport where FMtrlNumber = ? and deleted_at is null order by FInterID desc limit 20').all(code)
  const maint = db.prepare('select FBillNo 单据编号, FMainEndTime 日期, FOperatEmp 保养人, FResult 结果, FCost 费用 from T_Mtrl_MainRecord where FMtrlNumber = ? and deleted_at is null order by FInterID desc limit 20').all(code)
  const repair = db.prepare('select FBillNo 单据编号, FRepairDate 日期, FOperatEmp 维修人, FResult 结果, FCost 费用 from T_Mtrl_Server where FMtrlNumber = ? and deleted_at is null order by FInterID desc limit 20').all(code)
  const byTab = { usage, maint, repair }
  const tabKey = String(strTab || 'usage')
  return {
    ok: true,
    data: byTab[tabKey] || usage,
    tabs: [
      { key: 'usage', name: '物资使用汇报', head: ['单据编号', '日期', '使用次数', '汇报人'].map((k) => col(k)), data: usage },
      { key: 'maint', name: '物资保养记录', head: ['单据编号', '日期', '保养人', '结果', '费用'].map((k) => col(k)), data: maint },
      { key: 'repair', name: '物资维修记录', head: ['单据编号', '日期', '维修人', '结果', '费用'].map((k) => col(k)), data: repair },
    ],
  }
}

// server/sqlite/personal.ai.js —— 个人版物资本地 AI 数据分析（断网可用）
export function getAiConfig(adapter) {
  return {
    ok: true,
    enabled: adapter.getSetting('ai.enabled', '0') === '1',
    baseUrl: adapter.getSetting('ai.baseUrl', 'http://127.0.0.1:11434/v1'),
    model: adapter.getSetting('ai.model', ''),
    hasKey: Boolean(adapter.getSetting('ai.apiKey', '')),
  }
}

export function saveAiConfig(adapter, body = {}) {
  adapter.setSetting('ai.enabled', body.enabled ? '1' : '0')
  if (body.baseUrl !== undefined) adapter.setSetting('ai.baseUrl', String(body.baseUrl || '').trim())
  if (body.model !== undefined) adapter.setSetting('ai.model', String(body.model || '').trim())
  if (body.apiKey) adapter.setSetting('ai.apiKey', String(body.apiKey))
  return getAiConfig(adapter)
}

export function analyzeLocal(adapter, question = '') {
  const { head: rows } = adapter.listMaterials({ page: 1, pageSize: 10000 })
  const total = rows.length
  const inStock = rows.filter((r) => r['状态'] === '在库').length
  const producing = rows.filter((r) => r['状态'] === '生产').length
  const maintAlerts = rows.filter((r) => r['距下次保养次数'] != null && Number(r['距下次保养次数']) <= 0)
  const lifeAlerts = rows.filter((r) => r['剩余寿命百分比'] != null && Number(r['剩余寿命百分比']) <= 10)
  const metrics = [
    { label: '物资总数', value: String(total) },
    { label: '在库 / 生产', value: `${inStock} / ${producing}` },
    { label: '保养预警', value: String(maintAlerts.length), tone: maintAlerts.length ? 'warn' : '' },
    { label: '寿命<10%', value: String(lifeAlerts.length), tone: lifeAlerts.length ? 'err' : '' },
  ]
  if (!total) {
    return { ok: true, mode: 'local', metrics, reply: '当前本地物资台账暂无数据（0 种物资）。请先新增物资后再进行数据分析。' }
  }
  const q = String(question || '').trim().toLowerCase()
  const hit = q ? rows.find((r) => String(r['物资编号'] || '').toLowerCase().includes(q) || String(r['物资名称'] || '').toLowerCase().includes(q)) : null
  if (hit) {
    return {
      ok: true,
      mode: 'local',
      metrics,
      reply: `物资 ${hit['物资编号']}（${hit['物资名称']}）：状态=${hit['状态']}，仓位=${hit['仓位'] || '-'}，累计使用=${hit['累计使用次数'] || 0} 次，设计寿命=${hit['设计寿命'] || 0} 次，剩余寿命=${hit['剩余寿命'] || 0} 次。`,
    }
  }
  const lines = [
    `当前本地共有 ${total} 种物资（在库 ${inStock}、生产 ${producing}）。`,
    maintAlerts.length
      ? `• 有 ${maintAlerts.length} 种物资达到或超出保养周期：${maintAlerts.slice(0, 5).map((r) => r['物资编号']).join('、')}。`
      : '• 保养周期整体可控，暂无到期预警物资。',
    lifeAlerts.length
      ? `• 有 ${lifeAlerts.length} 种物资剩余寿命低于 10%，建议提前安排复检或备件。`
      : '• 全部物资剩余寿命均在安全区间。',
  ]
  return { ok: true, mode: 'local', metrics, reply: lines.join('\n') }
}

-- 003_ai_skill.sql —— 个人版物资：Skill 技能驱动表与内置默认技能

CREATE TABLE IF NOT EXISTS T_GA_AiSkill (
  FID INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  trigger_keywords TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  prompt_template TEXT NOT NULL,
  use_kb INTEGER NOT NULL DEFAULT 1,
  use_memory INTEGER NOT NULL DEFAULT 1,
  enabled INTEGER NOT NULL DEFAULT 1,
  is_builtin INTEGER NOT NULL DEFAULT 0,
  hit_count INTEGER NOT NULL DEFAULT 0,
  FCreateDate TEXT NOT NULL DEFAULT (datetime('now','localtime')),
  FModifyTime TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

INSERT INTO T_GA_AiSkill (name, trigger_keywords, description, prompt_template, use_kb, use_memory, enabled, is_builtin)
SELECT '物资选型与领用规范顾问', '选型,推荐,领用,申领,替代,规格,型号,耗材,辅料', '根据产线需求与作业场景，结合知识库物资规范与用户习惯记忆推荐物资型号及领用标准。',
'请严格按「物资选型与领用规范顾问」SOP 输出：
1. 明确推荐物资类型、规格型号、计量单位及适用场景；
2. 给出领用审批与发放注意事项（如定额领用、以旧换新、危化品/劳保防护要求）；
3. 核对当前本地库存中是否有可用/在库物资及对应仓位；
4. 标注引用的知识库文档与用户偏好记忆。', 1, 1, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM T_GA_AiSkill WHERE name = '物资选型与领用规范顾问');

INSERT INTO T_GA_AiSkill (name, trigger_keywords, description, prompt_template, use_kb, use_memory, enabled, is_builtin)
SELECT '安全库存与补货预警', '安全库存,补货,缺料,低库存,申购,采购,预警,备件', '基于本地物资台账实时统计，识别低库存/低寿命风险物资并生成补货与申购清单。',
'请严格按「安全库存与补货预警」SOP 输出：
1. 汇总当前台账总数、在库/生产占用与预警数量；
2. 逐条列出保养到期、剩余寿命低于阈值或库存告急的重点物资编号；
3. 结合用户规则给出下一步优先处理建议（发起补货申购 / 调拨 / 备件复检）。', 1, 1, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM T_GA_AiSkill WHERE name = '安全库存与补货预警');

INSERT INTO T_GA_AiSkill (name, trigger_keywords, description, prompt_template, use_kb, use_memory, enabled, is_builtin)
SELECT '库龄与呆滞料排查', '库龄,呆滞,积压,过期,有效期,报废,闲置,清理', '结合仓储管理规范与台账数据，结构化排查长库龄/呆滞/临期物资并给出处置建议。',
'请严格按「库龄与呆滞料排查」SOP 输出：
1. 识别长期未使用、临近有效期或状态异常的物资类别与排查重点；
2. 给出可落地的现场核查步骤（实物核对、质量复检、效期复核）；
3. 针对不同等级给出处置建议（优先消耗、内部调拨或发起报废登记）。', 1, 1, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM T_GA_AiSkill WHERE name = '库龄与呆滞料排查');

INSERT INTO T_GA_AiSkill (name, trigger_keywords, description, prompt_template, use_kb, use_memory, enabled, is_builtin)
SELECT '出入库异常与盘点诊断', '盘点,差异,盘盈,盘亏,账实不符,出入库,异常,漏登,点检', '优先检索本地知识库仓储与盘点规范，结构化排查账实不符根因并给出整改措施。',
'请严格按「出入库异常与盘点诊断」SOP 输出：
1. 列出最可能的 3 个根因（按概率排序：领用/归还漏登、仓位混放/错发、计量单位或批次换算误差）；
2. 给出可落地的现场复盘与账务核对步骤；
3. 在末尾标明引用的知识库文档名称，并提示是否需要发起盘点记录单或报修/报废处理。', 1, 1, 1, 1
WHERE NOT EXISTS (SELECT 1 FROM T_GA_AiSkill WHERE name = '出入库异常与盘点诊断');

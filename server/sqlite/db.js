// server/sqlite/db.js —— 个人版物资 SQLite 初始化、迁移与默认基础资料种子
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, readFileSync, readdirSync, copyFileSync, unlinkSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const MIGRATIONS_DIR = join(HERE, '..', 'migrations')
export const DB_FILENAME = 'material-personal.db'

export function resolveDataDir(override) {
  return override || process.env.M10_MATERIAL_PERSONAL_DATA_DIR || join(homedir(), '.m10-material-personal')
}

export function getUserVersion(db) {
  const r = db.prepare('pragma user_version').get()
  return Number(r && r.user_version) || 0
}

function runMigrations(db) {
  const cur = getUserVersion(db)
  const files = readdirSync(MIGRATIONS_DIR)
    .filter((f) => /^\d+_.*\.sql$/i.test(f))
    .sort()
  for (const f of files) {
    const ver = parseInt(f.split('_')[0], 10)
    if (!Number.isFinite(ver) || ver <= cur) continue
    const sql = readFileSync(join(MIGRATIONS_DIR, f), 'utf8')
    db.exec('BEGIN')
    try {
      db.exec(sql)
      db.exec(`pragma user_version = ${ver}`)
      db.exec('COMMIT')
    } catch (e) {
      // duplicate column：补列型迁移遇已含列的库（全新库 001 已含 / 已手工修过），视为已应用，版本照常推进。
      // 事务内已成功的前半段 DDL 一并提交保留。
      if (/duplicate column name/i.test(String((e && e.message) || e))) {
        try { db.exec('COMMIT') } catch { /* ignore */ }
        db.exec(`pragma user_version = ${ver}`)
        continue
      }
      try { db.exec('ROLLBACK') } catch { /* ignore */ }
      throw e
    }
  }
}

export function openDatabase(dataDirOpt) {
  const dataDir = resolveDataDir(dataDirOpt)
  mkdirSync(dataDir, { recursive: true })
  mkdirSync(join(dataDir, 'images'), { recursive: true })
  mkdirSync(join(dataDir, 'backups'), { recursive: true })
  const dbPath = join(dataDir, DB_FILENAME)
  const db = new DatabaseSync(dbPath)
  db.exec('pragma journal_mode = WAL')
  db.exec('pragma foreign_keys = ON')
  db.exec('pragma busy_timeout = 5000')
  runMigrations(db)
  return { db, dataDir, dbPath }
}

const DEFAULT_DICTS = {
  mtrl_type: ['原材料', '标准件', '易损件', '耗材', '工具', '其他'],
  mtrl_status: ['在库', '生产', '点检', '保养', '维修', '停用', '报废'],
  storage_loc: ['原料仓', '标准件仓', '一车间料架', '二车间料架', '待修区', '报废区'],
  fault_level: ['一般', '重要', '紧急'],
  repair_status: ['待处理', '维修中', '已修复'],
  server_type: ['内部维修', '委外维修'],
  part_type: ['定位元件', '导向元件', '夹紧元件', '传动部件', '结构件'],
  spare_property: ['易损件', '标准件', '专用件', '耗材'],
  unit: ['个', '件', '套', '把', '支', '块'],
  currency: ['人民币', '美元', '欧元', '日元'],
  scrap_type: ['正常报废', '寿命到期报废', '损坏报废'],
}

export function seedDefaults(db, { dicts = true, sampleMaterials = false } = {}) {
  if (dicts) {
    const ins = db.prepare('insert or ignore into dict_option(category, value, sort_order) values (?, ?, ?)')
    for (const [cat, arr] of Object.entries(DEFAULT_DICTS)) {
      arr.forEach((v, i) => ins.run(cat, v, i + 1))
    }
    const hasOrg = db.prepare("select count(*) c from T_Mtrl_Item where FItemType = 'GaOrg' and deleted_at is null").get().c
    if (!hasOrg) {
      db.prepare("insert into T_Mtrl_Item(FItemType, FNumber, FName, FStatus, FORGID) values ('GaOrg', 'ORG01', '总部', 0, '总部')").run()
    }
    const seedItems = [
      ['MtrlType', 'MT01', '原材料'], ['MtrlType', 'MT02', '标准件'], ['MtrlType', 'MT03', '易损件'],
      ['GaLocation', 'WL01', '原料仓'], ['GaLocation', 'WL02', '一车间料架'], ['GaLocation', 'WL03', '二车间料架'],
      ['GaDept', 'D01', '品质部'], ['GaDept', 'D02', '冲压车间'], ['GaDept', 'D03', '注塑车间'],
      ['GaProdLine', 'PL01', '总装1线'], ['GaProdLine', 'PL02', '冲压2线'],
      ['GaEmployee', 'E01', '张伟'], ['GaEmployee', 'E02', '李明'], ['GaEmployee', 'E03', '赵工'],
      ['GaUnit', 'U01', '个'], ['GaUnit', 'U02', '件'], ['GaUnit', 'U03', '套'],
      ['GaCurrency', 'CNY', '人民币'],
    ]
    const insItem = db.prepare("insert or ignore into T_Mtrl_Item(FItemType, FNumber, FName, FStatus, FORGID) values (?, ?, ?, 0, '总部')")
    for (const [cls, no, name] of seedItems) insItem.run(cls, no, name)
  }
  if (sampleMaterials) {
    const exists = db.prepare('select count(*) c from T_Mtrl_Master where deleted_at is null').get().c
    if (!exists) {
      db.prepare(`insert into T_Mtrl_Master(
        FNumber, FName, FModel, FType, FMStatus, FStorageLoc, FDept, FProdLine,
        FDesignLife, used_count, FLifeWarn, maint_interval_count, last_maint_count, FStatus, FORGID, remark
      ) values ('WZ-SAMPLE-001', '示例标准件物资（可删除）', 'M10-2026A', '标准件', '在库', '原料仓', '品质部', '总装1线',
        10000, 0, 1000, 500, 0, 1, '总部', '开箱示例物资，可自由编辑或删除')`).run()
    }
  }
}

export function restoreFromBackup(curDb, backupFile, dataDirOpt) {
  const dataDir = resolveDataDir(dataDirOpt)
  const dbPath = join(dataDir, DB_FILENAME)
  try { curDb.close() } catch { /* ignore */ }
  for (const suffix of ['-wal', '-shm']) {
    try { unlinkSync(dbPath + suffix) } catch { /* ignore */ }
  }
  copyFileSync(backupFile, dbPath)
  return openDatabase(dataDirOpt)
}

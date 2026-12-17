import { checks, kinds, stages } from '~/data/studio'

export type Project = {
  localId: string
  name: string
  kind: string
  start: number
  done: string[]
  notes: string
  checks: number[]
}
const key = 'fm:projects:v1'
function parseProject(value: unknown, existing = false): Project {
  if (!value || typeof value !== 'object') throw Error()
  const { name, kind, start, done, notes, checks: marked } = value as Project
  if (typeof name !== 'string' || !name.trim() || name.length > 60 || !kinds.includes(kind)
    || !Number.isInteger(start) || start < 0 || start >= stages.length
    || typeof notes !== 'string' || notes.length > 5000
    || !Array.isArray(done) || !done.every(id => stages.some(s => s.id === id))
    || !Array.isArray(marked) || !marked.every(i => Number.isInteger(i) && i >= 0 && i < checks.length)) throw Error()
  const id = (value as Project).localId
  const localId = existing && typeof id === 'string' && /^[a-f0-9-]{36}$/.test(id) ? id : crypto.randomUUID()
  return { localId, name: name.trim(), kind, start, notes, done: [...new Set(done)], checks: [...new Set(marked)] }
}

export function useProjects() {
  const state = useState('fm-projects', () => ({ list: [] as Project[], active: 0, standalone: [] as number[] }))
  const ready = useState('fm-ready', () => false)
  const warning = useState('fm-warning', () => '')
  const snapshot = useState<string | null>('fm-snapshot', () => null)
  const current = computed(() => state.value.list[state.value.active])
  const plan = computed(() => stages.slice(current.value?.start ?? 0))
  const remaining = computed(() => plan.value.filter(s => !current.value?.done.includes(s.id)))
  const progress = computed(() => Math.round(100 * (1 - remaining.value.length / plan.value.length)))
  function add(value: unknown) {
    state.value.list.unshift(parseProject(value))
    state.value.active = 0
  }
  onMounted(() => {
    if (ready.value) return
    try {
      const raw = localStorage.getItem(key)
      snapshot.value = raw
      if (raw) {
        const { list, active, standalone } = JSON.parse(raw)
        if (!Array.isArray(list) || !Number.isInteger(active) || active < 0 || active >= Math.max(list.length, 1)
          || !Array.isArray(standalone) || !standalone.every(i => Number.isInteger(i) && i >= 0 && i < checks.length)) throw Error()
        state.value = { list: list.map(item => parseProject(item, true)), active, standalone }
        if (list.some(item => !item.localId)) {
          const migrated = JSON.stringify(state.value)
          if (localStorage.getItem(key) !== raw) throw Error()
          localStorage.setItem(key, migrated)
          snapshot.value = migrated
        }
      }
    } catch {
      warning.value = '无法读取本地记录，当前仅在本次访问中保存，请及时导出。'
    }
    ready.value = true
  })
  return { snapshot, state, warning, ready, current, plan, remaining, progress, add }
}

export function persistProjects() {
  const { state, ready, warning, snapshot } = useProjects()
  watch(state, value => {
    if (!ready.value || warning.value) return
    try {
      if (localStorage.getItem(key) !== snapshot.value) {
        warning.value = '另一标签页已更新记录。当前修改暂未保存，请先导出本页项目，再刷新。'
        return
      }
      const json = JSON.stringify(value)
      localStorage.setItem(key, json)
      snapshot.value = json
    }
    catch { warning.value = '本地存储不可用，请导出备份后再离开。' }
  }, { deep: true, flush: 'sync' })
}

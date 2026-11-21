// Профил на играча: име, аватар, история на игрите, езици. Пази се в localStorage.
import { reactive, watch } from 'vue'

const KEY = 'chetiri-sutrinta-profile'

export const AVATARS = [
  { icon: 'backpack', color: '#c8402a' }, { icon: 'explore', color: '#e0a43a' },
  { icon: 'medical_services', color: '#d9473a' }, { icon: 'local_fire_department', color: '#e0703a' },
  { icon: 'forest', color: '#5f9e6e' }, { icon: 'water_drop', color: '#6c8ea8' },
  { icon: 'radio', color: '#a8987a' }, { icon: 'cottage', color: '#c9a464' },
  { icon: 'pets', color: '#b9b2a0' }, { icon: 'shield', color: '#7f8fa6' }
]

function fresh () {
  return { name: '', avatar: 0, created: Date.now(), runs: [], langs: [] }
}
function load () {
  try { const raw = localStorage.getItem(KEY); if (raw) return { ...fresh(), ...JSON.parse(raw) } } catch (e) {}
  return fresh()
}

export const profile = reactive(load())
watch(profile, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} }, { deep: true })

export function addLang (l) { if (!profile.langs.includes(l)) profile.langs.push(l) }

// записва завършена игра (най-новата първа, пазим последните 50)
export function recordRun (run) {
  profile.runs.unshift({ ...run, at: Date.now() })
  if (profile.runs.length > 50) profile.runs.length = 50
}

export function resetProfile () {
  Object.assign(profile, fresh())
}

export function exportAll () {
  const out = {}
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith('chetiri-sutrinta')) out[k] = localStorage.getItem(k)
    }
  } catch (e) {}
  return JSON.stringify({ app: 'chetiri-sutrinta', v: 1, data: out })
}

export function importAll (text) {
  const obj = JSON.parse(text)
  if (!obj || obj.app !== 'chetiri-sutrinta' || typeof obj.data !== 'object') throw new Error('bad')
  Object.entries(obj.data).forEach(([k, v]) => {
    if (k.startsWith('chetiri-sutrinta') && typeof v === 'string') localStorage.setItem(k, v)
  })
}

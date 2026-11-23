// Постижения. Проверяват се спрямо профила, текущата игра, плана и списъка за проверка.
import { TIP_TOTAL } from './story'
import { ENDING_KEYS } from './game'

function readJSON (k) { try { return JSON.parse(localStorage.getItem(k) || '{}') } catch (e) { return {} } }

export function context (profile, state) {
  const plan = readJSON('chetiri-sutrinta-plan')
  const checks = readJSON('chetiri-sutrinta-checks-v2')
  const runs = profile.runs || []
  return {
    runs,
    endings: new Set([...state.endings, ...runs.map(r => r.ending)]),
    tips: state.tips.length,
    rolls: runs.reduce((s, r) => s + (r.rolls || 0), 0),
    planFilled: Object.values(plan).filter(v => v && String(v).trim()).length,
    bagChecked: Object.entries(checks).filter(([k, v]) => v && k.startsWith('bag:')).length,
    langs: profile.langs || [],
    quizBest: profile.quizBest || 0
  }
}

export const ACHIEVEMENTS = [
  { id: 'first', icon: 'flag', test: c => c.runs.length >= 1 },
  { id: 'together', icon: 'family_restroom', test: c => c.endings.has('together') },
  { id: 'quiet', icon: 'beach_access', test: c => c.endings.has('vacation') },
  { id: 'letter', icon: 'mail', test: c => c.endings.has('letter') },
  { id: 'unscathed', icon: 'favorite', test: c => c.runs.some(r => r.type === 'good' && r.stats && r.stats.hp >= 10) },
  { id: 'medic', icon: 'medical_services', test: c => c.runs.some(r => (r.flags || []).includes('helped')) },
  { id: 'pacifist', icon: 'do_not_touch', test: c => c.runs.some(r => r.type === 'good' && !(r.flags || []).includes('rifle')) },
  { id: 'scholar', icon: 'school', test: c => c.tips >= Math.ceil(TIP_TOTAL / 2) },
  { id: 'librarian', icon: 'local_library', test: c => c.tips >= TIP_TOTAL },
  { id: 'allends', icon: 'emoji_events', test: c => ENDING_KEYS.every(k => c.endings.has(k)) },
  { id: 'dice', icon: 'casino', test: c => c.rolls >= 30 },
  { id: 'veteran', icon: 'military_tech', test: c => c.runs.length >= 5 },
  { id: 'planner', icon: 'edit_note', test: c => c.planFilled >= 10 },
  { id: 'packed', icon: 'backpack', test: c => c.bagChecked >= 30 },
  { id: 'quiz', icon: 'quiz', test: c => c.quizBest >= 6 },
  { id: 'packer', icon: 'fitness_center', test: c => c.runs.some(r => (r.flags || []).some(f => f.startsWith('i_')) && !(r.flags || []).includes('heavy') && r.type === 'good') },
  { id: 'hardcore', icon: 'local_fire_department', test: c => c.runs.some(r => r.hard && r.type === 'good') },
  { id: 'bilingual', icon: 'translate', test: c => c.langs.includes('bg') && c.langs.includes('en') }
]

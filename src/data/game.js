import { reactive, computed, watch } from 'vue'
import { NODES, START, START_STATS, STATS, PREP, ITEMS, PACK_LIMIT, BAG_KG, SEASONS, EVENT_POOLS } from './story'
import { story } from '../i18n'
import { recordRun, profile } from './profile'
import { PROGRESS, QUIZ_UNLOCK } from './progress'
import { settings } from './settings'

const KEY = 'chetiri-sutrinta-v3'
export const ENDING_KEYS = ['vacation', 'bad', 'dead', 'together', 'scars', 'barely', 'letter', 'silence']
const AFTER = '@after'

function fresh () {
  const season = SEASONS[Math.floor(Math.random() * SEASONS.length)]
  const hard = !!settings.hard
  return {
    hard, node: START, stats: { ...START_STATS, sup: START_STATS.sup - (hard ? 1 : 0) }, flags: hard ? [season, 'hard'] : [season], tips: [], history: [START], rolls: 0, rollsOk: 0,
    endings: [], recorded: false, runStart: Date.now(), log: [], seenEv: [], after: null, progress: 0, season
  }
}
function load () {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) { const s = { ...fresh(), ...JSON.parse(raw) }; if (NODES[s.node]) return s }
  } catch (e) {}
  return fresh()
}

export const state = reactive(load())
watch(state, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} }, { deep: true })

export const node = computed(() => NODES[state.node])
export const has = f => state.flags.includes(f)
// 'a,b' = поне едно от тях; '!a' = отрицание
export const test = cond => {
  if (!cond) return true
  if (Array.isArray(cond)) return cond.some(has)
  if (cond.startsWith('!')) return !cond.slice(1).split(',').some(has)
  return cond.split(',').some(has)
}
const clamp = (k, v) => Math.max(0, Math.min(STATS[k].max, v))

export function applyEffects (eff = {}, add = []) {
  Object.entries(eff || {}).forEach(([k, d]) => { if (k in state.stats) state.stats[k] = clamp(k, state.stats[k] + d) })
  ;(add || []).forEach(f => { if (!has(f)) state.flags.push(f) })
}
const removeFlags = list => { state.flags = state.flags.filter(f => !(list || []).includes(f)) }

// ── текстове
export const nodeText = id => {
  const t = story.value.nodes[id] || {}
  // сам ли е Арен: разделен от семейството (не важи за главите на Нера и баба Ода)
  return t.solo && has('split') ? { ...t, ...t.solo } : t
}
export function visibleText (id) {
  const n = NODES[id], t = nodeText(id)
  return (n.text || []).filter(p => !Array.isArray(p) || test(p[1])).map(p => t[Array.isArray(p) ? p[0] : p]).filter(Boolean)
}
export function choiceLabel (id, i) { const c = (nodeText(id).c_ || [])[i]; return Array.isArray(c) ? c[0] : c }
export function choiceWhy (id, i) { const c = (nodeText(id).c_ || [])[i]; return Array.isArray(c) ? c[1] : '' }
export function flagName (f) {
  const s = story.value
  return (s.prep[f] && s.prep[f][0]) || (s.items && s.items[f] && s.items[f][0]) || s.flags[f] || (s.seasons && s.seasons[f]) || f
}
export const chapterName = ch => story.value.chapters[ch] || ''

export function choiceState (c) {
  if (c.reqNot && has(c.reqNot)) return { hidden: true }
  if (c.req && !test(c.req)) return { locked: true, need: (Array.isArray(c.req) ? c.req : [c.req]).map(flagName).join(' / ') }
  return { locked: false }
}

// ── часовник
export const clock = computed(() => {
  for (let i = state.history.length - 1; i >= 0; i--) {
    const n = NODES[state.history[i]]
    if (n && n.time) return { day: n.time[0], hm: n.time[1] }
  }
  return null
})

// ── преход
export function goto (id) {
  if (id === AFTER) { const a = state.after; state.after = null; return goto(a || 'final') }
  const n = NODES[id]
  if (!n) return
  state.node = id
  state.history.push(id)
  applyEffects(n.effects, n.add)
  ;(n.fx || []).forEach(f => { if (test(f.if)) applyEffects(f.e) })
  if (n.use) removeFlags(n.use)
  if (n.tip && !state.tips.includes(n.tip)) state.tips.push(n.tip)
  if (PROGRESS[id] !== undefined && PROGRESS[id] > (state.progress || 0)) state.progress = PROGRESS[id]
  if ((state.progress || 0) > (profile.maxProgress || 0)) profile.maxProgress = state.progress
  if (state.stats.hp <= 0 && !n.ending && n.type !== 'final') { goto('end_dead'); return }
  const e = endingKey()
  if (e && !state.endings.includes(e)) state.endings.push(e)
  if (e && !state.recorded) {
    state.recorded = true
    recordRun({
      ending: e, type: endingType(e), stats: { ...state.stats }, season: state.season, hard: !!state.hard,
      prep: PREP.filter(p => has(p.id)).map(p => p.id), flags: [...state.flags],
      scenes: state.history.length, rolls: state.rolls, rollsOk: state.rollsOk,
      mistakes: state.log.filter(l => l.mistake).map(l => l.mistake),
      minutes: Math.max(1, Math.round((Date.now() - (state.runStart || Date.now())) / 60000))
    })
  }
  try { window.scrollTo({ top: 0, behavior: 'smooth' }) } catch (err) {}
}

// избор (без зар и мини-игра)
export function choose (c, i) {
  log(i, c)
  applyEffects(c.effects, c.add)
  if (c.ev) return startEvent(c.ev, c.to)
  goto(c.to)
}
// случайно събитие: 70% шанс, ако има невидяно в слота
function startEvent (slot, then) {
  const pool = (EVENT_POOLS[slot] || []).filter(e => !state.seenEv.includes(e))
  if (!pool.length || Math.random() > 0.7) return goto(then)
  const ev = pool[Math.floor(Math.random() * pool.length)]
  state.seenEv.push(ev)
  state.after = then
  goto(ev)
}
// резултат от зар или мини-игра
export function resolve (c, i, ok) {
  log(i, c, ok)
  applyEffects(c.effects, c.add)
  if (c.roll) {
    if (ok) applyEffects(null, c.roll.okAdd)
    return goto(ok ? c.roll.ok : c.roll.fail)
  }
  applyEffects(ok ? c.okFx : c.failFx)
  goto(ok ? c.ok : c.fail)
}
function log (i, c, ok) {
  const entry = { n: state.node, i }
  if (c.mistake) entry.mistake = c.mistake
  if (ok !== undefined) entry.ok = ok
  if (c.game) entry.game = c.game
  state.log.push(entry)
}

// ── край
export function endingKey () {
  const n = NODES[state.node]
  if (!n) return null
  if (n.ending) return n.ending
  if (n.type !== 'final') return null
  if (state.node === 'end_mob') return has('code') ? 'letter' : 'silence'
  const { hp, calm, sup } = state.stats
  if (hp >= 6 && calm >= 5 && sup >= 2) return 'together'
  if (hp >= 3) return 'scars'
  return 'barely'
}
export function endingType (k) {
  return { vacation: 'good', together: 'good', letter: 'good', bad: 'bad', dead: 'bad' }[k] || 'mixed'
}

// ── разбор: грешки, неуспешни хвърляния/игри, липсваща подготовка
export function recap () {
  const mistakes = []
  const seen = new Set()
  state.log.forEach(l => {
    if (l.mistake && !seen.has(l.n + l.i)) { seen.add(l.n + l.i); mistakes.push({ node: l.n, i: l.i, tip: l.mistake }) }
  })
  const failed = state.log.filter(l => l.ok === false).map(l => ({ node: l.n, i: l.i, game: l.game }))
  const missing = PREP.filter(p => !has(p.id) && ['bag', 'code', 'med', 'civil', 'maps'].includes(p.id)).map(p => p.id)
  const good = state.log.filter(l => l.ok === true).length
  return { mistakes, failed, missing, good }
}

// ── зарове
export function rollDice (roll) {
  const d = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]
  const mods = []
  ;(roll.bonus || []).forEach(f => {
    if (!has(f)) return
    const m = mods.find(x => x.flag === f)
    if (m) m.v++; else mods.push({ flag: f, v: 1 })
  })
  if (state.stats.calm >= 7) mods.push({ flag: '_calm', v: 1 })
  if (state.stats.calm <= 2) mods.push({ flag: '_panic', v: -2 })
  if (state.hard) mods.push({ flag: '_hard', v: -1 })
  const total = d[0] + d[1] + mods.reduce((s, m) => s + m.v, 0)
  const ok = total >= roll.target
  state.rolls++
  if (ok) state.rollsOk = (state.rollsOk || 0) + 1
  return { d, mods, total, target: roll.target, ok }
}

// ── подготовка и раница
export function setPrep (ids) {
  state.flags = state.flags.filter(f => !PREP.some(p => p.id === f))
  ids.forEach(f => state.flags.push(f))
  state.stats.sup = START_STATS.sup - (state.hard ? 1 : 0) + (ids.includes('water') ? 2 : 0) + (ids.includes('village') ? 2 : 0) + (ids.includes('bag') ? 1 : 0)
  state.stats.calm = START_STATS.calm + (ids.includes('code') ? 1 : 0) + (ids.includes('people') ? 1 : 0)
}
export const packWeight = ids => Math.round((BAG_KG + ids.reduce((s, id) => s + ((ITEMS.find(i => i.id === id) || {}).kg || 0), 0)) * 10) / 10
export function setPack (ids) {
  state.flags = state.flags.filter(f => !f.startsWith('i_') && f !== 'heavy')
  ids.forEach(f => state.flags.push(f))
  if (packWeight(ids) > PACK_LIMIT) state.flags.push('heavy')
}

export function restart () {
  const keep = { tips: [...state.tips], endings: [...state.endings] }
  Object.assign(state, fresh(), keep)
  try { window.scrollTo({ top: 0 }) } catch (e) {}
}

export const started = computed(() => state.history.length > 1)
export const prepLimit = computed(() => state.hard ? 3 : 5)
// тестът се отключва при 70% от историята (най-добрият достигнат прогрес)
export const bestProgress = computed(() => Math.max(profile.maxProgress || 0, state.progress || 0))
export const quizUnlocked = computed(() => bestProgress.value >= QUIZ_UNLOCK)
export { QUIZ_UNLOCK }

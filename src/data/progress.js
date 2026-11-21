// Прогрес в историята (0-100) за всяка сцена.
// Всяка глава има свой диапазон; в главата процентът расте с разстоянието от началото.
// Финалите дават 100. Ранните краища (бягство преди войната, смърт) не дават прогрес.
// Случайните събития нямат собствен прогрес: остава този от предишната сцена.
import { NODES, START, EVENT_POOLS } from './story.js'

const RANGES = {
  p: [0, 8], c1: [8, 24], h: [8, 30], c2: [24, 38], mila: [38, 46], c3: [38, 50],
  c4: [50, 76], c5: [76, 94], baba: [94, 98]
}
const MOB = ['mobilized', 'mob_drill', 'mob_smoke', 'mob_smoke_bad', 'mob_sniper', 'mob_sniper_bad', 'mob_building',
  'mob_building_ok', 'mob_building_bad', 'mob_trap', 'mob_redzone', 'mob_ok', 'mob_bad', 'mob_prisoner']

// разстояние от началото (BFS)
const edges = {}
Object.entries(NODES).forEach(([id, n]) => {
  const e = []
  if (n.next) e.push(n.next)
  if (n.type === 'prep') e.push('pack')
  ;(n.choices || []).forEach(c => {
    if (c.to && c.to !== '@after') e.push(c.to)
    if (c.roll) e.push(c.roll.ok, c.roll.fail)
    if (c.game) e.push(c.ok, c.fail)
  })
  edges[id] = e.filter(x => NODES[x])
})
const dist = { [START]: 0 }
const q = [START]
while (q.length) {
  const id = q.shift()
  edges[id].forEach(x => { if (dist[x] === undefined) { dist[x] = dist[id] + 1; q.push(x) } })
}

export const PROGRESS = {}
const byCh = {}
Object.entries(NODES).forEach(([id, n]) => { if (RANGES[n.ch] && dist[id] !== undefined) (byCh[n.ch] = byCh[n.ch] || []).push(id) })
Object.entries(byCh).forEach(([ch, ids]) => {
  const [lo, hi] = RANGES[ch]
  const ds = ids.map(id => dist[id])
  const min = Math.min(...ds), max = Math.max(...ds)
  ids.forEach(id => { PROGRESS[id] = Math.round(lo + (max > min ? (dist[id] - min) / (max - min) : 0) * (hi - lo)) })
})
MOB.forEach((id, i) => { PROGRESS[id] = Math.round(30 + i / (MOB.length - 1) * 64) })
Object.entries(NODES).forEach(([id, n]) => { if (n.type === 'final') PROGRESS[id] = 100 })
// събития и ранни краища: без собствен прогрес
Object.values(EVENT_POOLS).flat().forEach(e => { delete PROGRESS[e] })

export const QUIZ_UNLOCK = 70

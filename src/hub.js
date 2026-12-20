// =====================================================================
// Game Book Hub – прогрес и резултати в профила на читателя (хъб → Профил → Прогрес).
// Слуша хранилищата на книгата и праща към хъба: „докъде си стигнал“ (gbh.status),
// откритите краища (gbh.ending), стигнатите глави и задачите, завършването (gbh.complete).
// Кодът на книгата не зависи от това: без хъба (директно отваряне) нищо не се праща.
// Вика се от src/main.js, след като книгата е тръгнала.
// =====================================================================
import { watch } from 'vue'
import { Notify } from 'quasar'
import { i18n } from './i18n'
import { state, node, chapterName } from './data/game'
import { profile } from './data/profile'
import storyBg from './i18n/story/bg.js'
import storyEn from './i18n/story/en.js'

// ---- общо за всички книги: безопасно извикване (книгата никога не спира заради хъба) ----
export const safe = (fn) => {
  try {
    const r = fn()
    if (r && typeof r.catch === 'function') r.catch(() => {})
  } catch {
    /* книгата продължава */
  }
}

/** краят се праща към хъба само веднъж (SDK-то помни откритите краища на устройството) */
export const endingOnce = (gbh, id) => {
  if (!id) return
  const seen = gbh.localEndings?.() ?? []
  if (seen.includes(String(id))) return
  safe(() => gbh.ending(String(id)))
}

/** „Докъде си стигнал“ – само ако се е променило (иначе нищо не се праща) */
let lastStatus = ''
export const statusIfChanged = (gbh, s) => {
  const key = JSON.stringify(s)
  if (key === lastStatus) return
  lastStatus = key
  safe(() => gbh.status(s))
}

export function connectHub ({ gbh }) {
  // главата и прогресът (0–100) на самата игра
  const chap = (st, ch) => st?.chapters?.[ch] || ''
  const sendStatus = () => {
    const ch = node.value?.ch
    if (!ch) return
    statusIfChanged(gbh, {
      label: chap(storyBg, ch) || chapterName(ch),
      label_en: chap(storyEn, ch) || chapterName(ch),
      percent: Math.max(0, Math.min(100, Math.round(state.progress || 0)))
    })
  }
  sendStatus()
  watch(() => [state.node, state.progress], sendStatus)

  // краищата – от текущата игра и от историята на изиграните
  const all = () => [...new Set([...(state.endings || []), ...(profile.runs || []).map((r) => r.ending)])].filter(Boolean)
  watch(() => all().join(','), () => all().forEach((id) => endingOnce(gbh, id)), { immediate: true })

  // стигнатите глави (всяка по веднъж за сесията; SDK-то ги праща само при връзка с хъба)
  const chaptersSent = new Set()
  watch(
    () => node.value?.ch,
    (ch) => {
      if (!ch || chaptersSent.has(ch)) return
      chaptersSent.add(ch)
      safe(() => gbh.chapter(ch))
    },
    { immediate: true }
  )

  // отговорите от теста (QuizPage пуска събитие chetiri:task)
  window.addEventListener('chetiri:task', (e) => {
    const d = e.detail || {}
    if (d.ref) safe(() => gbh.task(d.ref, d.correct))
  })

  // игра, стигнала до край → завършена
  watch(
    () => state.recorded,
    (now, before) => {
      if (now && !before) safe(() => gbh.complete())
    }
  )

  // на друго устройство има по-нов запис → предлагаме да се зареди (иначе следващото пазене тук го презаписва)
  let asked = false
  gbh.on('change', (e) => {
    if (e.reason !== 'remote-newer' || e.slot !== 'storage' || asked) return
    asked = true
    const t = i18n.global.t
    safe(() =>
      Notify.create({
        message: t('hub.newer'),
        timeout: 0,
        color: 'grey-9',
        position: 'bottom',
        actions: [
          { label: t('hub.reload'), color: 'amber', handler: () => location.reload() },
          { label: t('hub.later'), color: 'grey-5', handler: () => {} }
        ]
      })
    )
  })
}

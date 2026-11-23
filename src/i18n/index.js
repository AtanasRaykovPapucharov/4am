import { createI18n } from 'vue-i18n'
import { computed } from 'vue'
import { Lang } from 'quasar'
import qBg from 'quasar/lang/bg'
import qEn from 'quasar/lang/en-US'
import uiBg from './ui/bg'
import uiEn from './ui/en'
import storyBgBase from './story/bg'
import storyEnBase from './story/en'
import storyBgExtra from './story/bg.extra'
import storyEnExtra from './story/en.extra'
import soloBg from './story/bg.solo'
import soloEn from './story/en.solo'
import contentBg from './content/bg'
import contentEn from './content/en'
import { addLang } from '../data/profile'

const KEY = 'chetiri-sutrinta-lang'
export const LOCALES = [{ code: 'bg', label: 'БГ' }, { code: 'en', label: 'EN' }]

function initial () {
  try { const s = localStorage.getItem(KEY); if (s === 'bg' || s === 'en') return s } catch (e) {}
  const nav = (typeof navigator !== 'undefined' && navigator.language) || 'bg'
  return nav.toLowerCase().startsWith('bg') ? 'bg' : (nav.toLowerCase().startsWith('en') ? 'en' : 'bg')
}

export const i18n = createI18n({
  legacy: false,
  locale: initial(),
  fallbackLocale: 'bg',
  messages: { bg: uiBg, en: uiEn }
})

export const locale = i18n.global.locale
// сливане на основния текст с разширението
function mergeStory (base, extra, solo = {}) {
  const out = { ...base, ...extra }
  ;['chapters', 'tips', 'bonus', 'flags'].forEach(k => { out[k] = { ...(base[k] || {}), ...(extra[k] || {}) } })
  out.nodes = { ...base.nodes }
  Object.entries(extra.nodes || {}).forEach(([id, t]) => { out.nodes[id] = { ...(base.nodes[id] || {}), ...t } })
  // варианти за самотния път (Арен разделен от семейството)
  Object.entries(solo).forEach(([id, t]) => { if (out.nodes[id]) out.nodes[id] = { ...out.nodes[id], solo: t } })
  return out
}
const storyBg = mergeStory(storyBgBase, storyBgExtra, soloBg)
const storyEn = mergeStory(storyEnBase, storyEnExtra, soloEn)
const STORY = { bg: storyBg, en: storyEn }
const CONTENT = { bg: contentBg, en: contentEn }
export const story = computed(() => STORY[locale.value] || storyBg)
export const content = computed(() => CONTENT[locale.value] || contentBg)

function apply (l) {
  addLang(l)
  try { document.documentElement.lang = l } catch (e) {}
  try { document.title = uiOf(l).meta.title } catch (e) {}
  Lang.set(l === 'en' ? qEn : qBg)
}
function uiOf (l) { return l === 'en' ? uiEn : uiBg }

export function setLocale (l) {
  locale.value = l
  try { localStorage.setItem(KEY, l) } catch (e) {}
  apply(l)
}
export function initLocale () { apply(locale.value) }

// Настройки на достъпността и звука (localStorage).
import { reactive, watch } from 'vue'
const KEY = 'chetiri-sutrinta-settings'
let saved = {}
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) {}
export const settings = reactive({ hard: false, sfx: true, muted: true, sound: false, volume: 0.5, font: 1, contrast: false, ...saved })
function apply () {
  try {
    document.documentElement.style.setProperty('--fs', String(settings.font))
    document.body.classList.toggle('hc', !!settings.contrast)
  } catch (e) {}
}
watch(settings, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} apply() }, { deep: true })
apply()

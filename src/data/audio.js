// Процедурна звукова атмосфера (Web Audio), без аудиофайлове.
// Стартира само след действие на потребителя.
import { watch } from 'vue'
import { settings } from './settings'

let ctx = null, master = null, layers = [], current = null

const PRESETS = {
  // [тип шум, честота на филтъра, сила, сирена?, пукане?]
  storm: ['pink', 500, 0.5], table: ['brown', 220, 0.15, false, false], night: ['pink', 700, 0.35],
  fire: ['brown', 180, 0.6, true], tv: ['brown', 300, 0.15], traffic: ['brown', 160, 0.7], car: ['brown', 120, 0.5],
  city: ['brown', 250, 0.35], road: ['pink', 400, 0.35], checkpoint: ['brown', 200, 0.4], forest: ['pink', 900, 0.4],
  siren: ['brown', 200, 0.5, true], medic: ['brown', 220, 0.3], camp: ['pink', 700, 0.3, false, true],
  flash: ['brown', 90, 0.8], village: ['pink', 1100, 0.25], dawn: ['pink', 1300, 0.2], dark: ['brown', 80, 0.25],
  river: ['white', 1400, 0.45], snow: ['pink', 600, 0.3]
}

const cache = {}
function noiseBuffer (type) {
  if (cache[type]) return cache[type]
  const len = ctx.sampleRate * 3
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  let last = 0, b0 = 0, b1 = 0, b2 = 0
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1
    if (type === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5 } else if (type === 'pink') {
      b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056
      d[i] = (b0 + b1 + b2 + w * 0.05) * 0.9
    } else d[i] = w * 0.4
  }
  cache[type] = buf
  return buf
}

function ensure () {
  if (ctx) return true
  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    ctx = new AC()
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination)
    return true
  } catch (e) { return false }
}

function stopLayers () {
  layers.forEach(l => { try { l.stop() } catch (e) {} })
  layers = []
}

function build (scene) {
  const p = PRESETS[scene] || PRESETS.night
  stopLayers()
  const src = ctx.createBufferSource(); src.buffer = noiseBuffer(p[0]); src.loop = true
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = p[1]
  const g = ctx.createGain(); g.gain.value = p[2] * 0.25
  // бавно „дишане“ на вятъра
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08
  const lg = ctx.createGain(); lg.gain.value = p[2] * 0.08
  lfo.connect(lg); lg.connect(g.gain)
  src.connect(f); f.connect(g); g.connect(master)
  src.start(); lfo.start()
  layers.push(src, lfo)
  if (p[3]) { // сирена далече
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 520
    const m = ctx.createOscillator(); m.frequency.value = 0.18
    const mg = ctx.createGain(); mg.gain.value = 140
    m.connect(mg); mg.connect(o.frequency)
    const og = ctx.createGain(); og.gain.value = 0.018
    o.connect(og); og.connect(master); o.start(); m.start()
    layers.push(o, m)
  }
  if (p[4]) { // пукане на огън
    const tick = () => {
      if (!layers.length || current !== scene) return
      const b = ctx.createBufferSource(); b.buffer = noiseBuffer('white')
      const bg = ctx.createGain(); bg.gain.setValueAtTime(0.12, ctx.currentTime); bg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2000
      b.connect(hp); hp.connect(bg); bg.connect(master); b.start(); b.stop(ctx.currentTime + 0.06)
      setTimeout(tick, 120 + Math.random() * 900)
    }
    setTimeout(tick, 300)
  }
}

export function setScene (scene) {
  current = scene
  if (!settings.sound || settings.muted || !ensure()) return
  try { if (ctx.state === 'suspended') ctx.resume() } catch (e) {}
  build(scene)
  master.gain.setTargetAtTime(settings.volume * 0.6, ctx.currentTime, 0.8)
}

export function stopSound () {
  if (!ctx) return
  try { master.gain.setTargetAtTime(0, ctx.currentTime, 0.3) } catch (e) {}
  setTimeout(stopLayers, 900)
}

// ── много леки звукови ефекти (без файлове)
const sfxOn = () => settings.sfx !== false && !settings.muted && settings.volume > 0 && ensure()
function resume () { try { if (ctx.state === 'suspended') ctx.resume() } catch (e) {} }
function tone (freq, dur, vol, type = 'sine', delay = 0, slide = 0) {
  const t = ctx.currentTime + delay
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur)
  const g = ctx.createGain()
  const v = vol * settings.volume
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02)
}
function noise (dur, vol, freq, delay = 0, q = 0.8) {
  const t = ctx.currentTime + delay
  const b = ctx.createBufferSource(); b.buffer = noiseBuffer('white')
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q
  const g = ctx.createGain(); const v = vol * settings.volume
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, v), t + dur * 0.3)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  b.connect(f); f.connect(g); g.connect(ctx.destination); b.start(t, Math.random()); b.stop(t + dur + 0.02)
}
export const sfx = {
  click () { if (!sfxOn()) return; resume(); tone(1150, 0.045, 0.035, 'triangle') },
  page () { if (!sfxOn()) return; resume(); noise(0.22, 0.05, 2400, 0, 0.6); noise(0.16, 0.03, 4200, 0.06, 0.7) },
  chime () { if (!sfxOn()) return; resume(); tone(659, 0.5, 0.04); tone(988, 0.7, 0.03, 'sine', 0.09) },
  achievement () { if (!sfxOn()) return; resume(); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.55, 0.035, 'sine', i * 0.08)) },
  good () { if (!sfxOn()) return; resume(); tone(587, 0.25, 0.04, 'triangle'); tone(880, 0.4, 0.035, 'triangle', 0.1) },
  bad () { if (!sfxOn()) return; resume(); tone(220, 0.45, 0.045, 'triangle', 0, -70) },
  up () { if (!sfxOn()) return; resume(); tone(740, 0.12, 0.025, 'sine', 0, 160) },
  down () { if (!sfxOn()) return; resume(); tone(160, 0.22, 0.05, 'sine', 0, -50) },
  dice () {
    if (!sfxOn()) return; resume()
    for (let i = 0; i < 6; i++) noise(0.045, 0.12, 2500 + Math.random() * 1500, i * 0.07 + Math.random() * 0.03, 2)
  }
}
export function diceSound () { sfx.dice() }

watch(() => settings.sound && !settings.muted, on => { if (on) setScene(current || 'night'); else stopSound() })
watch(() => settings.volume, v => { if (ctx && settings.sound && !settings.muted) master.gain.setTargetAtTime(v * 0.6, ctx.currentTime, 0.2) })

// ── четене на глас
export function speak (text, lang) {
  try {
    const s = window.speechSynthesis
    if (!s) return false
    s.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'en' ? 'en-GB' : 'bg-BG'
    const v = s.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(lang))
    if (v) u.voice = v
    u.rate = 0.95
    s.speak(u)
    return true
  } catch (e) { return false }
}
export function stopSpeak () { try { window.speechSynthesis && window.speechSynthesis.cancel() } catch (e) {} }
export const canSpeak = () => { try { return !!window.speechSynthesis } catch (e) { return false } }

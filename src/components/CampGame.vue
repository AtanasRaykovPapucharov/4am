<template>
  <q-dialog :model-value="open" persistent>
    <q-card class="game-card wide-game">
      <q-card-section>
        <div class="kicker">{{ solo ? t('camp.titleSolo') : t('camp.title') }}</div>
        <div class="q-mt-sm">{{ t(solo ? 'camp.introSolo' : 'camp.intro', { s: speedTxt }) }}</div>
      </q-card-section>
      <q-card-section>
        <svg viewBox="0 0 600 300" class="camp-svg" role="group" :aria-label="t('camp.pick')">
          <rect width="600" height="300" fill="#15181b" />
          <!-- гора -->
          <path d="M0 0 H380 V300 H0Z" fill="url(#ctrees)" />
          <defs>
            <pattern id="ctrees" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M11 4 L16 14 L6 14Z" fill="#3e5a44" opacity=".7" /></pattern>
          </defs>
          <!-- поле -->
          <rect x="380" y="0" width="220" height="300" fill="#2a2a22" />
          <text x="490" y="30" class="cmp-l" text-anchor="middle">{{ t('camp.b') }}</text>
          <!-- поток -->
          <path d="M330 0 C350 80 300 150 360 220 C380 250 370 280 380 300" stroke="#4c7da0" stroke-width="5" fill="none" />
          <!-- път -->
          <path d="M20 260 C120 230 200 200 340 160 L480 140" stroke="#e0a43a" stroke-width="3" stroke-dasharray="7 7" fill="none" />
          <circle cx="20" cy="260" r="7" fill="#c8402a" /><text x="34" y="280" class="cmp-l">8:00</text>
          <!-- линийка -->
          <g transform="translate(20 20)"><rect width="112" height="5" fill="#e9e4d6" /><text x="0" y="20" class="cmp-l">0</text><text x="112" y="20" class="cmp-l" text-anchor="end">5 {{ t('map.km') }}</text></g>
          <!-- места -->
          <g v-for="p in places" :key="p.k" class="camp-pt" tabindex="0" role="button" :aria-label="t('camp.' + p.k)" @click="pick(p.k)" @keyup.enter="pick(p.k)">
            <circle :cx="p.x" :cy="p.y" r="16" :class="{ sel: picked === p.k }" />
            <text :x="p.x" :y="p.y + 5" text-anchor="middle" class="camp-k">{{ p.k.toUpperCase() }}</text>
          </g>
        </svg>
        <div class="column q-gutter-xs q-mt-sm">
          <div v-for="p in places" :key="'l' + p.k" class="text-caption">
            <b>{{ p.k.toUpperCase() }}</b> · {{ t('camp.' + p.k) }} · {{ t('camp.dist', { km: p.km, h: arrive(p.km) }) }}
          </div>
        </div>
        <div v-if="picked" class="tq-fb q-mt-md" :class="picked === 'a' ? 'ok' : 'bad'">{{ msg }}</div>
      </q-card-section>
      <q-card-actions align="right" v-if="picked">
        <q-btn unelevated color="primary" icon-right="arrow_forward" :label="t('camp.cont')" @click="$emit('done', picked === 'a')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { sfx } from '../data/audio'
import { has } from '../data/game'
const props = defineProps({ open: Boolean })
defineEmits(['done'])
const { t, locale } = useI18n()
const solo = computed(() => has('split'))
const speed = computed(() => has('split') ? 3 : has('mila_hurt') ? 1.5 : 2)
const speedTxt = computed(() => Number(speed.value).toLocaleString(locale.value === 'en' ? 'en-GB' : 'bg-BG'))
const places = computed(() => {
  const s = speed.value
  return [
    { k: 'a', x: 340, y: 165, km: Math.round(s * 5.5) },
    { k: 'b', x: 470, y: 142, km: Math.round(s * 8.5) },
    { k: 'c', x: 170, y: 205, km: Math.round(s * 4) }
  ]
})
// пристигане: 8:00 + път + 30 мин почивка на всеки 2 часа
function arrive (km) {
  const walk = km / speed.value
  const mins = Math.round((walk + Math.floor(walk / 2) * 0.5) * 60)
  const total = 8 * 60 + mins
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}
const picked = ref(null)
watch(() => props.open, o => { if (o) picked.value = null })
const msg = computed(() => ({ a: t('camp.okA'), b: t('camp.badB'), c: t('camp.badC') }[picked.value] || ''))
function pick (k) { picked.value = k; if (k === 'a') sfx.good(); else sfx.bad() }
</script>

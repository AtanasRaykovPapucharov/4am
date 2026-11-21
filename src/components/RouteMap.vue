<template>
  <div class="route-map">
    <svg viewBox="0 0 1000 640" role="img" :aria-label="t('map.aria')">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".04" />
        </pattern>
        <pattern id="trees" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M11 4 L16 14 L6 14Z" fill="#3e5a44" opacity=".55" />
        </pattern>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V10" stroke="#8a7b62" stroke-opacity=".35" stroke-width="3" />
        </pattern>
        <radialGradient id="blast">
          <stop offset="0" stop-color="#fff6d8" stop-opacity=".95" />
          <stop offset=".4" stop-color="#ffb24a" stop-opacity=".5" />
          <stop offset="1" stop-color="#ff7a3a" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect width="1000" height="640" fill="#15181b" />
      <rect width="1000" height="640" fill="url(#grid)" />

      <!-- планини и гори -->
      <path d="M120 330 Q200 270 290 300 Q360 330 340 400 Q300 470 200 450 Q120 430 120 330Z" fill="url(#hatch)" />
      <path d="M560 470 Q640 430 720 470 Q800 500 860 470 Q960 440 1000 480 V640 H560Z" fill="url(#trees)" />
      <path d="M520 420 Q560 400 600 430 Q620 470 580 490 Q530 480 520 420Z" fill="url(#trees)" />
      <path d="M760 360 Q830 330 900 370 Q930 410 880 430 Q800 430 760 360Z" fill="url(#hatch)" />

      <!-- Искър и приток -->
      <path d="M1000 470 C900 468 800 466 738 478 C690 488 620 430 565 386 C510 342 470 300 515 205 C550 135 590 70 630 0" fill="none" stroke="#4c7da0" stroke-width="7" stroke-linecap="round" opacity=".8" />
      <path d="M640 640 C660 600 690 560 704 528 C716 500 726 488 738 478" fill="none" stroke="#4c7da0" stroke-width="3.5" opacity=".75" />

      <!-- град -->
      <ellipse cx="300" cy="205" rx="215" ry="125" fill="#22262b" stroke="#3a3f46" />
      <ellipse cx="300" cy="205" rx="205" ry="117" fill="none" stroke="#c8a24a" stroke-opacity=".5" stroke-width="3" stroke-dasharray="2 0" />
      <path d="M300 205 L60 150 M300 205 L520 210 L1000 190 M300 205 L470 330 L580 392 L690 440 L738 478 M300 205 L280 20 M300 205 L180 330" stroke="#c8a24a" stroke-opacity=".45" stroke-width="2.5" fill="none" />
      <path d="M738 478 L840 520 L922 592" stroke="#c8a24a" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 6" fill="none" />

      <!-- фронт и база -->
      <path d="M180 30 Q300 60 420 40 T700 50" fill="none" stroke="#d9473a" stroke-width="2" stroke-dasharray="10 6" opacity=".6" />
      <circle v-if="seen('flash')" :cx="L.base.x" :cy="L.base.y" r="70" fill="url(#blast)" class="blast" />
      <path :d="`M${L.base.x - 8} ${L.base.y + 6} h16 v-12 h-16Z`" fill="#6a6f76" />

      <!-- надписи -->
      <g class="lbl">
        <text x="300" y="215" class="city">{{ t('map.sofia') }}</text>
        <text x="135" y="168">{{ t('map.lyulin') }}</text>
        <text x="372" y="262">{{ t('map.mladost') }}</text>
        <text x="225" y="380" class="mt">{{ t('map.vitosha') }}</text>
        <text x="830" y="395" class="mt">{{ t('map.plana') }}</text>
        <text x="575" y="300" class="river" transform="rotate(-55 575 300)">{{ t('map.iskar') }}</text>
        <text x="690" y="425">{{ t('map.town') }}</text>
        <text x="900" y="628" class="dest">{{ t('map.village') }}</text>
        <text x="560" y="72">{{ t('map.base') }}</text>
        <text x="300" y="58" class="front">{{ t('map.front') }}</text>
        <text x="800" y="182">{{ t('map.highway') }}</text>
      </g>

      <!-- планиран маршрут -->
      <polyline v-if="planned" :points="pts(PLANNED)" fill="none" stroke="#e0a43a" stroke-width="3" stroke-dasharray="8 8" opacity=".85" />
      <g v-if="planned">
        <circle v-for="k in PLANNED" :key="'p' + k" :cx="L[k].x" :cy="L[k].y" r="5" fill="#15181b" stroke="#e0a43a" stroke-width="2" />
      </g>

      <!-- изминат път -->
      <polyline v-if="path.length > 1" :points="pts(path)" fill="none" stroke="#c8402a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
      <circle v-for="(k, i) in path" :key="k + i" :cx="L[k].x" :cy="L[k].y" r="4" fill="#c8402a" />

      <!-- цел -->
      <path :d="star(L.village.x, L.village.y)" fill="#e0a43a" />

      <!-- текуща позиция -->
      <g v-if="cur">
        <circle :cx="cur.x" :cy="cur.y" r="16" fill="#c8402a" opacity=".25" class="ping" />
        <circle :cx="cur.x" :cy="cur.y" r="8" fill="#fff" stroke="#c8402a" stroke-width="4" />
      </g>

      <!-- мащаб -->
      <g transform="translate(40 600)">
        <rect width="112" height="6" fill="#e9e4d6" /><rect width="56" height="6" fill="#15181b" stroke="#e9e4d6" />
        <text x="0" y="-8" class="lbl-s">0</text><text x="112" y="-8" class="lbl-s" text-anchor="end">10 {{ t('map.km') }}</text>
      </g>
      <g class="compass" transform="translate(938 66)">
        <circle r="46" fill="#15181b" fill-opacity=".85" stroke="#3a3f46" stroke-width="2" />
        <circle r="36" fill="none" stroke="#3a3f46" stroke-width="1" />
        <g stroke="#6a6f76" stroke-width="1.5">
          <line v-for="a in 24" :key="a" :x1="0" :y1="-36" :x2="0" :y2="a % 6 === 0 ? -28 : -32" :transform="`rotate(${a * 15})`" />
        </g>
        <path d="M0 -30 L7 0 L0 30 L-7 0Z" fill="#3a3f46" transform="rotate(45)" />
        <path d="M0 -30 L7 0 L0 30 L-7 0Z" fill="#3a3f46" transform="rotate(-45)" />
        <path d="M0 -30 L8 0 L-8 0Z" fill="#c8402a" />
        <path d="M0 30 L8 0 L-8 0Z" fill="#e9e4d6" />
        <circle r="3.5" fill="#15181b" stroke="#e9e4d6" stroke-width="1.5" />
        <text y="-49" class="cmp n" text-anchor="middle">{{ t('map.north') }}</text>
        <text x="55" y="5" class="cmp" text-anchor="middle">{{ t('map.east') }}</text>
        <text y="62" class="cmp" text-anchor="middle">{{ t('map.south') }}</text>
        <text x="-55" y="5" class="cmp" text-anchor="middle">{{ t('map.west') }}</text>
      </g>
    </svg>
    <div v-if="planned" class="map-note">
      {{ t('map.planned', { km: plannedKm, h: Math.ceil(plannedKm / speed), s: speed }) }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { LOCS as L, PLANNED, routeKm } from '../data/map'
import { NODES } from '../data/story'
import { state, has } from '../data/game'

const props = defineProps({ planned: Boolean })
const { t } = useI18n()

const seen = id => state.history.includes(id)
const path = computed(() => {
  const out = []
  state.history.forEach(id => {
    const k = NODES[id] && NODES[id].loc
    if (k && L[k] && out[out.length - 1] !== k) out.push(k)
  })
  return out
})
const cur = computed(() => {
  const k = NODES[state.node] && NODES[state.node].loc
  return k ? L[k] : null
})
const pts = keys => keys.filter(k => L[k]).map(k => `${L[k].x},${L[k].y}`).join(' ')
const plannedKm = computed(() => routeKm(PLANNED))
const speed = computed(() => (has('split') ? 3 : 2))
function star (x, y) {
  const p = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 6 : 14, a = -Math.PI / 2 + i * Math.PI / 5
    p.push(`${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`)
  }
  return 'M' + p.join('L') + 'Z'
}
</script>

<style scoped>
.route-map svg { width: 100%; height: auto; display: block; border-radius: 10px; border: 1px solid #2c3036; }
.lbl text { font-family: 'Oswald', sans-serif; font-size: 15px; fill: #b9b2a0; text-anchor: middle; letter-spacing: .04em; paint-order: stroke; stroke: #15181b; stroke-width: 4px; }
.lbl .city { font-size: 30px; fill: #e9e4d6; letter-spacing: .18em; text-transform: uppercase; }
.lbl .mt { fill: #a8987a; font-style: italic; }
.lbl .river { fill: #7fb0d4; font-size: 14px; }
.lbl .dest { fill: #e0a43a; font-size: 18px; }
.lbl .front { fill: #e8705f; }
.cmp { font-family: 'Oswald', sans-serif; font-size: 14px; fill: #b9b2a0; font-weight: 700; }
.cmp.n { fill: #e8705f; font-size: 16px; }
.lbl-s { font-family: 'Oswald', sans-serif; font-size: 13px; fill: #e9e4d6; }
.ping { animation: ping 1.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes ping { 0% { transform: scale(.6); opacity: .6 } 100% { transform: scale(2.2); opacity: 0 } }
.blast { animation: blastpulse 3s ease-in-out infinite; }
@keyframes blastpulse { 0%, 100% { opacity: .75 } 50% { opacity: 1 } }
.map-note { margin-top: 10px; color: #d8d1bf; font-size: 15px; }
@media (prefers-reduced-motion: reduce) { .ping, .blast { animation: none; } }
</style>

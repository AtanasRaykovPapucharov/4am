<template>
  <div class="route-map">
    <svg viewBox="0 0 1000 640" role="img" :aria-label="t('map.aria')">
      <defs>
        <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1a1d20" /><stop offset=".55" stop-color="#171a1c" /><stop offset="1" stop-color="#14181a" />
        </linearGradient>
        <radialGradient id="hill" cx=".45" cy=".4" r=".6">
          <stop offset="0" stop-color="#3b3326" stop-opacity=".55" /><stop offset="1" stop-color="#3b3326" stop-opacity="0" />
        </radialGradient>
        <pattern id="trees" width="18" height="16" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="2.6" fill="#4a6b50" opacity=".55" /><circle cx="13" cy="12" r="2.2" fill="#4a6b50" opacity=".45" />
        </pattern>
        <pattern id="urban" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="#3a3f46" stroke-width="1.2" />
        </pattern>
        <radialGradient id="blast">
          <stop offset="0" stop-color="#fff6d8" stop-opacity=".95" /><stop offset=".4" stop-color="#ffb24a" stop-opacity=".5" /><stop offset="1" stop-color="#ff7a3a" stop-opacity="0" />
        </radialGradient>
        <path id="ridgeA" d="M120 380 C130 320 200 290 260 305 C330 320 350 370 330 420 C305 470 220 470 170 450 C130 435 115 410 120 380Z" />
        <path id="ridgeB" d="M770 380 C790 345 850 335 895 360 C925 380 915 420 880 432 C835 445 780 425 770 380Z" />
      </defs>

      <!-- суша и релеф -->
      <rect width="1000" height="640" fill="url(#land)" />
      <ellipse cx="230" cy="385" rx="170" ry="120" fill="url(#hill)" />
      <ellipse cx="845" cy="390" rx="110" ry="80" fill="url(#hill)" />
      <ellipse cx="790" cy="560" rx="200" ry="90" fill="url(#hill)" opacity=".6" />
      <g fill="none" stroke="#8a7b62" stroke-linejoin="round">
        <use v-for="(k, i) in [1, .82, .64, .46, .28]" :key="'ra' + i" href="#ridgeA" :stroke-opacity=".16 + i * .05" stroke-width="1.1"
          :transform="`translate(230 385) scale(${k}) translate(-230 -385)`" />
        <use v-for="(k, i) in [1, .75, .5]" :key="'rb' + i" href="#ridgeB" :stroke-opacity=".18 + i * .06" stroke-width="1.1"
          :transform="`translate(845 390) scale(${k}) translate(-845 -390)`" />
      </g>
      <path d="M700 560 C760 520 860 515 960 540" fill="none" stroke="#8a7b62" stroke-opacity=".22" />
      <path d="M690 585 C760 548 870 545 990 570" fill="none" stroke="#8a7b62" stroke-opacity=".16" />

      <!-- гори -->
      <path d="M548 470 C560 438 610 425 655 440 C700 455 735 470 770 458 C830 440 880 455 930 448 C970 444 1000 460 1000 470 V640 H600 C585 600 560 560 548 520Z" fill="#1c2620" />
      <path d="M548 470 C560 438 610 425 655 440 C700 455 735 470 770 458 C830 440 880 455 930 448 C970 444 1000 460 1000 470 V640 H600 C585 600 560 560 548 520Z" fill="url(#trees)" />
      <path d="M515 420 C530 398 575 400 598 425 C612 448 600 478 572 486 C540 490 515 465 515 420Z" fill="#1c2620" />
      <path d="M515 420 C530 398 575 400 598 425 C612 448 600 478 572 486 C540 490 515 465 515 420Z" fill="url(#trees)" />
      <path d="M150 330 C170 300 240 300 290 330 C320 350 300 395 250 400 C200 405 150 380 150 330Z" fill="url(#trees)" opacity=".7" />

      <!-- квадратна мрежа като в атлас -->
      <g stroke="#ffffff" stroke-opacity=".035">
        <line v-for="i in 9" :key="'gx' + i" :x1="i * 100" y1="0" :x2="i * 100" y2="640" />
        <line v-for="i in 6" :key="'gy' + i" x1="0" :y1="i * 100" x2="1000" :y2="i * 100" />
      </g>
      <g class="grid-l">
        <text v-for="(c, i) in 'ABCDEFGHIJ'" :key="'gc' + i" :x="i * 100 + 50" y="12" text-anchor="middle">{{ c }}</text>
        <text v-for="i in 6" :key="'gn' + i" x="6" :y="(i - 1) * 100 + 54">{{ i }}</text>
      </g>

      <!-- езеро -->
      <path d="M362 462 C372 446 410 444 425 456 C440 468 428 486 404 488 C380 490 352 478 362 462Z" fill="#2f5675" stroke="#4c7da0" stroke-width="1.5" />

      <!-- Ветра: по-широка надолу по течението -->
      <path d="M630 0 C590 70 550 135 515 205 C470 300 510 342 565 386 C620 430 690 488 738 478 C800 466 900 468 1000 470" fill="none" stroke="#4c7da0" stroke-width="4" stroke-linecap="round" />
      <path d="M738 478 C800 466 900 468 1000 470" fill="none" stroke="#4c7da0" stroke-width="7" stroke-linecap="round" />
      <path d="M565 386 C620 430 690 488 738 478" fill="none" stroke="#4c7da0" stroke-width="5.5" stroke-linecap="round" />
      <path d="M640 640 C660 600 690 560 704 528 C716 500 726 488 738 478" fill="none" stroke="#4c7da0" stroke-width="2.5" opacity=".9" />
      <path d="M404 488 C420 520 470 540 520 545 C560 548 600 560 640 640" fill="none" stroke="#4c7da0" stroke-width="1.5" opacity=".7" />

      <!-- град -->
      <path d="M95 175 C110 120 180 92 255 88 C335 84 420 95 478 128 C520 152 528 200 510 245 C492 292 430 318 350 326 C270 334 170 318 120 280 C90 255 84 215 95 175Z" fill="#22262b" />
      <path d="M95 175 C110 120 180 92 255 88 C335 84 420 95 478 128 C520 152 528 200 510 245 C492 292 430 318 350 326 C270 334 170 318 120 280 C90 255 84 215 95 175Z" fill="url(#urban)" opacity=".7" stroke="#3a3f46" stroke-width="1.5" />
      <g fill="none" stroke="#565c64" stroke-width="1" stroke-dasharray="3 4">
        <path d="M200 92 C210 160 200 240 220 322" /><path d="M380 92 C370 170 390 250 400 322" /><path d="M100 210 C200 200 330 215 515 205" />
      </g>
      <path d="M300 205 m-198 0 a198 112 0 1 0 396 0 a198 112 0 1 0 -396 0" fill="none" stroke="#0d0f11" stroke-width="7" />
      <path d="M300 205 m-198 0 a198 112 0 1 0 396 0 a198 112 0 1 0 -396 0" fill="none" stroke="#c8a24a" stroke-width="3.5" stroke-opacity=".85" />

      <!-- пътища: местни, главни, магистрала -->
      <g fill="none" stroke-linecap="round">
        <path d="M300 205 L280 20 M300 205 L60 150 M300 205 L180 330 L120 420 M505 335 L600 300 L700 290 L880 300 M60 300 L180 330 M560 250 L620 200" stroke="#5b6168" stroke-width="1.5" />
        <path d="M300 205 L470 330 L580 392 L690 440 L738 478" stroke="#0d0f11" stroke-width="6" />
        <path d="M300 205 L470 330 L580 392 L690 440 L738 478" stroke="#c8a24a" stroke-width="3" />
        <path d="M498 210 L1000 190" stroke="#0d0f11" stroke-width="9" />
        <path d="M498 210 L1000 190" stroke="#d9873a" stroke-width="5" />
        <path d="M498 210 L1000 190" stroke="#0d0f11" stroke-width="1" />
        <path d="M738 478 L840 520 L922 592" stroke="#c8a24a" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 6" />
      </g>
      <!-- железница -->
      <path d="M300 165 C400 190 470 250 498 300 C540 360 600 402 690 452 L738 470 L820 468 L1000 455" fill="none" stroke="#b9b2a0" stroke-width="3" />
      <path d="M300 165 C400 190 470 250 498 300 C540 360 600 402 690 452 L738 470 L820 468 L1000 455" fill="none" stroke="#15181b" stroke-width="1.6" stroke-dasharray="6 6" />
      <!-- разрушен мост -->
      <g :transform="`translate(${L.bridge.x} ${L.bridge.y})`">
        <path d="M-9 -9 L9 9 M9 -9 L-9 9" stroke="#d9473a" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- села -->
      <g class="vil">
        <circle cx="60" cy="300" r="4" /><circle cx="560" cy="250" r="4" /><circle cx="880" cy="300" r="4" /><circle :cx="L.town.x" :cy="L.town.y" r="6" />
      </g>

      <!-- фронт и база -->
      <path d="M180 30 Q300 60 420 40 T700 50" fill="none" stroke="#d9473a" stroke-width="2" stroke-dasharray="10 6" opacity=".6" />
      <path d="M180 30 Q300 60 420 40 T700 50" fill="none" stroke="#d9473a" stroke-width="8" opacity=".08" />
      <circle v-if="seen('flash')" :cx="L.base.x" :cy="L.base.y" r="70" fill="url(#blast)" class="blast" />
      <path :d="`M${L.base.x - 8} ${L.base.y + 6} h16 v-12 h-16Z`" fill="#6a6f76" stroke="#15181b" />

      <!-- надписи -->
      <g class="lbl">
        <text x="300" y="215" class="city">{{ t('map.sofia') }}</text>
        <text x="135" y="168">{{ t('map.lyulin') }}</text>
        <text x="372" y="262">{{ t('map.mladost') }}</text>
        <text x="225" y="390" class="mt">{{ t('map.vitosha') }}</text>
        <text x="845" y="395" class="mt">{{ t('map.plana') }}</text>
        <text x="575" y="300" class="river" transform="rotate(-55 575 300)">{{ t('map.iskar') }}</text>
        <text x="900" y="462" class="river">{{ t('map.iskar') }}</text>
        <text x="395" y="508" class="river">{{ t('map.lake') }}</text>
        <text x="690" y="425" class="town">{{ t('map.town') }}</text>
        <text x="900" y="628" class="dest">{{ t('map.village') }}</text>
        <text x="60" y="290" class="small">{{ t('map.v1') }}</text>
        <text x="560" y="240" class="small">{{ t('map.v2') }}</text>
        <text x="880" y="290" class="small">{{ t('map.v3') }}</text>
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
      <polyline v-if="path.length > 1" :points="pts(path)" fill="none" stroke="#0d0f11" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity=".7" />
      <polyline v-if="path.length > 1" :points="pts(path)" fill="none" stroke="#c8402a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
      <circle v-for="(k, i) in path" :key="k + i" :cx="L[k].x" :cy="L[k].y" r="4" fill="#c8402a" stroke="#0d0f11" stroke-width="1.5" />

      <!-- цел -->
      <path :d="star(L.village.x, L.village.y)" fill="#e0a43a" stroke="#0d0f11" stroke-width="1.5" />

      <!-- текуща позиция -->
      <g v-if="cur">
        <circle :cx="cur.x" :cy="cur.y" r="16" fill="#c8402a" opacity=".25" class="ping" />
        <circle :cx="cur.x" :cy="cur.y" r="8" fill="#fff" stroke="#c8402a" stroke-width="4" />
      </g>

      <!-- легенда и мащаб -->
      <g transform="translate(22 470)" class="legend">
        <rect x="-8" y="-14" width="168" height="152" rx="6" fill="#15181b" fill-opacity=".88" stroke="#2c3036" />
        <g transform="translate(0 0)"><path d="M0 0 H28" stroke="#0d0f11" stroke-width="8" /><path d="M0 0 H28" stroke="#d9873a" stroke-width="4" /><text x="38" y="4">{{ t('map.lgHighway') }}</text></g>
        <g transform="translate(0 22)"><path d="M0 0 H28" stroke="#c8a24a" stroke-width="3" /><text x="38" y="4">{{ t('map.lgRoad') }}</text></g>
        <g transform="translate(0 44)"><path d="M0 0 H28" stroke="#b9b2a0" stroke-width="3" /><path d="M0 0 H28" stroke="#15181b" stroke-width="1.6" stroke-dasharray="5 5" /><text x="38" y="4">{{ t('map.lgRail') }}</text></g>
        <g transform="translate(0 66)"><path d="M0 0 H28" stroke="#c8402a" stroke-width="4" stroke-linecap="round" /><text x="38" y="4">{{ t('map.lgRoute') }}</text></g>
        <g transform="translate(0 88)"><path d="M0 0 H28" stroke="#e0a43a" stroke-width="3" stroke-dasharray="6 5" /><text x="38" y="4">{{ t('map.lgPlan') }}</text></g>
        <g transform="translate(14 110)"><path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#d9473a" stroke-width="2.5" /><text x="24" y="4">{{ t('map.lgBridge') }}</text></g>
      </g>
      <g transform="translate(200 612)">
        <rect width="112" height="6" fill="#e9e4d6" /><rect width="56" height="6" fill="#15181b" stroke="#e9e4d6" />
        <text x="0" y="-8" class="lbl-s">0</text><text x="112" y="-8" class="lbl-s" text-anchor="end">10 {{ t('map.km') }}</text>
      </g>

      <!-- компас -->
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
.lbl .town { fill: #e9e4d6; font-size: 16px; }
.lbl .small { font-size: 12px; fill: #8f8a7c; }
.vil circle { fill: #e9e4d6; stroke: #0d0f11; stroke-width: 1.5; }
.grid-l text { font-family: 'Oswald', sans-serif; font-size: 10px; fill: #5b6168; }
.legend text { font-family: 'Oswald', sans-serif; font-size: 12px; fill: #b9b2a0; }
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

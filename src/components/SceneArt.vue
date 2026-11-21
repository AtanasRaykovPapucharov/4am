<template>
  <svg class="scene" viewBox="0 0 800 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient :id="gid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" :stop-color="cfg.sky[0]" />
        <stop offset="1" :stop-color="cfg.sky[1]" />
      </linearGradient>
      <radialGradient :id="gid + 'g'" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" :stop-color="cfg.glow || '#fff'" stop-opacity="0.9" />
        <stop offset="1" :stop-color="cfg.glow || '#fff'" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="800" height="220" :fill="`url(#${gid})`" />
    <!-- светлина: луна, слънце, взрив -->
    <circle v-if="cfg.glow" :cx="cfg.gx || 620" :cy="cfg.gy || 70" :r="cfg.gr || 90" :fill="`url(#${gid}g)`" class="glow" />
    <circle v-if="cfg.moon" cx="660" cy="52" r="16" fill="#e9e4d2" opacity=".85" />
    <g v-if="cfg.stars" fill="#fff" opacity=".6">
      <circle v-for="s in stars" :key="s[0] + '-' + s[1]" :cx="s[0]" :cy="s[1]" :r="s[2]" />
    </g>
    <!-- далечни хълмове -->
    <path d="M0 160 Q120 120 240 150 T480 140 T800 150 V220 H0Z" :fill="cfg.far" opacity=".9" />
    <!-- преден план -->
    <g :fill="cfg.near">
      <template v-if="cfg.layer === 'city'">
        <rect x="20" y="70" width="60" height="150" /><rect x="90" y="100" width="45" height="120" />
        <rect x="145" y="50" width="70" height="170" /><rect x="225" y="110" width="40" height="110" />
        <rect x="275" y="85" width="80" height="135" /><rect x="365" y="125" width="50" height="95" />
        <rect x="425" y="60" width="65" height="160" /><rect x="500" y="105" width="55" height="115" />
        <rect x="565" y="80" width="75" height="140" /><rect x="650" y="120" width="40" height="100" />
        <rect x="700" y="95" width="90" height="125" />
        <g :fill="cfg.win || '#e0a43a'" opacity=".55">
          <rect v-for="w in windows" :key="w[0] + '-' + w[1]" :x="w[0]" :y="w[1]" width="6" height="8" />
        </g>
      </template>
      <template v-else-if="cfg.layer === 'forest'">
        <path v-for="t in trees" :key="t[0]" :d="`M${t[0]} ${220} L${t[0] - t[1] / 3} 220 L${t[0]} ${220 - t[1]} L${t[0] + t[1] / 3} 220Z`" />
        <rect x="0" y="205" width="800" height="15" />
      </template>
      <template v-else-if="cfg.layer === 'village'">
        <path d="M0 190 Q200 175 400 188 T800 182 V220 H0Z" />
        <path d="M110 190 v-40 l35 -28 l35 28 v40z" /><path d="M260 192 v-32 l28 -22 l28 22 v32z" />
        <path d="M560 188 v-44 l40 -30 l40 30 v44z" /><rect x="610" y="120" width="8" height="18" />
        <path v-for="t in [30, 60, 700, 735, 770]" :key="t" :d="`M${t} 200 L${t - 14} 200 L${t} 140 L${t + 14} 200Z`" />
        <rect x="132" y="160" width="10" height="10" :fill="cfg.win || '#e0a43a'" opacity=".7" />
      </template>
      <template v-else-if="cfg.layer === 'road'">
        <path d="M0 175 Q400 160 800 175 V220 H0Z" />
        <path d="M330 220 L390 168 L410 168 L470 220Z" :fill="cfg.roadc || '#2a2c30'" />
        <path d="M398 175 L402 175 L404 186 L396 186Z M396 195 L404 195 L407 212 L393 212Z" fill="#cfc6a8" opacity=".5" />
        <path v-for="t in [60, 110, 150, 650, 690, 740]" :key="t" :d="`M${t} 180 L${t - 12} 180 L${t} 120 L${t + 12} 180Z`" />
      </template>
      <template v-else-if="cfg.layer === 'checkpoint'">
        <path d="M0 180 H800 V220 H0Z" />
        <rect x="250" y="150" width="60" height="30" /><rect x="320" y="155" width="60" height="25" />
        <rect x="420" y="150" width="60" height="30" /><rect x="490" y="155" width="60" height="25" />
        <rect x="560" y="120" width="120" height="45" rx="6" /><rect x="600" y="100" width="50" height="22" rx="4" /><rect x="640" y="106" width="60" height="6" />
        <circle cx="580" cy="168" r="12" /><circle cx="620" cy="168" r="12" /><circle cx="660" cy="168" r="12" />
        <rect x="200" y="140" width="400" height="5" fill="#c8402a" />
      </template>
      <template v-else-if="cfg.layer === 'camp'">
        <path v-for="t in trees" :key="t[0]" :d="`M${t[0]} 220 L${t[0] - t[1] / 3} 220 L${t[0]} ${220 - t[1]} L${t[0] + t[1] / 3} 220Z`" opacity=".9" />
        <path d="M330 200 L400 140 L470 200Z" fill="#b8bec6" opacity=".35" />
        <ellipse cx="520" cy="205" rx="22" ry="6" fill="#e0703a" class="glow" />
      </template>
      <template v-else-if="cfg.layer === 'river'">
        <path d="M0 150 Q200 140 400 150 T800 148 V220 H0Z" opacity=".9" />
        <path d="M0 178 Q200 168 400 182 T800 176 V205 Q600 198 400 206 T0 200Z" fill="#4c7da0" opacity=".75" />
        <path d="M60 188 h50 M260 194 h70 M480 190 h40 M640 186 h60" stroke="#cfe3f0" stroke-width="2" opacity=".4" />
        <path v-for="t in [40, 90, 140, 600, 650, 720, 770]" :key="t" :d="`M${t} 160 L${t - 14} 160 L${t} 95 L${t + 14} 160Z`" />
      </template>
      <template v-else-if="cfg.layer === 'room'">
        <rect x="0" y="0" width="800" height="220" opacity=".6" />
        <rect x="470" y="28" width="170" height="120" :fill="cfg.sky[1]" opacity=".9" />
        <rect x="470" y="28" width="170" height="120" fill="none" stroke="#0d0b09" stroke-width="8" />
        <path d="M555 28 V148 M470 88 H640" stroke="#0d0b09" stroke-width="6" />
        <path d="M474 32 L551 84 M551 32 L474 84 M559 32 L636 84 M636 32 L559 84 M474 92 L551 144 M551 92 L474 144 M559 92 L636 144 M636 92 L559 144" stroke="#cfc6a8" stroke-width="2.5" opacity=".35" />
        <rect x="150" y="150" width="300" height="10" /><rect x="170" y="160" width="10" height="60" /><rect x="420" y="160" width="10" height="60" />
        <path d="M290 150 L300 112 L330 112 L340 150Z" /><rect x="312" y="74" width="6" height="40" />
        <path d="M292 78 L338 78 L326 52 L304 52Z" :fill="cfg.glow || '#f2b45a'" opacity=".8" />
        <rect x="0" y="200" width="800" height="20" />
      </template>
    </g>
    <g v-if="cfg.snow" fill="#fff" opacity=".8">
      <circle v-for="s in stars" :key="'s' + s[0] + '-' + s[1]" :cx="s[0]" :cy="s[1] * 1.8" :r="s[2] + .6" />
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ scene: { type: String, default: 'night' } })
const gid = computed(() => 'sky-' + props.scene)

const S = {
  storm: { sky: ['#1c2026', '#3a3f46'], far: '#23262b', near: '#121417', layer: 'city', win: '#e8c27a' },
  table: { sky: ['#1a1612', '#2b3550'], far: '#20190f', near: '#110d08', layer: 'room', glow: '#f2b45a', gx: 315, gy: 80, gr: 170 },
  night: { sky: ['#0b0f1a', '#1b2233'], far: '#121725', near: '#07090f', layer: 'forest', moon: true, stars: true },
  fire: { sky: ['#1a0d0a', '#6b2414'], far: '#2a120c', near: '#0d0605', layer: 'city', glow: '#ff7a3a', gx: 300, gy: 140, gr: 160, win: '#ff9a5a' },
  tv: { sky: ['#0d1420', '#5a2a1a'], far: '#121c2a', near: '#070b12', layer: 'room', glow: '#7fb4ff', gx: 315, gy: 80, gr: 170 },
  traffic: { sky: ['#150f14', '#4a2622'], far: '#24161a', near: '#0c0809', layer: 'road', glow: '#d9473a', gx: 400, gy: 170, gr: 220 },
  car: { sky: ['#0f1114', '#24282e'], far: '#16191d', near: '#0a0b0d', layer: 'road', glow: '#e0a43a', gx: 400, gy: 180, gr: 120 },
  city: { sky: ['#14171c', '#353a42'], far: '#1e2126', near: '#0e1013', layer: 'city' },
  road: { sky: ['#2b3a4a', '#d9a273'], far: '#3b3a3a', near: '#1b1a1a', layer: 'road', glow: '#ffd49a', gx: 620, gy: 150, gr: 110 },
  checkpoint: { sky: ['#2a3036', '#7b7a70'], far: '#3a3d3a', near: '#1a1c1b', layer: 'checkpoint' },
  forest: { sky: ['#1f2a24', '#5d6e5a'], far: '#2a352d', near: '#111813', layer: 'forest' },
  siren: { sky: ['#1a0b0b', '#5a1a16'], far: '#2a1210', near: '#0e0606', layer: 'city', glow: '#ff5a3a', gx: 520, gy: 60, gr: 120, win: '#ff6a4a' },
  medic: { sky: ['#1c0f12', '#4b1f25'], far: '#2a1519', near: '#0f0709', layer: 'road', glow: '#d9473a', gx: 400, gy: 110, gr: 120 },
  camp: { sky: ['#090d14', '#1a2230'], far: '#111723', near: '#05080c', layer: 'camp', stars: true, moon: true },
  flash: { sky: ['#fffbe8', '#f2c97a'], far: '#c9a464', near: '#3b2c18', layer: 'forest', glow: '#ffffff', gx: 220, gy: 120, gr: 260 },
  village: { sky: ['#3a4a5a', '#d7b98a'], far: '#4a4d45', near: '#1d1f1b', layer: 'village', glow: '#ffe2a8', gx: 680, gy: 160, gr: 120 },
  dawn: { sky: ['#2c3e57', '#f0b07a'], far: '#4a4a52', near: '#1c1c22', layer: 'village', glow: '#ffd59a', gx: 400, gy: 190, gr: 220 },
  river: { sky: ['#1d2a33', '#6b8a96'], far: '#2a3a40', near: '#101a1c', layer: 'river' },
  snow: { sky: ['#4a5866', '#c9d2da'], far: '#8d98a2', near: '#2a2f35', layer: 'village', win: '#ffd27a', snow: true },
  dark: { sky: ['#050505', '#151515'], far: '#0c0c0c', near: '#030303', layer: 'forest' }
}
const cfg = computed(() => S[props.scene] || S.night)

// детерминирани „случайни“ елементи
let seed = 7
const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 }
const stars = Array.from({ length: 40 }, () => [Math.round(rnd() * 800), Math.round(rnd() * 110), +(rnd() * 1.4 + 0.3).toFixed(1)])
const trees = Array.from({ length: 34 }, (_, i) => [i * 24 + Math.round(rnd() * 14), 50 + Math.round(rnd() * 90)])
const windows = []
;[[20, 70, 60], [145, 50, 70], [275, 85, 80], [425, 60, 65], [565, 80, 75], [700, 95, 90]].forEach(([x, y, w]) => {
  for (let r = y + 12; r < 210; r += 18) for (let c = x + 8; c < x + w - 8; c += 14) if (rnd() > 0.72) windows.push([c, r])
})
</script>

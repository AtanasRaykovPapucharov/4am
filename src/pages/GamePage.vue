<template>
  <q-page class="page-wrap">
    <transition name="page-turn" mode="out-in">
      <article :key="state.node + state.history.length" class="story">
        <SceneArt :scene="n.scene" class="story-art" />

        <div class="story-body">
          <div class="story-progress" :title="t('progress.short', { p: state.progress || 0 })">
            <div class="story-progress-bar" :style="{ width: (state.progress || 0) + '%' }" />
            <div class="story-progress-mark" :style="{ left: QUIZ_UNLOCK + '%' }" />
          </div>
          <div class="row items-center no-wrap q-gutter-x-sm">
            <div class="kicker col">{{ chapterName(n.ch) }}</div>
            <q-chip v-if="clockText" dense square class="clock-chip" icon="schedule">{{ clockText }}</q-chip>
            <q-chip dense square class="clock-chip" :icon="seasonIcon">{{ flagName(state.season) }}</q-chip>
            <q-chip v-if="state.hard" dense square class="clock-chip hard-chip" icon="local_fire_department">{{ t('extra.hard') }}</q-chip>
          </div>
          <div class="row items-start no-wrap">
            <h1 class="story-title col">{{ txt.t }}</h1>
            <div class="row no-wrap q-mt-sm">
              <q-btn v-if="canSpeak()" flat round dense :icon="speaking ? 'stop_circle' : 'record_voice_over'" color="grey-5" @click="toggleSpeak">
                <q-tooltip>{{ speaking ? t('settings.stop') : t('settings.read') }}</q-tooltip>
              </q-btn>
              <q-btn v-if="n.loc && n.type !== 'map'" flat round dense color="accent" icon="map" @click="mapOpen = true">
                <q-tooltip>{{ t('game.mapBtn') }}</q-tooltip>
              </q-btn>
            </div>
          </div>

          <FamilyPanel v-if="!['p', 'end', 'mila', 'baba'].includes(n.ch)" class="q-mb-md" />

          <p v-for="(p, i) in paragraphs" :key="i" :class="{ dropcap: i === 0 }">{{ p }}</p>

          <RouteMap v-if="n.type === 'map'" planned class="q-my-lg" />

          <!-- Подготовка -->
          <div v-if="n.type === 'prep'" class="q-mt-lg">
            <div class="text-subtitle1 q-mb-md">{{ t('game.picked', { n: picked.length, max: prepLimit }) }}</div>
            <div class="prep-grid">
              <q-card v-for="p in PREP" :key="p.id" flat bordered class="prep-card cursor-pointer"
                :class="{ on: picked.includes(p.id), off: !picked.includes(p.id) && picked.length >= prepLimit }"
                tabindex="0" role="checkbox" :aria-checked="picked.includes(p.id)" @click="toggle(p.id)" @keyup.enter.space="toggle(p.id)">
                <q-card-section class="row no-wrap items-start">
                  <q-icon :name="p.icon" size="28px" class="q-mr-md prep-icon" />
                  <div>
                    <div class="text-weight-bold">{{ story.prep[p.id][0] }}</div>
                    <div class="text-caption text-grey-5 q-mt-xs">{{ story.prep[p.id][1] }}</div>
                  </div>
                  <q-space />
                  <q-icon :name="picked.includes(p.id) ? 'check_circle' : 'radio_button_unchecked'" :color="picked.includes(p.id) ? 'positive' : 'grey-7'" size="22px" />
                </q-card-section>
              </q-card>
            </div>
          </div>

          <!-- Раницата -->
          <PackPanel v-if="n.type === 'pack'" @done="confirmPack" />

          <!-- Съвет -->
          <q-card v-if="n.tip" flat class="tip-card q-mt-lg">
            <q-card-section class="row no-wrap">
              <q-icon name="menu_book" size="26px" class="q-mr-md text-accent" />
              <div>
                <div class="tip-kicker">{{ t('game.tipKicker') }}</div>
                <div class="text-weight-bold q-mt-xs">{{ story.tips[n.tip][0] }}</div>
                <div class="q-mt-xs tip-text">{{ story.tips[n.tip][1] }}</div>
              </div>
            </q-card-section>
          </q-card>

          <!-- Край -->
          <q-card v-if="ending" flat class="ending-card q-mt-lg" :class="endingType(ending)">
            <q-card-section class="text-center">
              <q-icon :name="endingType(ending) === 'good' ? 'wb_twilight' : endingType(ending) === 'bad' ? 'heart_broken' : 'healing'" size="44px" />
              <div class="kicker q-mt-sm">{{ t('game.' + endingType(ending)) }}</div>
              <div class="ending-title">{{ story.endings[ending][0] }}</div>
              <div class="q-mt-sm text-grey-4">{{ story.endings[ending][1] }}</div>
              <div class="row justify-center q-gutter-sm q-mt-md">
                <q-chip outline color="accent" icon="menu_book">{{ t('game.tips', { n: state.tips.length, total: TIP_TOTAL }) }}</q-chip>
                <q-chip outline color="info" icon="flag">{{ t('game.endings', { n: state.endings.length, total: ENDING_KEYS.length }) }}</q-chip>
                <q-chip outline color="grey-5" icon="casino">{{ t('game.rolls', { n: state.rolls }) }}</q-chip>
              </div>
              <RecapCard />
              <RouteMap class="q-mt-lg" />
              <div class="q-mt-md text-body2 text-grey-4">{{ t('game.nowYou') }}</div>
            </q-card-section>
            <q-card-actions align="center" class="q-pb-lg q-gutter-sm">
              <q-btn unelevated color="primary" icon="edit_note" :label="t('game.toPlan')" to="/plan" />
              <q-btn v-if="quizUnlocked" outline color="accent" icon="quiz" :label="t('nav.quiz')" to="/test" />
              <q-btn outline color="accent" icon="menu_book" :label="t('game.toHandbook')" to="/narachnik" />
              <q-btn outline color="positive" icon="share" :label="t('extra.share')" @click="share" />
              <q-btn flat color="grey-4" icon="replay" :label="t('game.restart')" @click="restart" />
            </q-card-actions>
          </q-card>

          <!-- Избори -->
          <div v-if="!ending && n.type !== 'pack'" class="choices q-mt-xl">
            <q-btn v-if="n.type === 'prep'" unelevated color="primary" class="choice-btn full-width" :disable="picked.length !== prepLimit" icon-right="arrow_forward"
              :label="picked.length === prepLimit ? t('game.prepDone') : t('game.prepMore', { n: prepLimit - picked.length })" @click="confirmPrep" />
            <template v-else v-for="(c, i) in n.choices" :key="i">
              <q-btn v-if="!choiceState(c).hidden" no-caps outline align="left" class="choice-btn full-width"
                :class="{ locked: choiceState(c).locked }" :disable="choiceState(c).locked" @click="pick(c, i)">
                <div class="row no-wrap items-center full-width">
                  <span class="choice-num">{{ i + 1 }}</span>
                  <span class="col text-left">{{ choiceLabel(state.node, i) }}</span>
                  <q-badge v-if="c.roll" color="accent" text-color="dark" class="q-ml-sm"><q-icon name="casino" size="14px" class="q-mr-xs" />{{ c.roll.target }}+</q-badge>
                  <q-badge v-if="c.game" color="info" class="q-ml-sm"><q-icon name="touch_app" size="14px" /></q-badge>
                  <q-badge v-if="choiceState(c).locked" color="grey-8" class="q-ml-sm"><q-icon name="lock" size="12px" class="q-mr-xs" />{{ t('game.need', { x: choiceState(c).need }) }}</q-badge>
                </div>
              </q-btn>
            </template>
          </div>

          <div class="row q-mt-xl items-center text-grey-6 text-caption">
            <q-icon name="inventory" class="q-mr-xs" />
            <span v-if="carried.length">{{ t('game.prepared', { list: carried.map(flagName).join(' · ') }) }}</span>
            <span v-else>{{ t('game.nothing') }}</span>
          </div>
        </div>
      </article>
    </transition>

    <div class="deltas" aria-live="polite">
      <transition-group name="delta">
        <div v-for="d in deltas" :key="d.id" class="delta" :class="d.v > 0 ? 'up' : 'down'">
          <q-icon :name="STATS[d.k].icon" size="16px" /> {{ d.v > 0 ? '+' : '' }}{{ d.v }} {{ t('stats.' + d.k) }}
        </div>
      </transition-group>
    </div>

    <DiceDialog :choice="pending" :node-id="state.node" :index="pendingIdx" @done="onRoll" @close="pending = null" />
    <TourniquetGame :open="game === 'tq'" @done="onGame" />
    <CampGame :open="game === 'camp'" @done="onGame" />

    <q-dialog v-model="mapOpen">
      <q-card class="map-card">
        <q-card-section class="row items-center q-pb-none">
          <div class="kicker">{{ t('map.kicker') }}</div><q-space /><q-btn flat round dense icon="close" v-close-popup />
        </q-card-section>
        <q-card-section><RouteMap /></q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import SceneArt from '../components/SceneArt.vue'
import DiceDialog from '../components/DiceDialog.vue'
import RouteMap from '../components/RouteMap.vue'
import PackPanel from '../components/PackPanel.vue'
import FamilyPanel from '../components/FamilyPanel.vue'
import RecapCard from '../components/RecapCard.vue'
import TourniquetGame from '../components/TourniquetGame.vue'
import CampGame from '../components/CampGame.vue'
import { PREP, PREP_LIMIT, TIP_TOTAL, TIPS, ITEMS, STATS } from '../data/story'
import { story as storyRef } from '../i18n'
import {
  state, node, nodeText, visibleText, choiceState, choiceLabel, goto, choose, resolve, setPrep, setPack, restart,
  endingKey, endingType, flagName, chapterName, has, clock, ENDING_KEYS, quizUnlocked, QUIZ_UNLOCK, prepLimit, recap
} from '../data/game'
import { useQuasar } from 'quasar'
import { setScene, speak, stopSpeak, canSpeak, sfx } from '../data/audio'

const { t, locale } = useI18n()
const n = node
const story = computed(() => storyRef.value)
const txt = computed(() => nodeText(state.node))
const paragraphs = computed(() => visibleText(state.node))
const ending = computed(() => endingKey())
const carried = computed(() => [...PREP.filter(p => has(p.id)).map(p => p.id), ...ITEMS.filter(i => has(i.id)).map(i => i.id)])
const mapOpen = ref(false)
const seasonIcon = computed(() => ({ s_spring: 'local_florist', s_summer: 'wb_sunny', s_autumn: 'eco', s_winter: 'ac_unit' }[state.season] || 'wb_sunny'))
const clockText = computed(() => {
  const c = clock.value
  if (!c) return ''
  const d = c.day < 0 ? t('clock.before', { d: -c.day }) : t('clock.day', { d: c.day })
  return t('clock.at', { d, t: c.hm })
})

if (n.value.tip && !state.tips.includes(n.value.tip)) state.tips.push(n.value.tip)

// подготовка
const picked = ref(PREP.filter(p => state.flags.includes(p.id)).map(p => p.id))
watch(() => state.node, () => { picked.value = PREP.filter(p => state.flags.includes(p.id)).map(p => p.id) })
function toggle (id) {
  const i = picked.value.indexOf(id)
  if (i >= 0) picked.value.splice(i, 1)
  else if (picked.value.length < prepLimit.value) picked.value.push(id)
}
function confirmPrep () { setPrep(picked.value); goto(picked.value.includes('bag') ? 'pack' : n.value.next) }
function confirmPack (ids) { setPack(ids); goto(n.value.next) }

// избори
const pending = ref(null)
const pendingIdx = ref(0)
const game = ref(null)
let gameChoice = null, gameIdx = 0
function pick (c, i) {
  if (choiceState(c).locked) return
  stopSpeak(); speaking.value = false
  sfx.click()
  if (c.roll) { pending.value = c; pendingIdx.value = i; return }
  if (c.game) { gameChoice = c; gameIdx = i; game.value = c.game; return }
  choose(c, i)
}
function onRoll (ok) { const c = pending.value; pending.value = null; resolve(c, pendingIdx.value, ok) }
function onGame (ok) { const c = gameChoice; game.value = null; resolve(c, gameIdx, ok) }

// плаващи промени на показателите след всеки избор
const deltas = ref([])
let prev = { ...state.stats }, did = 0, timer = null
const pendingD = {}
watch(() => ({ ...state.stats }), cur => {
  if (n.value.ch !== 'p') Object.keys(cur).forEach(k => { pendingD[k] = (pendingD[k] || 0) + cur[k] - prev[k] })
  prev = { ...cur }
  // събираме промените за кратко, за да се вижда само крайният резултат
  clearTimeout(timer)
  timer = setTimeout(() => {
    Object.entries(pendingD).forEach(([k, v]) => {
      if (v) {
        const id = ++did
        deltas.value.push({ id, k, v })
        if (v > 0) sfx.up(); else sfx.down()
        setTimeout(() => { deltas.value = deltas.value.filter(x => x.id !== id) }, 2200)
      }
      delete pendingD[k]
    })
  }, 350)
}, { deep: true })

// споделяне на резултата
const $q = useQuasar()
async function share () {
  const r = recap()
  const text = t('extra.shareText', {
    e: story.value.endings[ending.value][0], tips: state.tips.length, total: TIP_TOTAL,
    m: r.mistakes.length, s: flagName(state.season), h: state.hard ? ' · ' + t('extra.hard') : ''
  })
  try { await navigator.clipboard.writeText(text); $q.notify({ message: t('extra.copied'), color: 'positive', icon: 'check' }) } catch (e) { $q.notify({ message: text, color: 'grey-9', timeout: 8000 }) }
}

// прелистване при нова сцена и звън при нов съвет
watch(() => state.history.length, () => sfx.page())
watch(() => state.tips.length, (a, b) => { if (a > b) setTimeout(() => sfx.chime(), 250) })

// звук според сцената
watch(() => n.value.scene, s => setScene(s), { immediate: true })

// четене на глас
const speaking = ref(false)
function toggleSpeak () {
  if (speaking.value) { stopSpeak(); speaking.value = false; return }
  speaking.value = speak([txt.value.t, ...paragraphs.value].join('. '), locale.value)
}

// клавиши: 1-9 избор, Ч/R четене
function onKey (e) {
  if (pending.value || game.value || mapOpen.value) return
  const tag = (e.target && e.target.tagName) || ''
  if (tag === 'INPUT' || tag === 'TEXTAREA') return
  const k = parseInt(e.key, 10)
  if (k >= 1 && k <= 9 && n.value.choices && n.value.choices[k - 1] && !ending.value) {
    const c = n.value.choices[k - 1]
    if (!choiceState(c).hidden) pick(c, k - 1)
  } else if (['r', 'R', 'ч', 'Ч'].includes(e.key)) toggleSpeak()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); stopSpeak() })
</script>

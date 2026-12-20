<template>
  <q-layout view="hHh lpR fFf" class="app-bg">
    <q-header class="app-header no-print">
      <q-toolbar ref="tbRef" :class="{ 'stats-inline': statsInline }">
        <q-btn flat round dense icon="menu" :aria-label="t('nav.menu')" @click="drawer = !drawer" />
        <q-toolbar-title class="brand" @click="$router.push('/')">
          <span ref="leftRef" class="brand-inner"><img :src="logo" alt="04:03" class="brand-logo" /> <span class="gt-sm">{{ t('brand') }}</span></span>
        </q-toolbar-title>
        <q-space v-if="statsInline" />
        <div class="hdr-play">
          <q-btn v-if="!isGame" ref="playRef" unelevated no-caps dense color="primary" icon="play_arrow" :label="$q.screen.gt.xs ? t('nav.play') : undefined" :rounded="$q.screen.gt.xs" :round="!$q.screen.gt.xs" to="/igra"
            class="play-btn" :class="{ active: $route.path === '/igra' }" :aria-label="t('nav.play')" />
          <StatBar v-if="isGame && statsInline" />
        </div>
        <q-space v-if="statsInline" />
        <div ref="rightRef" class="row no-wrap items-center hdr-right">
          <div class="row no-wrap items-center q-mr-xs vol gt-xs">
            <q-btn round flat dense :icon="volIcon" :aria-label="settings.muted ? t('extra.unmute') : t('extra.mute')" :aria-pressed="settings.muted" @click="toggleMute">
              <q-tooltip>{{ settings.muted ? t('extra.unmute') : t('extra.mute') }}</q-tooltip>
            </q-btn>
            <q-slider v-model="settings.volume" :min="0" :max="1" :step="0.05" dense color="grey-5" track-color="grey-9" thumb-size="12px"
              class="vol-slider gt-sm" :aria-label="t('settings.volume')" @update:model-value="v => { if (v > 0 && settings.muted) settings.muted = false }" @change="sfx.click()" />
          </div>
          <q-btn round flat dense to="/profil" class="q-mr-sm" :aria-label="t('nav.profile')">
            <div class="avatar-sm" :style="{ background: av.color }"><q-icon :name="av.icon" size="18px" color="white" /></div>
            <q-tooltip>{{ profile.name || t('nav.profile') }}</q-tooltip>
          </q-btn>
          <q-btn-toggle :model-value="locale" @update:model-value="setLocale" dense unelevated no-caps
            toggle-color="primary" color="grey-10" text-color="grey-4" class="lang-toggle" :aria-label="t('nav.lang')"
            :options="LOCALES.map(l => ({ label: l.label, value: l.code }))" />
          <!-- настройките са най-вдясно -->
          <q-btn round flat dense icon="tune" class="q-ml-sm" :aria-label="t('settings.title')" @click="settingsOpen = true">
            <q-tooltip>{{ t('settings.title') }}</q-tooltip>
          </q-btn>
        </div>
      </q-toolbar>
      <StatBar v-if="isGame && !statsInline" class="hdr-stats q-px-md q-pb-sm" />
      <!-- скрита мярка за широчината на показателите -->
      <div class="stat-probe" aria-hidden="true"><StatBar ref="probeRef" /></div>
    </q-header>

    <q-drawer v-model="drawer" overlay bordered :width="290" class="drawer no-print">
      <div class="q-pa-lg drawer-title relative-position">
        <q-btn flat round dense icon="close" class="drawer-close" :aria-label="t('extra.close')" @click="drawer = false">
          <q-tooltip>{{ t('extra.close') }}</q-tooltip>
        </q-btn>
        <img :src="logo" alt="04:03" class="drawer-logo" /><div>{{ t('brand') }}</div>
      </div>
      <q-list>
        <q-item v-for="l in links" :key="l.to" clickable v-ripple :to="l.to" exact @click="drawer = false">
          <q-item-section avatar><q-icon :name="l.icon" /></q-item-section>
          <q-item-section>
            <q-item-label>{{ t('nav.' + l.k) }}</q-item-label>
            <q-item-label caption>{{ t('nav.' + l.k + 'C') }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-separator class="q-my-sm" />
        <q-item :clickable="quizUnlocked" v-ripple="quizUnlocked" :to="quizUnlocked ? '/test' : undefined" exact
          :class="{ 'quiz-locked': !quizUnlocked }" :aria-disabled="!quizUnlocked" @click="quizUnlocked && (drawer = false)">
          <q-item-section avatar><q-icon :name="quizUnlocked ? 'quiz' : 'lock'" /></q-item-section>
          <q-item-section>
            <q-item-label>{{ t('nav.quiz') }}</q-item-label>
            <q-item-label caption>{{ quizUnlocked ? t('nav.quizC') : t('nav.quizLocked', { n: QUIZ_UNLOCK, p: bestProgress }) }}</q-item-label>
            <q-linear-progress v-if="!quizUnlocked" :value="bestProgress / QUIZ_UNLOCK" color="accent" track-color="grey-9" rounded size="4px" class="q-mt-xs" />
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <SettingsDialog v-model="settingsOpen" />

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import StatBar from './components/StatBar.vue'
import SettingsDialog from './components/SettingsDialog.vue'
import { settings } from './data/settings'
import { sfx } from './data/audio'
import { LOCALES, setLocale } from './i18n'
import { profile, AVATARS } from './data/profile'
import { quizUnlocked, bestProgress, QUIZ_UNLOCK, state } from './data/game'
import { ACHIEVEMENTS, context } from './data/achievements'
import { useQuasar } from 'quasar'
const { t, locale } = useI18n()
const drawer = ref(false)
const settingsOpen = ref(false)
// показателите на един ред с „Играй“, ако се събират; иначе на втори ред
const route = useRoute()
const isGame = computed(() => route.path === '/igra')
const tbRef = ref(null), leftRef = ref(null), rightRef = ref(null), playRef = ref(null), probeRef = ref(null)
const statsInline = ref(false)
const el = r => (r && r.value && (r.value.$el || r.value)) || null
function measure () {
  const tb = el(tbRef), left = el(leftRef), right = el(rightRef), probe = el(probeRef)
  if (!isGame.value || !tb || !left || !right || !probe) { statsInline.value = false; return }
  // в играта бутонът „Играй“ е скрит, така че показателите заемат само своето място
  const free = tb.clientWidth - 24 - 40 - left.offsetWidth - right.offsetWidth - 64
  statsInline.value = free >= probe.scrollWidth
}
let ro = null
onMounted(() => {
  nextTick(measure)
  try { ro = new ResizeObserver(() => measure()); ro.observe(el(tbRef)) } catch (e) { window.addEventListener('resize', measure) }
})
onBeforeUnmount(() => { try { ro && ro.disconnect() } catch (e) {} window.removeEventListener('resize', measure) })
watch(() => route.path, () => nextTick(measure))
watch(() => locale.value, () => nextTick(measure))
const volIcon = computed(() => settings.muted || settings.volume === 0 ? 'volume_off' : settings.volume < 0.4 ? 'volume_down' : 'volume_up')
function toggleMute () {
  settings.muted = !settings.muted
  if (!settings.muted) { if (settings.volume === 0) settings.volume = 0.5; sfx.click() }
}
// известие при ново постижение
const $q = useQuasar()
const unlockedNow = computed(() => ACHIEVEMENTS.filter(a => a.test(context(profile, state))).map(a => a.id))
if (!profile.achSeen) profile.achSeen = [...unlockedNow.value]
watch(unlockedNow, ids => {
  ids.filter(id => !profile.achSeen.includes(id)).forEach(id => {
    profile.achSeen.push(id)
    sfx.achievement()
    $q.notify({ message: t('extra.achNew', { a: t('ach.' + id + '.t') }), caption: t('ach.' + id + '.x'), icon: 'emoji_events', color: 'amber-9', textColor: 'dark', position: 'top', timeout: 4000 })
  })
})
const av = computed(() => AVATARS[profile.avatar] || AVATARS[0])
const logo = import.meta.env.BASE_URL + 'logo.svg'
const links = [
  { to: '/', icon: 'auto_stories', k: 'home' },
  { to: '/igra', icon: 'casino', k: 'play' },
  { to: '/karta', icon: 'map', k: 'map' },
  { to: '/narachnik', icon: 'menu_book', k: 'handbook' },
  { to: '/plan', icon: 'edit_note', k: 'plan' },
  { to: '/proverka', icon: 'checklist', k: 'check' },
  { to: '/profil', icon: 'person', k: 'profile' },
  { to: '/za-igrata', icon: 'info', k: 'about' }
]
</script>

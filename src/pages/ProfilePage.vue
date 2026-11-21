<template>
  <q-page class="page-wrap">
    <div class="wide">
      <div class="kicker">{{ t('profile.kicker') }}</div>

      <!-- карта на играча -->
      <div class="profile-head q-mt-sm">
        <div class="avatar-big" :style="{ background: av.color }">
          <q-icon :name="av.icon" size="54px" color="white" />
        </div>
        <div class="col">
          <q-input v-model="profile.name" dense outlined :label="t('profile.name')" :placeholder="t('profile.namePh')" maxlength="30" class="name-input" />
          <div class="text-caption text-grey-5 q-mt-xs">{{ t('profile.since', { d: fmt(profile.created) }) }} · {{ title }}</div>
          <div class="row q-gutter-xs q-mt-sm">
            <button v-for="(a, i) in AVATARS" :key="i" class="av-pick" :class="{ on: profile.avatar === i }"
              :style="{ background: a.color }" :aria-label="a.icon" @click="profile.avatar = i">
              <q-icon :name="a.icon" size="18px" color="white" />
            </button>
          </div>
        </div>
      </div>

      <!-- числа -->
      <div class="tiles q-mt-lg">
        <div class="tile"><div class="tile-n">{{ bestProgress }}<small>%</small></div><div class="tile-l">{{ t('progress.label') }}</div></div>
        <div class="tile"><div class="tile-n">{{ profile.runs.length }}</div><div class="tile-l">{{ t('profile.games') }}</div></div>
        <div class="tile"><div class="tile-n">{{ ctx.endings.size }}<small>/{{ ENDING_KEYS.length }}</small></div><div class="tile-l">{{ t('profile.endings') }}</div></div>
        <div class="tile"><div class="tile-n">{{ ctx.tips }}<small>/{{ TIP_TOTAL }}</small></div><div class="tile-l">{{ t('profile.tips') }}</div></div>
        <div class="tile"><div class="tile-n">{{ unlocked.length }}<small>/{{ ACHIEVEMENTS.length }}</small></div><div class="tile-l">{{ t('profile.ach') }}</div></div>
        <div class="tile"><div class="tile-n">{{ luck }}<small>%</small></div><div class="tile-l">{{ t('profile.luck', { n: ctx.rolls }) }}</div></div>
        <div class="tile"><div class="tile-n">{{ goodPct }}<small>%</small></div><div class="tile-l">{{ t('profile.goodRate') }}</div></div>
      </div>

      <!-- краища -->
      <div class="kicker q-mt-xl">{{ t('profile.endingsTitle') }}</div>
      <div class="ends q-mt-sm">
        <div v-for="k in ENDING_KEYS" :key="k" class="end-card" :class="[endingType(k), { locked: !ctx.endings.has(k) }]">
          <q-icon :name="ctx.endings.has(k) ? endIcon(k) : 'lock'" size="22px" />
          <div class="end-t">{{ ctx.endings.has(k) ? story.endings[k][0] : '? ? ?' }}</div>
          <div class="end-x">{{ ctx.endings.has(k) ? story.endings[k][1] : t('profile.endLocked') }}</div>
        </div>
      </div>

      <!-- постижения -->
      <div class="kicker q-mt-xl">{{ t('profile.achTitle') }}</div>
      <div class="achs q-mt-sm">
        <div v-for="a in ACHIEVEMENTS" :key="a.id" class="ach" :class="{ on: unlocked.includes(a.id) }">
          <div class="ach-ic"><q-icon :name="unlocked.includes(a.id) ? a.icon : 'lock'" size="22px" /></div>
          <div>
            <div class="ach-t">{{ t('ach.' + a.id + '.t') }}</div>
            <div class="ach-x">{{ t('ach.' + a.id + '.x') }}</div>
          </div>
        </div>
      </div>

      <!-- история -->
      <div class="kicker q-mt-xl">{{ t('profile.history') }}</div>
      <div v-if="!profile.runs.length" class="text-grey-6 q-mt-sm">{{ t('profile.noRuns') }}</div>
      <q-list v-else separator class="runs q-mt-sm">
        <q-item v-for="(r, i) in profile.runs.slice(0, 12)" :key="r.at + '-' + i">
          <q-item-section avatar><q-icon :name="endIcon(r.ending)" :class="'ic-' + r.type" /></q-item-section>
          <q-item-section>
            <q-item-label>{{ story.endings[r.ending] ? story.endings[r.ending][0] : r.ending }}</q-item-label>
            <q-item-label caption>
              {{ fmt(r.at) }}<span v-if="r.season"> · {{ story.seasons[r.season] }}</span> · {{ t('profile.runMeta', { s: r.scenes, m: r.minutes || 1, r: r.rolls || 0 }) }}
            </q-item-label>
            <div class="row q-gutter-xs q-mt-xs">
              <q-icon v-for="p in r.prep" :key="p" :name="prepIcon(p)" size="16px" class="text-grey-5"><q-tooltip>{{ story.prep[p][0] }}</q-tooltip></q-icon>
            </div>
          </q-item-section>
          <q-item-section side class="run-stats">
            <span class="text-negative">♥ {{ r.stats.hp }}</span>
            <span class="text-accent">▣ {{ r.stats.sup }}</span>
            <span class="text-info">◎ {{ r.stats.calm }}</span>
          </q-item-section>
        </q-item>
      </q-list>

      <!-- прогрес -->
      <div class="kicker q-mt-xl">{{ t('profile.data') }}</div>
      <p class="text-grey-5 q-mt-sm">{{ t('profile.dataHint') }}</p>
      <div class="row q-gutter-sm">
        <q-btn outline color="accent" icon="content_copy" :label="t('profile.export')" @click="doExport" />
        <q-btn outline color="accent" icon="input" :label="t('profile.import')" @click="importOpen = true" />
        <q-btn flat color="grey-5" icon="restart_alt" :label="t('profile.reset')" @click="doReset" />
      </div>
    </div>

    <q-dialog v-model="importOpen">
      <q-card class="dice-card">
        <q-card-section><div class="text-h6">{{ t('profile.import') }}</div><div class="text-grey-5 q-mt-xs">{{ t('profile.importHint') }}</div></q-card-section>
        <q-card-section><q-input v-model="importText" type="textarea" outlined autogrow /></q-card-section>
        <q-card-actions align="right">
          <q-btn flat :label="t('plan.cancel')" v-close-popup />
          <q-btn unelevated color="primary" :label="t('profile.import')" @click="doImport" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { PREP, TIP_TOTAL } from '../data/story'
import { state, endingType, ENDING_KEYS, bestProgress } from '../data/game'
import { profile, AVATARS, exportAll, importAll, resetProfile } from '../data/profile'
import { ACHIEVEMENTS, context } from '../data/achievements'
import { story as storyRef } from '../i18n'

const $q = useQuasar()
const { t, locale } = useI18n()
const story = computed(() => storyRef.value)
const av = computed(() => AVATARS[profile.avatar] || AVATARS[0])
const ctx = computed(() => context(profile, state))
const unlocked = computed(() => ACHIEVEMENTS.filter(a => a.test(ctx.value)).map(a => a.id))
const luck = computed(() => {
  const all = profile.runs.reduce((s, r) => s + (r.rolls || 0), 0)
  const ok = profile.runs.reduce((s, r) => s + (r.rollsOk || 0), 0)
  return all ? Math.round(ok / all * 100) : 0
})
const goodPct = computed(() => profile.runs.length ? Math.round(profile.runs.filter(r => r.type === 'good').length / profile.runs.length * 100) : 0)
// звание според броя постижения
const title = computed(() => {
  const n = unlocked.value.length
  return t('profile.rank' + (n >= 12 ? 4 : n >= 8 ? 3 : n >= 4 ? 2 : n >= 1 ? 1 : 0))
})
const fmt = ts => new Date(ts).toLocaleDateString(locale.value === 'en' ? 'en-GB' : 'bg-BG', { day: 'numeric', month: 'short', year: 'numeric' })
const endIcon = k => ({ vacation: 'beach_access', together: 'family_restroom', letter: 'mail', scars: 'healing', barely: 'healing', silence: 'hourglass_empty', bad: 'heart_broken', dead: 'heart_broken' }[k] || 'flag')
const prepIcon = id => (PREP.find(p => p.id === id) || {}).icon || 'check'

async function doExport () {
  try { await navigator.clipboard.writeText(exportAll()); $q.notify({ message: t('profile.exported'), color: 'positive', icon: 'check' }) } catch (e) { $q.notify({ message: t('plan.copyFail'), color: 'negative' }) }
}
const importOpen = ref(false)
const importText = ref('')
function doImport () {
  try { importAll(importText.value); location.reload() } catch (e) { $q.notify({ message: t('profile.importBad'), color: 'negative' }) }
}
function doReset () {
  $q.dialog({ title: t('profile.resetTitle'), message: t('profile.resetMsg'), cancel: { label: t('plan.cancel'), flat: true }, ok: { label: t('profile.reset'), color: 'negative' }, dark: true })
    .onOk(() => {
      resetProfile()
      try { ['chetiri-sutrinta-v2'].forEach(k => localStorage.removeItem(k)) } catch (e) {}
      location.reload()
    })
}
</script>

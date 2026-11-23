<template>
  <q-page class="page-wrap">
    <div class="narrow">
      <div class="kicker">{{ t('handbook.kicker') }}</div>
      <h1 class="story-title">{{ t('handbook.title') }}</h1>
      <p class="text-grey-5">{{ t('handbook.intro', { n: unlocked, total: all.length }) }}</p>
      <q-linear-progress :value="unlocked / all.length" color="accent" track-color="grey-9" rounded size="8px" class="q-mb-lg" />

      <q-input v-model="q" dense outlined clearable :placeholder="t('handbook.search')" class="q-mb-md">
        <template #prepend><q-icon name="search" /></template>
      </q-input>

      <div class="column q-gutter-md">
        <q-card v-for="tip in filtered" :key="tip.id" flat class="tip-card" :class="{ lockedtip: !open(tip) }">
          <q-card-section class="row no-wrap">
            <div class="page-badge"><q-icon name="menu_book" size="20px" /></div>
            <div class="col">
              <template v-if="open(tip)">
                <div class="text-weight-bold">{{ text(tip)[0] }}</div>
                <div class="q-mt-xs tip-text">{{ text(tip)[1] }}</div>
              </template>
              <template v-else>
                <div class="text-weight-bold text-grey-6"><q-icon name="lock" class="q-mr-xs" />{{ t('handbook.locked') }}</div>
                <div class="q-mt-xs text-grey-7">{{ t('handbook.foundIn', { ch: chapterName(tip.ch) }) }}</div>
              </template>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="row q-gutter-sm q-mt-xl">
        <q-btn unelevated color="primary" icon="casino" :label="t('handbook.toGame')" to="/igra" />
        <q-btn outline color="accent" icon="edit_note" :label="t('handbook.toPlan')" to="/plan" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { NODES, TIPS } from '../data/story'
import { state, chapterName } from '../data/game'
import { story } from '../i18n'
const { t } = useI18n()
const q = ref('')
const all = (() => {
  const first = {}
  Object.values(NODES).forEach(n => { if (n.tip && !first[n.tip]) first[n.tip] = n.ch })
  return Object.keys(TIPS).map(id => ({ id, page: TIPS[id], ch: first[id] })).sort((a, b) => a.page - b.page)
})()
const text = tip => story.value.tips[tip.id]
const open = tip => state.tips.includes(tip.id)
const unlocked = computed(() => all.filter(open).length)
const filtered = computed(() => {
  const s = (q.value || '').toLowerCase().trim()
  if (!s) return all
  return all.filter(tip => open(tip) && text(tip).join(' ').toLowerCase().includes(s))
})
</script>

<template>
  <q-page class="page-wrap">
    <div class="wide">
      <div class="kicker">{{ t('map.kicker') }}</div>
      <h1 class="story-title">{{ t('map.title') }}</h1>
      <p class="text-grey-5">{{ t('map.intro') }}</p>
      <RouteMap class="q-my-md" />
      <div class="text-subtitle1 q-mt-lg" v-if="started">{{ t('map.where', { place: nodeText(state.node).t }) }}</div>
      <div class="kicker q-mt-lg">{{ t('map.visited') }}</div>
      <div v-if="!started" class="text-grey-6 q-mt-sm">{{ t('map.none') }}</div>
      <q-timeline v-else color="primary" class="q-mt-sm" layout="dense">
        <q-timeline-entry v-for="(s, i) in stops" :key="i" :title="s.title" :subtitle="s.chapter" :color="i === stops.length - 1 ? 'accent' : 'primary'" />
      </q-timeline>
      <q-btn unelevated color="primary" icon="casino" :label="t('handbook.toGame')" to="/igra" class="q-mt-md" />
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import RouteMap from '../components/RouteMap.vue'
import { NODES } from '../data/story'
import { state, started, nodeText, chapterName } from '../data/game'
const { t } = useI18n()
// по една спирка за всяко ново място
const stops = computed(() => {
  const out = []
  let last = null
  state.history.forEach(id => {
    const n = NODES[id]
    if (!n || !n.loc || n.loc === last) return
    last = n.loc
    out.push({ title: nodeText(id).t, chapter: chapterName(n.ch) })
  })
  return out
})
</script>

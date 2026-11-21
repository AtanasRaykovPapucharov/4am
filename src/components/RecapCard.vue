<template>
  <div class="recap q-mt-lg text-left">
    <div class="kicker">{{ t('recap.title') }}</div>
    <div class="text-grey-5 q-mb-md">{{ t('recap.intro') }}</div>

    <div v-if="!r.mistakes.length" class="tq-fb ok">{{ t('recap.none') }}</div>
    <template v-else>
      <div class="recap-h">{{ t('recap.mistakes') }} ({{ r.mistakes.length }})</div>
      <div v-for="(m, i) in r.mistakes" :key="i" class="recap-item">
        <div class="recap-scene">{{ nodeText(m.node).t }}</div>
        <div class="recap-choice">{{ t('recap.choice', { c: choiceLabel(m.node, m.i) }) }}</div>
        <div class="recap-book">
          <q-icon name="menu_book" size="16px" class="q-mr-xs text-accent" />
          <b>{{ story.tips[m.tip][0] }}</b> · {{ t('recap.book', { p: TIPS[m.tip] }) }}
          <div class="q-mt-xs">{{ story.tips[m.tip][1] }}</div>
        </div>
      </div>
    </template>

    <template v-if="r.failed.length">
      <div class="recap-h q-mt-md">{{ t('recap.failed') }} ({{ r.failed.length }})</div>
      <ul class="recap-list">
        <li v-for="(f, i) in r.failed" :key="i">
          {{ nodeText(f.node).t }}: {{ f.game === 'tq' ? t('recap.gameTq') : f.game === 'camp' ? t('recap.gameCamp') : choiceLabel(f.node, f.i) }}
        </li>
      </ul>
    </template>
    <div class="text-caption text-grey-5 q-mt-xs">{{ t('recap.good', { n: r.good }) }}</div>

    <template v-if="r.missing.length">
      <div class="recap-h q-mt-md">{{ t('recap.missing') }}</div>
      <div class="row q-gutter-sm">
        <q-chip v-for="p in r.missing" :key="p" outline color="accent" :icon="prepIcon(p)">
          {{ story.prep[p][0] }} · {{ t('game.page', { p: prepPage(p) }) }}
        </q-chip>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { TIPS, PREP } from '../data/story'
import { recap, nodeText, choiceLabel } from '../data/game'
import { story as storyRef } from '../i18n'
const { t } = useI18n()
const story = computed(() => storyRef.value)
const r = computed(() => recap())
const prepIcon = id => PREP.find(p => p.id === id).icon
const prepPage = id => PREP.find(p => p.id === id).page
</script>

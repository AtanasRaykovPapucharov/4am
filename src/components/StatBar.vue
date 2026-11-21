<template>
  <div class="row no-wrap items-center q-gutter-x-md statbar">
    <div v-for="(s, k) in STATS" :key="k" class="stat">
      <div class="row items-center no-wrap">
        <q-icon :name="s.icon" :color="s.color" size="18px" class="q-mr-xs" />
        <span class="stat-label">{{ t('stats.' + k) }}</span>
        <span class="stat-val q-ml-xs" :class="{ pulse: flash[k] }">{{ state.stats[k] }}</span>
      </div>
      <q-linear-progress :value="state.stats[k] / s.max" :color="s.color" track-color="grey-9" rounded size="5px" class="q-mt-xs" />
      <q-tooltip>{{ t('stats.' + k) }}: {{ t('stats.' + k + 'Tip') }}</q-tooltip>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { STATS } from '../data/story'
import { state } from '../data/game'
const { t } = useI18n()
const flash = reactive({})
Object.keys(STATS).forEach(k => watch(() => state.stats[k], () => { flash[k] = true; setTimeout(() => { flash[k] = false }, 700) }))
</script>

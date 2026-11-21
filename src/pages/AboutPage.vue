<template>
  <q-page class="page-wrap">
    <div class="narrow">
      <div class="kicker">{{ t('about.kicker') }}</div>
      <h1 class="story-title">{{ t('about.title') }}</h1>

      <q-card flat class="plan-card q-mt-md">
        <q-card-section class="row no-wrap">
          <q-icon name="theater_comedy" size="28px" class="text-accent q-mr-md" />
          <div>
            <div class="text-subtitle1 text-weight-bold">{{ t('about.scenario') }}</div>
            <div class="q-mt-xs about-text">{{ t('about.note') }}</div>
          </div>
        </q-card-section>
      </q-card>

      <q-card flat class="plan-card q-mt-md">
        <q-card-section class="row no-wrap">
          <q-icon name="menu_book" size="28px" class="text-accent q-mr-md" />
          <div>
            <div class="text-subtitle1 text-weight-bold">{{ t('about.sourceT') }}</div>
            <div class="q-mt-xs about-text">{{ t('about.source') }}</div>
          </div>
        </q-card-section>
      </q-card>

      <q-card flat class="plan-card q-mt-md">
        <q-card-section class="row no-wrap">
          <q-icon name="flag" size="28px" class="text-accent q-mr-md" />
          <div class="col">
            <div class="text-subtitle1 text-weight-bold">{{ t('about.progressT') }}</div>
            <div class="q-mt-xs about-text">{{ t('about.progress', { p: bestProgress, n: QUIZ_UNLOCK }) }}</div>
            <q-linear-progress :value="bestProgress / 100" color="accent" track-color="grey-9" rounded size="8px" class="q-mt-sm" />
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { bestProgress, QUIZ_UNLOCK } from '../data/game'
const { t } = useI18n()
</script>

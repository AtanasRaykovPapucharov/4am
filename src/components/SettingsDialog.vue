<template>
  <q-dialog :model-value="modelValue" @update:model-value="v => $emit('update:modelValue', v)">
    <q-card class="dice-card">
      <q-card-section class="row items-center">
        <div class="text-h6">{{ t('settings.title') }}</div><q-space /><q-btn flat round dense icon="close" v-close-popup />
      </q-card-section>
      <q-card-section class="column q-gutter-md">
        <div>
          <q-toggle v-model="settings.sound" :label="t('settings.sound')" color="primary" />
          <div class="text-caption text-grey-5">{{ t('settings.soundHint') }}</div>
          <div v-if="settings.sound" class="row items-center q-mt-sm">
            <q-icon name="volume_down" class="q-mr-sm" />
            <q-slider v-model="settings.volume" :min="0" :max="1" :step="0.05" color="primary" class="col" :aria-label="t('settings.volume')" />
            <q-icon name="volume_up" class="q-ml-sm" />
          </div>
        </div>
        <div>
          <div class="q-mb-xs">{{ t('settings.font') }}</div>
          <q-btn-toggle v-model="settings.font" unelevated toggle-color="primary" color="grey-9"
            :options="[{ label: 'A', value: 0.9 }, { label: 'A', value: 1 }, { label: 'A', value: 1.15 }, { label: 'A', value: 1.3 }]" class="font-toggle" />
        </div>
        <q-toggle v-model="settings.contrast" :label="t('settings.contrast')" color="primary" />
        <div>
          <q-toggle v-model="settings.hard" :label="t('extra.hard')" color="negative" />
          <div class="text-caption text-grey-5">{{ t('extra.hardHint') }}</div>
        </div>
        <div class="text-caption text-grey-5"><q-icon name="keyboard" class="q-mr-xs" />{{ t('settings.keys') }}</div>
        <div class="text-caption text-grey-6">{{ t('settings.ttsHint') }}</div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { settings } from '../data/settings'
defineProps({ modelValue: Boolean })
defineEmits(['update:modelValue'])
const { t } = useI18n()
</script>

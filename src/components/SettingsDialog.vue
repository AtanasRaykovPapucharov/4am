<template>
  <q-dialog :model-value="modelValue" @update:model-value="v => $emit('update:modelValue', v)">
    <q-card class="dice-card">
      <q-card-section class="row items-center">
        <div class="text-h6">{{ t('settings.title') }}</div><q-space /><q-btn flat round dense icon="close" v-close-popup />
      </q-card-section>
      <q-card-section class="column q-gutter-md">
        <div>
          <div class="row items-center no-wrap">
            <q-btn round flat dense :icon="settings.muted ? 'volume_off' : 'volume_up'" :color="settings.muted ? 'grey-5' : 'primary'" @click="settings.muted = !settings.muted; if (!settings.muted && settings.volume === 0) settings.volume = 0.5" :aria-label="settings.muted ? t('extra.unmute') : t('extra.mute')" />
            <q-slider v-model="settings.volume" :min="0" :max="1" :step="0.05" :color="settings.muted ? 'grey-7' : 'primary'" class="col q-ml-sm" :aria-label="t('settings.volume')"
              @update:model-value="v => { if (v > 0) settings.muted = false }" />
            <span class="q-ml-sm text-caption" style="min-width: 34px">{{ settings.muted ? t('extra.mute') : Math.round(settings.volume * 100) + '%' }}</span>
          </div>
        </div>
        <div>
          <q-toggle v-model="settings.sfx" :label="t('extra.sfx')" color="primary" :disable="settings.muted" />
          <div class="text-caption text-grey-5">{{ t('extra.sfxHint') }}</div>
        </div>
        <div>
          <q-toggle v-model="settings.sound" :label="t('settings.sound')" color="primary" :disable="settings.muted" />
          <div class="text-caption text-grey-5">{{ t('settings.soundHint') }}</div>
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

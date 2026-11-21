<template>
  <q-layout view="hHh lpR fFf" class="app-bg">
    <q-header class="app-header no-print">
      <q-toolbar>
        <q-btn flat round dense icon="menu" :aria-label="t('nav.menu')" @click="drawer = !drawer" />
        <q-toolbar-title class="brand" @click="$router.push('/')">
          <img :src="logo" alt="04:03" class="brand-logo" /> <span class="gt-xs">{{ t('brand') }}</span>
        </q-toolbar-title>
        <StatBar v-if="$route.path === '/igra'" class="gt-sm q-mr-md" />
        <q-btn round flat dense icon="tune" class="q-mr-xs" :aria-label="t('settings.title')" @click="settingsOpen = true">
          <q-tooltip>{{ t('settings.title') }}</q-tooltip>
        </q-btn>
        <q-btn round flat dense to="/profil" class="q-mr-sm" :aria-label="t('nav.profile')">
          <div class="avatar-sm" :style="{ background: av.color }"><q-icon :name="av.icon" size="18px" color="white" /></div>
          <q-tooltip>{{ profile.name || t('nav.profile') }}</q-tooltip>
        </q-btn>
        <q-btn-toggle :model-value="locale" @update:model-value="setLocale" dense unelevated no-caps
          toggle-color="primary" color="grey-10" text-color="grey-4" class="lang-toggle" :aria-label="t('nav.lang')"
          :options="LOCALES.map(l => ({ label: l.label, value: l.code }))" />
      </q-toolbar>
      <StatBar v-if="$route.path === '/igra'" class="lt-md q-px-md q-pb-sm" />
    </q-header>

    <q-drawer v-model="drawer" overlay bordered :width="290" class="drawer no-print">
      <div class="q-pa-lg drawer-title"><img :src="logo" alt="04:03" class="drawer-logo" /><div>{{ t('brand') }}</div></div>
      <q-list>
        <q-item v-for="l in links" :key="l.to" clickable v-ripple :to="l.to" exact @click="drawer = false">
          <q-item-section avatar><q-icon :name="l.icon" /></q-item-section>
          <q-item-section>
            <q-item-label>{{ t('nav.' + l.k) }}</q-item-label>
            <q-item-label caption>{{ t('nav.' + l.k + 'C') }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
      <div class="q-pa-lg text-caption text-grey-6">{{ t('nav.note') }}</div>
    </q-drawer>

    <SettingsDialog v-model="settingsOpen" />

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import StatBar from './components/StatBar.vue'
import SettingsDialog from './components/SettingsDialog.vue'
import './data/settings'
import { LOCALES, setLocale } from './i18n'
import { profile, AVATARS } from './data/profile'
const { t, locale } = useI18n()
const drawer = ref(false)
const settingsOpen = ref(false)
const av = computed(() => AVATARS[profile.avatar] || AVATARS[0])
const logo = import.meta.env.BASE_URL + 'logo.svg'
const links = [
  { to: '/', icon: 'auto_stories', k: 'home' },
  { to: '/igra', icon: 'casino', k: 'play' },
  { to: '/karta', icon: 'map', k: 'map' },
  { to: '/narachnik', icon: 'menu_book', k: 'handbook' },
  { to: '/test', icon: 'quiz', k: 'quiz' },
  { to: '/plan', icon: 'edit_note', k: 'plan' },
  { to: '/proverka', icon: 'checklist', k: 'check' },
  { to: '/profil', icon: 'person', k: 'profile' }
]
</script>

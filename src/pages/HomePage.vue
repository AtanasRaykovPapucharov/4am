<template>
  <q-page class="page-wrap">
    <section class="cover">
      <SceneArt scene="fire" class="cover-art" />
      <div class="cover-inner">
        <div class="kicker">{{ t('home.kicker') }}</div>
        <div v-if="profile.name" class="hello q-mt-sm">{{ t('profile.hello', { name: profile.name }) }}</div>
        <h1 class="cover-title">{{ t('home.title1') }}<br>{{ t('home.title2') }}</h1>
        <p class="cover-lead">{{ t('home.lead') }}</p>
        <div class="row q-gutter-sm q-mt-lg">
          <q-btn unelevated size="lg" color="primary" icon="play_arrow" :label="started ? t('home.cont') : t('home.start')" to="/igra" />
          <q-btn v-if="started" outline size="lg" color="grey-4" icon="replay" :label="t('home.newGame')" @click="newGame" />
          <q-btn flat size="lg" color="accent" icon="map" :label="t('nav.map')" to="/karta" />
        </div>
        <div class="text-caption text-grey-5 q-mt-md">{{ t('home.stats', { nodes: NODE_COUNT, endings: ENDING_KEYS.length, tips: TIP_TOTAL }) }}</div>
      </div>
    </section>

    <section class="features">
      <div class="feature" v-for="f in features" :key="f.k">
        <q-icon :name="f.icon" size="30px" class="text-accent" />
        <div class="text-weight-bold q-mt-sm">{{ t('home.' + f.k + 't') }}</div>
        <div class="text-grey-5 q-mt-xs">{{ t('home.' + f.k + 'x', { n: TIP_TOTAL }) }}</div>
      </div>
    </section>

    <section class="howto">
      <div class="kicker">{{ t('home.how') }}</div>
      <ol>
        <li v-for="i in 5" :key="i">{{ t('home.h' + i) }}</li>
      </ol>
      <div class="row q-gutter-sm">
        <q-btn outline color="accent" icon="menu_book" :label="t('nav.handbook')" to="/narachnik" />
        <q-btn outline color="accent" icon="edit_note" :label="t('nav.plan')" to="/plan" />
        <q-btn outline color="accent" icon="checklist" :label="t('nav.check')" to="/proverka" />
        <q-btn v-if="quizUnlocked" outline color="accent" icon="quiz" :label="t('nav.quiz')" to="/test" />
      </div>
      <div class="q-mt-lg"><q-btn flat dense no-caps color="grey-5" icon="info" :label="t('nav.about')" to="/za-igrata" /></div>
    </section>
  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SceneArt from '../components/SceneArt.vue'
import { NODES, TIP_TOTAL } from '../data/story'
import { started, restart, ENDING_KEYS, quizUnlocked } from '../data/game'
import { profile } from '../data/profile'
const { t } = useI18n()
const router = useRouter()
const NODE_COUNT = Object.keys(NODES).length
function newGame () { restart(); router.push('/igra') }
const features = [{ icon: 'casino', k: 'f1' }, { icon: 'map', k: 'f2' }, { icon: 'menu_book', k: 'f3' }, { icon: 'edit_note', k: 'f4' }]
</script>

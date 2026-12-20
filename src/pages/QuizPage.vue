<template>
  <q-page class="page-wrap">
    <div class="narrow">
      <div class="kicker">{{ t('quiz.kicker') }}</div>
      <h1 class="story-title">{{ t('quiz.title') }}</h1>
      <p class="text-grey-5">{{ t('quiz.intro', { n: N }) }}</p>

      <q-card v-if="!quizUnlocked" flat class="plan-card q-mt-md">
        <q-card-section class="text-center q-pa-lg">
          <q-icon name="lock" size="44px" class="text-accent" />
          <div class="ending-title q-mt-sm">{{ t('quizLock.title') }}</div>
          <div class="q-mt-sm text-grey-4">{{ t('quizLock.text', { n: QUIZ_UNLOCK, p: bestProgress }) }}</div>
          <q-linear-progress :value="bestProgress / QUIZ_UNLOCK" color="accent" track-color="grey-9" rounded size="8px" class="q-mt-md" />
          <q-btn unelevated color="primary" icon="casino" :label="t('quizLock.play')" to="/igra" class="q-mt-lg" />
        </q-card-section>
      </q-card>

      <template v-else-if="idx < N">
        <div class="text-caption text-grey-5">{{ t('quiz.q', { i: idx + 1, n: N }) }}</div>
        <q-linear-progress :value="idx / N" color="accent" track-color="grey-9" rounded size="6px" class="q-my-sm" />
        <div class="quiz-q q-mt-md">{{ cur.q }}</div>
        <div class="choices q-mt-md">
          <q-btn v-for="(a, i) in cur.a" :key="i" no-caps outline align="left" class="choice-btn full-width"
            :class="answered ? (i === cur.c ? 'qa-right' : i === picked ? 'qa-wrong' : 'qa-dim') : ''" :disable="answered" @click="answer(i)">
            <div class="row no-wrap items-center full-width">
              <span class="choice-num">{{ i + 1 }}</span><span class="col text-left">{{ a }}</span>
              <q-icon v-if="answered && i === cur.c" name="check_circle" color="positive" />
              <q-icon v-if="answered && i === picked && i !== cur.c" name="cancel" color="negative" />
            </div>
          </q-btn>
        </div>
        <q-card v-if="answered" flat class="tip-card q-mt-lg">
          <q-card-section>
            <div class="tip-kicker">{{ picked === cur.c ? t('quiz.right') : t('quiz.wrong') }}</div>
            <div class="text-weight-bold q-mt-xs">{{ story.tips[cur.tip][0] }}</div>
            <div class="tip-text q-mt-xs">{{ story.tips[cur.tip][1] }}</div>
          </q-card-section>
        </q-card>
        <q-btn v-if="answered" unelevated color="primary" class="q-mt-lg" icon-right="arrow_forward" :label="idx + 1 < N ? t('quiz.next') : t('quiz.finish')" @click="next" />
      </template>

      <template v-else>
        <div class="ending-card q-pa-lg text-center" :class="ok === N ? 'good' : ok >= N / 2 ? 'mixed' : 'bad'">
          <div class="ending-title">{{ t('quiz.score', { ok, n: N }) }}</div>
          <div class="q-mt-sm text-grey-4">{{ ok === N ? t('quiz.perfect') : ok >= N / 2 ? t('quiz.good') : t('quiz.low') }}</div>
          <div class="row justify-center q-gutter-sm q-mt-lg">
            <q-btn unelevated color="primary" icon="refresh" :label="t('quiz.again')" @click="reset" />
            <q-btn outline color="accent" icon="menu_book" :label="t('nav.handbook')" to="/narachnik" />
          </div>
        </div>
      </template>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { TIPS, QUIZ } from '../data/story'
import { story as storyRef } from '../i18n'
import { profile } from '../data/profile'
import { quizUnlocked, bestProgress, QUIZ_UNLOCK } from '../data/game'
const { t } = useI18n()
const story = computed(() => storyRef.value)
const N = 6
const order = ref([]), idx = ref(0), picked = ref(null), ok = ref(0)
const answered = computed(() => picked.value !== null)
const cur = computed(() => {
  const k = order.value[idx.value]
  const q = story.value.quiz[k]
  if (!q) return { q: '', a: [], tip: '', c: -1 }
  return { q: q[0], a: q[1], tip: q[2], c: QUIZ[k].c }
})
function reset () {
  const all = QUIZ.map((_, i) => i).sort(() => Math.random() - 0.5)
  order.value = all.slice(0, N); idx.value = 0; picked.value = null; ok.value = 0
}
function answer (i) {
  if (answered.value) return
  picked.value = i
  if (i === cur.value.c) ok.value++
  // за отчета в Game Book Hub (src/hub.js); без хъба събитието просто няма слушател
  try { window.dispatchEvent(new CustomEvent('chetiri:task', { detail: { ref: 'q-' + QUIZ[order.value[idx.value]].tip, correct: i === cur.value.c } })) } catch (e) {}
}
function next () {
  idx.value++; picked.value = null
  if (idx.value >= N) {
    profile.quizBest = Math.max(profile.quizBest || 0, ok.value)
    profile.quizzes = (profile.quizzes || 0) + 1
  }
}
function onKey (e) {
  if (!quizUnlocked.value || idx.value >= N) return
  const n = parseInt(e.key, 10)
  if (!answered.value && n >= 1 && n <= 3) answer(n - 1)
  else if (answered.value && e.key === 'Enter') next()
}
// въпросите се нареждат още преди първото рисуване (иначе първият рендер чете празен списък)
reset()
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

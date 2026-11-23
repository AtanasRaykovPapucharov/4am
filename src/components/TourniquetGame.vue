<template>
  <q-dialog :model-value="open" persistent>
    <q-card class="game-card">
      <q-card-section>
        <div class="kicker">{{ t('tq.title') }}</div>
        <div class="q-mt-sm">{{ step === 1 ? t('tq.step1') : step === 2 ? t('tq.step2') : t('tq.result') }}</div>
      </q-card-section>

      <q-card-section v-if="step === 1" class="row justify-center">
        <svg viewBox="0 0 200 420" class="tq-svg" role="group" :aria-label="t('tq.step1')">
          <!-- схематичен крак -->
          <path d="M60 10 Q100 0 140 10 L138 120 Q136 200 128 250 L124 300 Q122 380 130 410 L82 410 Q86 380 84 300 L80 250 Q70 200 64 120Z" fill="#c9b8a0" stroke="#7a6a55" stroke-width="2" />
          <ellipse cx="104" cy="250" rx="24" ry="12" fill="#a89478" opacity=".6" />
          <!-- раната -->
          <circle cx="108" cy="195" r="9" fill="#b3261e" />
          <path d="M108 204 q2 14 -2 24" stroke="#b3261e" stroke-width="3" fill="none" />
          <text x="150" y="199" class="tq-lbl">{{ t('tq.wound') }}</text>
          <!-- зони -->
          <g v-for="z in zones" :key="z.k" class="tq-zone" tabindex="0" role="button" :aria-label="t('tq.z' + z.k)"
            @click="pickZone(z.k)" @keyup.enter="pickZone(z.k)">
            <rect :x="56" :y="z.y - 11" width="88" height="22" rx="6" :class="{ sel: zone === z.k }" />
            <text x="30" :y="z.y + 5" class="tq-lbl" text-anchor="middle">{{ z.k }}</text>
          </g>
        </svg>
        <div class="col-12 q-mt-sm">
          <div v-for="z in zones" :key="'l' + z.k" class="text-caption"><b>{{ z.k }}</b> · {{ t('tq.z' + z.k) }}</div>
        </div>
      </q-card-section>

      <q-card-section v-if="step === 2" class="column q-gutter-sm">
        <div class="tq-fb" :class="zoneOk ? 'ok' : 'bad'">{{ zoneMsg }}</div>
        <q-btn v-for="w in ['cheek', 'hand', 'none']" :key="w" outline no-caps align="left" class="choice-btn" :label="t('tq.' + w)" @click="pickWhere(w)" />
      </q-card-section>

      <q-card-section v-if="step === 3" class="column q-gutter-sm">
        <div class="tq-fb" :class="zoneOk ? 'ok' : 'bad'">{{ zoneMsg }}</div>
        <div class="tq-fb" :class="where === 'cheek' ? 'ok' : 'bad'">{{ where === 'cheek' ? t('tq.cheekOk') : t('tq.cheekBad') }}</div>
        <div class="verdict" :class="success ? 'ok' : 'fail'">
          <q-icon :name="success ? 'check_circle' : 'cancel'" size="26px" class="q-mr-sm" />{{ success ? t('dice.ok') : t('dice.fail') }}
        </div>
      </q-card-section>

      <q-card-actions align="right" v-if="step === 3">
        <q-btn unelevated color="primary" icon-right="arrow_forward" :label="t('tq.cont')" @click="$emit('done', success)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { sfx } from '../data/audio'
const props = defineProps({ open: Boolean })
defineEmits(['done'])
const { t } = useI18n()
const zones = [{ k: 'A', y: 40 }, { k: 'B', y: 165 }, { k: 'C', y: 225 }, { k: 'D', y: 252 }]
const step = ref(1), zone = ref(null), where = ref(null)
watch(() => props.open, o => { if (o) { step.value = 1; zone.value = null; where.value = null } })
const zoneOk = computed(() => zone.value === 'A' || zone.value === 'B')
const zoneMsg = computed(() => ({ A: t('tq.okA'), B: t('tq.okB'), C: t('tq.badC'), D: t('tq.badD') }[zone.value] || ''))
const success = computed(() => zoneOk.value && where.value === 'cheek')
function pickZone (k) { sfx.click(); zone.value = k; setTimeout(() => { step.value = 2 }, 250) }
function pickWhere (w) { where.value = w; step.value = 3; if (success.value) sfx.good(); else sfx.bad() }
</script>

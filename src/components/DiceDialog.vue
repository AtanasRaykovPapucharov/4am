<template>
  <q-dialog :model-value="!!roll" persistent @update:model-value="v => !v && $emit('close')">
    <q-card v-if="roll" class="dice-card">
      <q-card-section>
        <div class="kicker">{{ t('dice.kicker') }}</div>
        <div class="text-h6 q-mt-xs">{{ label }}</div>
        <div class="text-grey-5 q-mt-sm" v-if="why">{{ why }}</div>
        <div class="q-mt-sm">{{ t('dice.need', { n: roll.target }) }}</div>
      </q-card-section>

      <q-card-section class="row justify-center q-gutter-md">
        <div v-for="(v, i) in shown" :key="i" class="die" :class="{ rolling }">
          <span v-for="p in pips[v]" :key="p" class="pip" :class="'p' + p" />
        </div>
      </q-card-section>

      <q-card-section v-if="result && !rolling" class="q-pt-none">
        <q-list dense class="mods">
          <q-item><q-item-section>{{ t('dice.dice') }}</q-item-section><q-item-section side>{{ result.d[0] + result.d[1] }}</q-item-section></q-item>
          <q-item v-for="m in result.mods" :key="m.flag">
            <q-item-section>{{ modLabel(m.flag) }}</q-item-section>
            <q-item-section side :class="m.v > 0 ? 'text-positive' : 'text-negative'">{{ m.v > 0 ? '+' : '' }}{{ m.v }}</q-item-section>
          </q-item>
          <q-separator class="q-my-xs" />
          <q-item><q-item-section><b>{{ t('dice.total') }}</b></q-item-section><q-item-section side><b>{{ result.total }} / {{ result.target }}</b></q-item-section></q-item>
        </q-list>
        <div class="verdict q-mt-md" :class="result.ok ? 'ok' : 'fail'">
          <q-icon :name="result.ok ? 'check_circle' : 'cancel'" size="26px" class="q-mr-sm" />
          {{ result.ok ? t('dice.ok') : t('dice.fail') }}
        </div>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn v-if="!result" unelevated color="primary" icon="casino" :label="t('dice.roll')" @click="throwDice" />
        <q-btn v-else-if="!rolling" unelevated color="primary" icon-right="arrow_forward" :label="t('dice.cont')" @click="$emit('done', result.ok)" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { diceSound, sfx } from '../data/audio'
import { useI18n } from 'vue-i18n'
import { rollDice, choiceLabel, choiceWhy } from '../data/game'
import { story } from '../i18n'
const props = defineProps({ choice: Object, nodeId: String, index: Number })
const emit = defineEmits(['done', 'close'])
const { t } = useI18n()
const roll = computed(() => props.choice && props.choice.roll)
const label = computed(() => choiceLabel(props.nodeId, props.index))
const why = computed(() => choiceWhy(props.nodeId, props.index))
const result = ref(null)
const rolling = ref(false)
const shown = ref([6, 6])
const pips = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] }
const modLabel = f => f === '_calm' ? t('dice.calm') : f === '_panic' ? t('dice.panic') : f === '_hard' ? t('extra.hard') : (story.value.bonus[f] || f)

watch(roll, () => { result.value = null; rolling.value = false; shown.value = [6, 6] })

function throwDice () {
  diceSound()
  const r = rollDice(roll.value)
  result.value = r
  rolling.value = true
  let n = 0
  const timer = setInterval(() => {
    shown.value = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]
    if (++n > 9) { clearInterval(timer); shown.value = r.d; rolling.value = false; if (r.ok) sfx.good(); else sfx.bad() }
  }, 70)
}
function onKey (e) {
  if (!roll.value || e.key !== 'Enter') return
  e.preventDefault()
  if (!result.value) throwDice()
  else if (!rolling.value) emit('done', result.value.ok)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

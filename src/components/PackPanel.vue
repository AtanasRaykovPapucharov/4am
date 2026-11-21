<template>
  <div class="pack q-mt-lg">
    <div class="pack-meter" :class="{ over: kg > PACK_LIMIT }">
      <div class="row items-center no-wrap">
        <q-icon name="backpack" size="26px" class="q-mr-sm" />
        <div class="col">
          <div class="pack-kg">{{ t('pack.weight', { kg: num(kg), max: PACK_LIMIT }) }}</div>
          <div class="text-caption">{{ kg > PACK_LIMIT ? t('pack.over') : t('pack.ok') }} {{ t('pack.bag', { kg: num(BAG_KG) }) }}</div>
        </div>
      </div>
      <q-linear-progress :value="Math.min(1, kg / PACK_LIMIT)" :color="kg > PACK_LIMIT ? 'negative' : kg > PACK_LIMIT * 0.85 ? 'warning' : 'positive'" track-color="grey-9" rounded size="10px" class="q-mt-sm" />
    </div>

    <template v-for="grp in groups" :key="grp.k">
      <div class="kicker q-mt-lg q-mb-sm">{{ t('pack.' + grp.k) }}</div>
      <div class="pack-grid">
        <button v-for="it in grp.items" :key="it.id" class="pack-item" :class="{ on: picked.includes(it.id) }"
          :aria-pressed="picked.includes(it.id)" @click="toggle(it.id)">
          <q-icon :name="it.icon" size="22px" class="pack-ic" />
          <span class="col text-left">
            <span class="pack-name">{{ story.items[it.id][0] }}</span>
            <span class="pack-note">{{ story.items[it.id][1] }}</span>
          </span>
          <span class="pack-w">{{ num(it.kg) }} {{ unit }}</span>
        </button>
      </div>
    </template>

    <q-btn unelevated color="primary" class="choice-btn full-width q-mt-xl" icon-right="arrow_forward" :label="t('pack.done')" @click="$emit('done', picked)" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ITEMS, PACK_LIMIT, BAG_KG } from '../data/story'
import { packWeight, state } from '../data/game'
import { story as storyRef } from '../i18n'
defineEmits(['done'])
const { t, locale } = useI18n()
const num = x => Number(x).toLocaleString(locale.value === 'en' ? 'en-GB' : 'bg-BG', { maximumFractionDigits: 1 })
const unit = computed(() => locale.value === 'en' ? 'kg' : 'кг')
const story = computed(() => storyRef.value)
const picked = ref(ITEMS.filter(i => state.flags.includes(i.id)).map(i => i.id))
const kg = computed(() => packWeight(picked.value))
const groups = [{ k: 'core', items: ITEMS.filter(i => i.core) }, { k: 'extra', items: ITEMS.filter(i => !i.core) }]
function toggle (id) {
  const i = picked.value.indexOf(id)
  if (i >= 0) picked.value.splice(i, 1); else picked.value.push(id)
}
</script>

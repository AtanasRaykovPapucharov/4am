<template>
  <div class="family" :aria-label="t('family.title')">
    <div v-for="m in members" :key="m.k" class="fam" :class="m.cls">
      <q-icon :name="m.icon" size="16px" />
      <span class="fam-n">{{ t('family.' + m.k) }}</span>
      <span class="fam-s">{{ m.s }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { state, has } from '../data/game'
const { t } = useI18n()
const seen = id => state.history.includes(id)
const members = computed(() => {
  const mob = seen('mobilized')
  const split = has('split') || mob
  const inVillage = seen('village') || seen('mila3')
  const where = split ? (seen('mila3') || seen('end_mob') ? t('family.village') : t('family.away')) : t('family.with')
  const milaHealth = seen('wound_bad') ? t('family.badly') : seen('wound_ok') ? t('family.hurt') : t('family.ok')
  const nikiSick = (seen('sick') && !seen('sick_ok') && !seen('neighbors')) || seen('sick_bad') && !seen('neighbors')
  const youHurt = seen('night_fall') || seen('patrol_bad') || seen('mine_bad') || seen('mob_bad') || seen('mob_sniper_bad')
  const baba = seen('baba2') ? t('family.city') + ', ' + t('family.ok') : has('code') ? t('family.city') : t('family.unknown')
  return [
    { k: 'you', icon: 'person', s: youHurt ? t('family.you_hurt') : t('family.ok'), cls: youHurt ? 'warn' : '' },
    { k: 'mila', icon: 'woman', s: where + ', ' + milaHealth, cls: seen('wound_bad') ? 'bad' : seen('wound_ok') ? 'warn' : '' },
    { k: 'dara', icon: 'girl', s: where + (seen('sick_bad') ? ', ' + t('family.sickF') : ''), cls: seen('sick_bad') ? 'warn' : '' },
    { k: 'niki', icon: 'boy', s: where + (nikiSick ? ', ' + t('family.sick') : ''), cls: nikiSick ? 'warn' : '' },
    { k: 'baba', icon: 'elderly_woman', s: baba, cls: has('code') ? '' : 'dim' }
  ].map(m => ({ ...m, s: inVillage && !split && m.k !== 'baba' && m.k !== 'you' ? m.s.replace(t('family.with'), t('family.village')) : m.s }))
})
</script>

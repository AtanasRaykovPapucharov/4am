<template>
  <q-page class="page-wrap">
    <div class="narrow">
      <div class="kicker">{{ t('check.kicker') }}</div>
      <h1 class="story-title">{{ t('check.title') }}</h1>
      <p class="text-grey-5">{{ t('check.intro') }}</p>

      <q-tabs v-model="tab" dense align="left" active-color="accent" indicator-color="accent" class="q-mb-md" no-caps>
        <q-tab v-for="l in lists" :key="l.id" :name="l.id" :label="l.title" :icon="l.icon" />
      </q-tabs>

      <template v-for="l in lists" :key="l.id">
        <div v-if="tab === l.id">
          <div class="row items-center q-mb-md">
            <div class="text-subtitle2">{{ done(l) }} / {{ count(l) }}</div>
            <q-linear-progress :value="done(l) / count(l)" color="positive" track-color="grey-9" rounded size="8px" class="col q-ml-md" />
          </div>
          <div class="check-grid">
            <q-card v-for="(g, gi) in l.groups" :key="gi" flat class="plan-card">
              <q-card-section>
                <div class="text-weight-bold q-mb-sm">{{ g[0] }}</div>
                <q-checkbox v-for="(it, ii) in g[1]" :key="ii" v-model="checks[key(l, gi, ii)]" :label="it" dense class="full-width q-py-xs" color="positive" />
              </q-card-section>
            </q-card>
          </div>
        </div>
      </template>
    </div>
  </q-page>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { content } from '../i18n'
const { t } = useI18n()
const KEY = 'chetiri-sutrinta-checks-v2'
const tab = ref('bag')
const lists = computed(() => content.value.lists)
// ключовете не зависят от езика, отметките остават при смяна
const key = (l, gi, ii) => `${l.id}:${gi}:${ii}`
let saved = {}
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) {}
const checks = reactive(saved)
watch(checks, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} }, { deep: true })
const count = l => l.groups.reduce((s, g) => s + g[1].length, 0)
const done = l => l.groups.reduce((s, g, gi) => s + g[1].filter((_, ii) => checks[key(l, gi, ii)]).length, 0)
</script>

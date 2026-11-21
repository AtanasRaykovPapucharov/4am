<template>
  <q-page class="page-wrap">
    <div class="narrow">
      <div class="kicker no-print">{{ t('plan.kicker') }}</div>
      <h1 class="story-title">{{ t('plan.title') }}</h1>
      <p class="text-grey-5 no-print">{{ t('plan.intro') }}</p>

      <div class="column q-gutter-lg q-mt-md">
        <q-card v-for="s in sections" :key="s.title" flat class="plan-card">
          <q-card-section>
            <div class="row items-center q-mb-sm">
              <q-icon :name="s.icon" size="22px" class="text-accent q-mr-sm" />
              <div class="text-subtitle1 text-weight-bold">{{ s.title }}</div>
              <q-space />
              <span class="page-ref no-print">{{ t('plan.page', { p: s.page }) }}</span>
            </div>
            <div class="text-caption text-grey-5 q-mb-md no-print">{{ s.hint }}</div>
            <div class="column q-gutter-sm">
              <q-input v-for="f in s.fields" :key="f[0]" v-model="plan[f[0]]" :label="f[1]" :placeholder="f[2]"
                outlined dense :autogrow="!!f[3]" :type="f[3] ? 'textarea' : 'text'" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="q-mt-lg no-print">
        <div class="text-caption text-grey-5 q-mb-xs">{{ t('plan.filled', { n: filled, total }) }}</div>
        <q-linear-progress :value="filled / total" color="positive" track-color="grey-9" rounded size="8px" />
      </div>

      <div class="row q-gutter-sm q-mt-lg no-print">
        <q-btn unelevated color="primary" icon="content_copy" :label="t('plan.copy')" @click="copy" />
        <q-btn v-if="canPrint" outline color="primary" icon="print" :label="t('plan2.print')" @click="print" />
        <q-btn outline color="accent" icon="checklist" :label="t('plan.check')" to="/proverka" />
        <q-btn flat color="grey-5" icon="delete_sweep" :label="t('plan.clear')" @click="clear" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { content } from '../i18n'
const $q = useQuasar()
const { t, locale } = useI18n()
const KEY = 'chetiri-sutrinta-plan'

const sections = computed(() => content.value.plan)
const total = computed(() => sections.value.reduce((s, x) => s + x.fields.length, 0))
let saved = {}
try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) {}
const plan = reactive(saved)
watch(plan, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} }, { deep: true })
const filled = computed(() => Object.values(plan).filter(v => v && String(v).trim()).length)

const canPrint = (() => { try { return window.self === window.top } catch (e) { return false } })()
function print () { try { window.print() } catch (e) {} }
function asText () {
  const d = new Date().toLocaleDateString(locale.value === 'en' ? 'en-GB' : 'bg-BG')
  const lines = [t('plan.head'), t('plan.asOf', { d }), '']
  sections.value.forEach(s => {
    lines.push(s.title.toUpperCase())
    s.fields.forEach(f => lines.push('  ' + f[1] + ': ' + ((plan[f[0]] || '').trim() || '-')))
    lines.push('')
  })
  return lines.join('\n')
}
async function copy () {
  try {
    await navigator.clipboard.writeText(asText())
    $q.notify({ message: t('plan.copied'), color: 'positive', icon: 'check' })
  } catch (e) {
    $q.notify({ message: t('plan.copyFail'), color: 'negative' })
  }
}
function clear () {
  $q.dialog({ title: t('plan.clearTitle'), message: t('plan.clearMsg'), cancel: { label: t('plan.cancel'), flat: true }, ok: { label: t('plan.ok'), color: 'negative' }, dark: true })
    .onOk(() => Object.keys(plan).forEach(k => { plan[k] = '' }))
}
</script>

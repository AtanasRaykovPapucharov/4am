import { createApp } from 'vue'
import { Quasar, Notify, Dialog } from 'quasar'
import quasarLang from 'quasar/lang/bg'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'
import '@fontsource/literata/400.css'
import '@fontsource/literata/400-italic.css'
import '@fontsource/literata/700.css'
import '@fontsource/oswald/500.css'
import '@fontsource/oswald/700.css'
import './app.scss'
import App from './App.vue'
import router from './router'
import { i18n, initLocale } from './i18n'

createApp(App)
  .use(Quasar, { plugins: { Notify, Dialog }, lang: quasarLang, config: { dark: true } })
  .use(i18n)
  .use(router)
  .mount('#app')

initLocale()

// Service worker само извън вградени прозорци (в sandbox iframe не е позволен)
try {
  if ('serviceWorker' in navigator && window.self === window.top && !import.meta.env.DEV) {
    import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true })).catch(() => {})
  }
} catch (e) {}

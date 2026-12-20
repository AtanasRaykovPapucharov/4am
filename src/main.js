import { createApp } from 'vue'
import { Quasar, Notify, Dialog } from 'quasar'
import quasarLang from 'quasar/lang/bg'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/src/css/index.sass'
// Само кирилица и латиница (БГ/EN): без гръцки, виетнамски и разширените набори,
// иначе service worker-ът кешира ~40 излишни файла с шрифтове.
import '@fontsource/literata/cyrillic-400.css'
import '@fontsource/literata/latin-400.css'
import '@fontsource/literata/cyrillic-400-italic.css'
import '@fontsource/literata/latin-400-italic.css'
import '@fontsource/literata/cyrillic-700.css'
import '@fontsource/literata/latin-700.css'
import '@fontsource/oswald/cyrillic-500.css'
import '@fontsource/oswald/latin-500.css'
import '@fontsource/oswald/cyrillic-700.css'
import '@fontsource/oswald/latin-700.css'
import './app.scss'
import { gbh } from './gbh.js'

// Game Book Hub: когато играта е отворена от хъба (gamebookhub.com) с вход, прогресът ѝ
// (ключовете chetiri-sutrinta* в localStorage) се пази и в облака и се връща на всяко устройство,
// а краищата, докъде си стигнал и резултатите се виждат в хъба → Профил → Прогрес.
// Без вход или при директно отваряне всичко работи както досега – само в браузъра.
// Играта чете прогреса си още при зареждането на модулите, затова те се зареждат СЛЕД синхронизацията.
const GBH_API = 'https://cnuswftyjhnbghkxkqup.supabase.co/functions/v1/gbh-api'

async function start () {
  try {
    await gbh.init({ book: '04am', apiUrl: GBH_API })
    await gbh.syncStorage({ prefix: 'chetiri-sutrinta', exclude: ['chetiri-sutrinta-settings', 'chetiri-sutrinta-lang'] })
  } catch (e) {
    // мрежа/хъб недостъпни – играта продължава локално
    console.warn('[gbh]', e)
  }

  const [{ default: App }, { default: router }, { i18n, initLocale }] = await Promise.all([
    import('./App.vue'),
    import('./router'),
    import('./i18n')
  ])

  createApp(App)
    .use(Quasar, { plugins: { Notify, Dialog }, lang: quasarLang, config: { dark: true } })
    .use(i18n)
    .use(router)
    .mount('#app')

  initLocale()

  // прогрес и резултати към профила в хъба
  import('./hub.js')
    .then(({ connectHub }) => connectHub({ gbh }))
    .catch((e) => console.warn('[gbh]', e))
}

start()

// Service worker само извън вградени прозорци (в sandbox iframe не е позволен)
try {
  if ('serviceWorker' in navigator && window.self === window.top && !import.meta.env.DEV) {
    import('virtual:pwa-register').then(({ registerSW }) => registerSW({ immediate: true })).catch(() => {})
  }
} catch (e) {}

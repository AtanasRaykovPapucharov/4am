import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import GamePage from './pages/GamePage.vue'

// Началото и играта са в основния пакет; останалите страници се зареждат при първо отваряне
// (service worker-ът ги кешира предварително, така че офлайн също работят).
export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/igra', component: GamePage },
    { path: '/karta', component: () => import('./pages/MapPage.vue') },
    { path: '/narachnik', component: () => import('./pages/HandbookPage.vue') },
    { path: '/plan', component: () => import('./pages/PlanPage.vue') },
    { path: '/proverka', component: () => import('./pages/ChecklistPage.vue') },
    { path: '/profil', component: () => import('./pages/ProfilePage.vue') },
    { path: '/test', component: () => import('./pages/QuizPage.vue') },
    { path: '/za-igrata', component: () => import('./pages/AboutPage.vue') },
    // непознат адрес (стар линк, грешно изписан път) → началото, вместо празна страница
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior: () => ({ top: 0 })
})

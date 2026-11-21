import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import GamePage from './pages/GamePage.vue'
import MapPage from './pages/MapPage.vue'
import HandbookPage from './pages/HandbookPage.vue'
import PlanPage from './pages/PlanPage.vue'
import ChecklistPage from './pages/ChecklistPage.vue'
import ProfilePage from './pages/ProfilePage.vue'
import QuizPage from './pages/QuizPage.vue'
import AboutPage from './pages/AboutPage.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomePage },
    { path: '/igra', component: GamePage },
    { path: '/karta', component: MapPage },
    { path: '/narachnik', component: HandbookPage },
    { path: '/plan', component: PlanPage },
    { path: '/proverka', component: ChecklistPage },
    { path: '/profil', component: ProfilePage },
    { path: '/test', component: QuizPage },
    { path: '/za-igrata', component: AboutPage }
  ],
  scrollBehavior: () => ({ top: 0 })
})

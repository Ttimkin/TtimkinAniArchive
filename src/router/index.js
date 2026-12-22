import { createRouter, createWebHistory } from 'vue-router'
import CatalogView from '../views/CatalogView.vue'
import OfferView from '../views/OfferView.vue'
import AnimeView from '../views/AnimeView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'catalog', component: CatalogView },
    { path: '/offer', name: 'offer', component: OfferView },
    { path: '/anime/:id', name: 'anime', component: AnimeView, props: true }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

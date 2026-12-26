import { createRouter, createWebHistory } from 'vue-router'
import CatalogView from '../views/CatalogView.vue'
import OfferView from '../views/OfferView.vue'
import AnimeView from '../views/AnimeView.vue'

const CATALOG_PATH_KEY = 'ttimkin-catalog-return-path'
const CATALOG_SCROLL_KEY = 'ttimkin-catalog-scroll'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    { path: '/', name: 'catalog', component: CatalogView },
    { path: '/offer', name: 'offer', component: OfferView },
    { path: '/anime/:id', name: 'anime', component: AnimeView, props: true }
  ],

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.name === 'catalog' && from.name === 'anime') {
      const scrollY = Number(
        sessionStorage.getItem(CATALOG_SCROLL_KEY) || 0
      )

      return {
        left: 0,
        top: scrollY
      }
    }

    return { left: 0, top: 0 }
  }
})

router.beforeEach((to, from) => {
  if (from.name === 'catalog' && to.name === 'anime') {
    sessionStorage.setItem(
      CATALOG_PATH_KEY,
      from.fullPath
    )

    sessionStorage.setItem(
      CATALOG_SCROLL_KEY,
      String(window.scrollY)
    )
  }

  if (
    from.name === 'anime' &&
    to.name === 'catalog' &&
    to.fullPath === '/'
  ) {
    const savedPath = sessionStorage.getItem(CATALOG_PATH_KEY)

    if (savedPath && savedPath !== '/') {
      return savedPath
    }
  }
})

export default router
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FilmDetailsView from '@/views/FilmDetailsView.vue'
import FavoritesView from '@/views/FavoritesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: `/film/:id`,
      name: 'aboutFilm',
      component: FilmDetailsView,
    },
    {
      path: "/favorites",
      name: "favorites",
      component: FavoritesView,
    }
  ],
})

export default router

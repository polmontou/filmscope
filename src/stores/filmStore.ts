import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import  { type Film } from '@/models'
import { useRouter } from 'vue-router'


export const useFilmStore = defineStore('films', () => {
  const loadedFilmsList = ref<Record<number, Film>>({})
  const favFilmsList = ref<Record<number, Film>>({})
  const detailedFilm = ref<Film>()
  const filmsListLength = computed(() => {
    return Object.keys(loadedFilmsList.value).length
  })
  const favFilmsListLength = computed(() => {
    return Object.keys(favFilmsList.value).length
  })

  function toggleFav(id: number) {
    if (!favFilmsList.value[id] && loadedFilmsList.value[id]) {
      favFilmsList.value[id] = loadedFilmsList.value[id]
    } else {
      delete favFilmsList.value[id]
    }
  }

  function showFilmDetails(film: Film) {
    const router = useRouter()
    detailedFilm.value = film
    router.push('/film/' + film.id)
  }

  return {
    filmsListLength,
    favFilmsListLength,
    loadedFilmsList,
    favFilmsList,
    detailedFilm,
    toggleFav,
    showFilmDetails,
  }
})

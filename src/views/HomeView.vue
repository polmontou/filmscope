<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import { getPopularFilm, searchFilms } from '@/services/tmdbService.ts'
import { useFilmStore } from '@/stores/filmStore.ts'
import FilmsFeed from '@/components/FilmsFeed.vue'

const filmStore = useFilmStore()
const searchQuery = ref('')

async function loadPopularFilms(): Promise<void> {
  filmStore.loadedFilmsList = await getPopularFilm()
}

watch(searchQuery, async (newQuery) => {
  if (newQuery) {
    filmStore.loadedFilmsList = await searchFilms(newQuery)
  } else {
    filmStore.loadedFilmsList = await getPopularFilm()
  }
})

function updateSearch(query: string): void {
  searchQuery.value = query;
}

onMounted(() => {
  loadPopularFilms()
})
</script>

<template>
  <SearchBar @search="updateSearch($event)" />
  <div v-if="filmStore.filmsListLength != 0">
    {{ filmStore.filmsListLength }} film{{ filmStore.filmsListLength == 1 ? '' : 's' }} trouvé{{
      filmStore.filmsListLength == 1 ? '' : 's'
    }}.
  <FilmsFeed />

  </div>
  <div v-else>{{ filmStore.filmsListLength }} film trouvé.</div>
</template>

<style scoped></style>

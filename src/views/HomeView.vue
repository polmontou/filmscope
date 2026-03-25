<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import FilmCard from '@/components/FilmCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import { loadedFilmsList, toggleFav } from '@/assets/filmsLibrary.ts'
import { getPopularFilm, searchFilms } from '@/services/tmdbService.ts'

const searchQuery = ref('')

async function loadPopularFilms(): Promise<void> {
  loadedFilmsList.value = await getPopularFilm()
}

async function onSearch(query: string): Promise<void> {
  if (!query) {
    loadedFilmsList.value = await getPopularFilm()
  } else {
    loadedFilmsList.value = await searchFilms(query)
  }
}

const filmsListLength = computed(() => {
  return Object.keys(loadedFilmsList.value).length;
})
onMounted(() => {
  loadPopularFilms()
})
</script>

<template>
  <SearchBar @search="onSearch($event)" />
  <div v-if="filmsListLength != 0">
    {{ filmsListLength }} film{{ filmsListLength == 1 ? '' : 's' }} trouvé{{
      filmsListLength == 1 ? '' : 's'
    }}.

    <FilmCard
      @toggleFav="toggleFav(id)"
      v-for="[id, film] in Object.entries(loadedFilmsList)"
      :key="id"
      :film="film"
    />
  </div>
  <div v-else>{{ filmsListLength }} film trouvé.</div>
</template>

<style scoped></style>

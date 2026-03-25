<script setup lang="ts">
import { detailedFilm, favFilmsList, toggleFav, type Film } from '@/assets/filmsLibrary.ts'
import { useRouter } from 'vue-router'
import FilmCard from '@/components/FilmCard.vue'
import { computed } from 'vue'

const router = useRouter();

const showFilmDetails = (film: Film) => {
  detailedFilm.value = film;
  router.push('/film/' + film.id);
}

const favFilmsListLength = computed(() => Object.keys(favFilmsList.value).length);
</script>

<template>
  <div v-if="favFilmsListLength > 0" class="fav-list">
    <FilmCard
      @showDetails="showFilmDetails($event)"
      @toggleFav="toggleFav(id)"
      v-for="[id, film] in favFilmsList"
      :key="id"
      :film="film"
    />
  </div>
</template>

<style scoped></style>

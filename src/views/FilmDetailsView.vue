<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useFilmStore } from '@/stores/filmStore.ts'


const filmStore = useFilmStore()
const route = useRoute()
const id = route.params.id as string

</script>

<template>
  <div v-if="filmStore.detailedFilm != undefined && filmStore.detailedFilm.id == parseInt(id)" class="film-container">
    <h1>{{ filmStore.detailedFilm.title }}</h1>
    <div>Année de parution : {{ filmStore.detailedFilm.release_date }}</div>
    <div>Note du public : ⭐ {{ filmStore.detailedFilm.vote_average }} / 10</div>
  </div>
  <div v-else class="nofilm-container">
    <h1>Ce film est introuvable</h1>
  </div>
</template>

<style scoped></style>

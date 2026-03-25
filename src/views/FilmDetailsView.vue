<script setup lang="ts">
import { useRoute } from 'vue-router'
import { detailedFilm } from '@/assets/filmsLibrary.ts'

const route = useRoute()
const id = route.params.id as string

</script>

<template>
  <div v-if="detailedFilm != undefined && detailedFilm.id == id" class="film-container">
    <h1>{{detailedFilm.title}}</h1>
    <div>Année de parution : {{detailedFilm.release_date}}</div>
    <div>Note du public : ⭐ {{detailedFilm.vote_average}} / 10</div>
  </div>
  <div v-else class="nofilm-container">
    <h1>Ce film est introuvable</h1>
  </div>
</template>

<style scoped></style>

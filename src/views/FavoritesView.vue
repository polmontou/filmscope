<script setup lang="ts">
import { computed } from 'vue'
import { useFilmStore } from '@/stores/filmStore.ts'
import FilmsFeed from '@/components/FilmsFeed.vue'

const filmStore = useFilmStore()

const favFilmsListLength = computed(() => Object.keys(filmStore.favFilmsList).length)
</script>

<template>
  <div v-if="favFilmsListLength > 0" class="fav-list">
    <FilmsFeed :favoriteView=true />
  </div>
</template>

<style scoped></style>

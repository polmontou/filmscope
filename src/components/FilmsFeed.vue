<script setup lang="ts">
import FilmCard from '@/components/FilmCard.vue'
import { useFilmStore } from '@/stores/filmStore.ts'
import { computed } from 'vue'

const filmStore = useFilmStore()
const props = defineProps({
  favoriteView: {
    type: Boolean,
    default: false,
  },
})

const filmsList = computed(() => {
  if (props.favoriteView) {
    return filmStore.favFilmsList
  }
  return filmStore.loadedFilmsList
})

</script>

<template>
  <div class="feed">
    <FilmCard
      @showDetails="filmStore.showFilmDetails(film)"
      @toggleFav="filmStore.toggleFav(film.id)"
      v-for="film in Object.values(filmsList)"
      :key="film.id"
      :film="film"
    />
  </div>
</template>

<style scoped>
.feed {
  display: flex;
  flex-wrap: wrap;
}
</style>

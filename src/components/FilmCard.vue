<script setup lang="ts">
import { useFilmStore } from '@/stores/filmStore.ts'
import { getPosterUrl } from '@/services/tmdbService.ts'
import { computed } from 'vue'
import type { Film } from '@/models'
const props = defineProps<{ film: Film }>()
const emits = defineEmits(['toggleFav', 'showDetails'])

const filmStore = useFilmStore()
const isFav = computed(() => !!filmStore.favFilmsList[props.film.id])

</script>

<template>
  <div class="card">
    <img
      v-if="film.poster_path != null"
      :src="getPosterUrl(300, film.poster_path)"
      :alt="film.title + '_illustration'"
    />
    <h1>{{ film.title }}</h1>
    <div>⭐ {{ film.vote_average }}/10</div>
    <button class="fav-btn" @click="emits('toggleFav')">{{ isFav ? '❤️' : '🤍' }}</button>
    <button class="details-btn" @click="emits('showDetails', film)">En savoir plus</button>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  border-radius: 0.3rem;
  background-color: bisque;
  transition:
    transform 0.3s ease 0.1s,
    scale 0.3s ease 0.1s;
  width: clamp(200px, 10%, 350px);
  padding: 1rem;
  margin: 0.5rem;
}
.card:hover {
  transform: translateY(-5px);
  scale: 1.05;
}
</style>

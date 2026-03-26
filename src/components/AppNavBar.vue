<script setup lang="ts">
  import { useFilmStore } from '@/stores/filmStore.ts'

  const filmStore = useFilmStore();
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/favorites">Mes favoris <span class="total-fav">{{filmStore.favFilmsListLength}}</span></RouterLink>
    <RouterLink to="/">Home</RouterLink>
  </nav>
</template>

<style scoped>
 .navbar {
   display: flex;
   flex-direction: row-reverse;
   background-color: cadetblue;
 }
 a {
   margin: 0.5rem;
 }
 .total-fav {
   background-color: #a0815f;
 }
</style>

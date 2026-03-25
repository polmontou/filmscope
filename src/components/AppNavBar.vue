<script setup lang="ts">
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/favorites">Mes favoris</RouterLink>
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
</style>

<script setup lang="ts">
import { ref } from 'vue'

const searchQuery = ref('');

const reset = () => {
  searchQuery.value = '';
  emits('search', '');
}

const emits = defineEmits(['search'])
</script>

<template>
  <div class="search-bar">
    <input
      v-model="searchQuery"
      placeholder="Rechercher un film"
      @input="emits('search', $event.target.value)"
    />
    <button class="reset-btn" @click="reset">✕</button>
  </div>
</template>

<style scoped></style>

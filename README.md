# 🎬 FilmScope — Guide technique

> Projet fil rouge de la formation **Introduction à Vue.js 3** (3 jours)
> Formation CDA — Concepteurs Développeurs d'Applications

---

## Table des matières

1. [Prérequis & installation](#1-prérequis--installation)
2. [Structure du projet](#2-structure-du-projet)
3. [Jour 1 — Fondamentaux Vue 3](#3-jour-1--fondamentaux-vue-3)
4. [Jour 2 — Composants & Vue Router](#4-jour-2--composants--vue-router)
5. [Jour 3 — Pinia & API TMDB](#5-jour-3--pinia--api-tmdb)
6. [Référence des concepts clés](#6-référence-des-concepts-clés)
7. [Ressources](#7-ressources)

---

## 1. Prérequis & installation

### Environnement requis

| Outil | Version minimale | Vérification |
|-------|-----------------|--------------|
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |
| VS Code | — | + extension **Volar** (Vue Language Features) |
| Chrome | — | + extension **Vue DevTools** |

### Créer le projet

```bash
# Créer le projet avec Vite
npm create vue@latest filmscope

# Options à sélectionner :
# ✔ Add Vue Router? → Yes
# ✔ Add Pinia? → Yes
# ✔ Add ESLint? → Yes
# Tout le reste → No (pour cette formation)

cd filmscope
npm install
npm run dev
```

> Le serveur de dev démarre sur `http://localhost:5173` avec **hot reload** automatique.

### Variables d'environnement (TMDB)

Créer un fichier `.env` à la racine du projet :

```env
VITE_TMDB_API_KEY=votre_cle_api_ici
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_URL=https://image.tmdb.org/t/p/w500
```

> 🔑 Obtenir une clé gratuite : [themoviedb.org](https://www.themoviedb.org/settings/api)  
> ⚠️ Ne jamais committer `.env` — il est dans `.gitignore` par défaut.

---

## 2. Structure du projet

```
filmscope/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/              # CSS global, images statiques
│   ├── components/          # Composants réutilisables
│   │   ├── FilmCard.vue
│   │   ├── SearchBar.vue
│   │   └── AppNavbar.vue
│   ├── views/               # Vues associées aux routes
│   │   ├── HomeView.vue
│   │   ├── FilmDetailView.vue
│   │   └── FavoritesView.vue
│   ├── router/
│   │   └── index.js         # Configuration Vue Router
│   ├── stores/
│   │   └── favoriteStore.js # Store Pinia des favoris
│   ├── services/
│   │   └── tmdbService.js   # Appels API TMDB centralisés
│   ├── App.vue              # Composant racine
│   └── main.js              # Point d'entrée
├── .env                     # Variables d'environnement (non commité)
├── .env.example             # Modèle à partager
├── vite.config.js
└── package.json
```

---

## 3. Jour 1 — Fondamentaux Vue 3

### 3.1 Anatomie d'un composant Vue

Tout fichier `.vue` est composé de trois blocs :

```vue
<template>
  <!-- HTML de l'UI — un seul élément racine recommandé -->
  <div class="film-app">
    <h1>{{ titre }}</h1>
  </div>
</template>

<script setup>
// Composition API — la logique du composant
import { ref } from 'vue'

const titre = ref('FilmScope')
</script>

<style scoped>
/* CSS isolé à ce composant uniquement */
.film-app {
  font-family: Arial, sans-serif;
}
</style>
```

> **`scoped`** : le CSS ne s'applique qu'à ce composant. Sans `scoped`, il est global.

### 3.2 La réactivité avec `ref()` et `computed()`

```vue
<script setup>
import { ref, computed } from 'vue'

// ref() : valeur primitive réactive
// Accès dans <script> : .value obligatoire
// Accès dans <template> : automatiquement déballé (pas de .value)
const searchQuery = ref('')

// Données mock pour le Jour 1
const allFilms = ref([
  { id: 1, title: 'Dune', year: 2021, rating: 7.8 },
  { id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3 },
  { id: 3, title: 'Interstellar', year: 2014, rating: 8.6 },
  { id: 4, title: 'The Batman', year: 2022, rating: 7.8 },
])

// computed() : valeur dérivée, recalculée automatiquement
// quand ses dépendances changent (ici : searchQuery, allFilms)
const filteredFilms = computed(() => {
  if (!searchQuery.value) return allFilms.value
  return allFilms.value.filter(film =>
    film.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// Getter en lecture seule par défaut
// Setter possible avec { get, set } — avancé
</script>
```

### 3.3 Les directives essentielles

```vue
<template>
  <!-- v-model : liaison bidirectionnelle (two-way binding) -->
  <input v-model="searchQuery" placeholder="Rechercher un film..." />

  <!-- Résultat de computed() — mis à jour automatiquement -->
  <p>{{ filteredFilms.length }} film(s) trouvé(s)</p>

  <!-- v-if / v-else : rendu conditionnel -->
  <div v-if="filteredFilms.length === 0">
    Aucun résultat pour "{{ searchQuery }}"
  </div>

  <!-- v-for : rendu de liste — :key OBLIGATOIRE -->
  <div v-for="film in filteredFilms" :key="film.id">

    <!-- v-bind (:) : lier une expression JS à un attribut HTML -->
    <img :src="film.poster" :alt="film.title" />

    <!-- v-on (@) : écouter un événement DOM -->
    <button @click="handleClick(film)">Voir</button>

    <!-- Syntaxe avec modificateur -->
    <form @submit.prevent="handleSubmit">...</form>
  </div>
</template>
```

> 💡 **Raccourcis** : `v-bind:src` → `:src` | `v-on:click` → `@click`

### 3.4 `App.vue` — État final Jour 1

```vue
<template>
  <div class="app">
    <header>
      <h1>🎬 FilmScope</h1>
      <input
        v-model="searchQuery"
        placeholder="Rechercher un film..."
        class="search-input"
      />
    </header>

    <main>
      <p class="count">{{ filteredFilms.length }} film(s)</p>

      <div v-if="filteredFilms.length === 0" class="empty">
        Aucun résultat pour "{{ searchQuery }}"
      </div>

      <div v-else class="film-grid">
        <div
          v-for="film in filteredFilms"
          :key="film.id"
          class="film-item"
        >
          <h3>{{ film.title }}</h3>
          <p>{{ film.year }} — ⭐ {{ film.rating }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')

const allFilms = ref([
  { id: 1, title: 'Dune', year: 2021, rating: 7.8 },
  { id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3 },
  { id: 3, title: 'Interstellar', year: 2014, rating: 8.6 },
  { id: 4, title: 'The Batman', year: 2022, rating: 7.8 },
])

const filteredFilms = computed(() =>
  allFilms.value.filter(film =>
    film.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
)
</script>
```

---

## 4. Jour 2 — Composants & Vue Router

### 4.1 Composant `FilmCard.vue`

```vue
<!-- src/components/FilmCard.vue -->
<template>
  <div class="film-card" @click="goToDetail">
    <img
      :src="posterUrl"
      :alt="film.title"
      class="film-poster"
    />
    <div class="film-info">
      <h3>{{ film.title }}</h3>
      <p>{{ film.release_date?.slice(0, 4) }} — ⭐ {{ film.vote_average?.toFixed(1) }}</p>
    </div>

    <!-- Bouton favoris — stoppe la propagation du clic -->
    <button
      class="fav-btn"
      :class="{ active: isFav }"
      @click.stop="toggleFavorite"
    >
      {{ isFav ? '❤️' : '🤍' }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

// defineProps : déclare les props attendues du parent
// Le parent passe : <FilmCard :film="filmObject" />
const props = defineProps({
  film: {
    type: Object,
    required: true
  },
  isFav: {
    type: Boolean,
    default: false
  }
})

// defineEmits : déclare les événements que ce composant peut émettre
const emit = defineEmits(['toggle-favorite'])

const router = useRouter()

function goToDetail() {
  router.push(`/film/${props.film.id}`)
}

function toggleFavorite() {
  // Émettre un événement vers le parent avec le film en payload
  emit('toggle-favorite', props.film)
}
</script>
```

### 4.2 Composant `SearchBar.vue`

```vue
<!-- src/components/SearchBar.vue -->
<template>
  <div class="search-bar">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      placeholder="Rechercher un film..."
      type="search"
    />
    <button @click="$emit('update:modelValue', '')">✕</button>
  </div>
</template>

<script setup>
// Pattern v-model personnalisé sur un composant
// Le parent peut écrire : <SearchBar v-model="query" />
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>
```

> 💡 **`v-model` sur composant** : émet `update:modelValue` et reçoit `modelValue` en prop.  
> Le parent écrit simplement `<SearchBar v-model="searchQuery" />`

### 4.3 Configuration Vue Router

```js
// src/router/index.js
import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import FilmDetailView from '@/views/FilmDetailView.vue'
import FavoritesView from '@/views/FavoritesView.vue'

const router = createRouter({
  // createWebHashHistory : URLs en #/... — fonctionne sans config serveur
  // createWebHistory : URLs propres — nécessite config serveur (production)
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/film/:id',   // :id = paramètre dynamique
      name: 'film-detail',
      component: FilmDetailView
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: FavoritesView
    }
  ]
})

export default router
```

```js
// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
```

### 4.4 Vue `FilmDetailView.vue`

```vue
<!-- src/views/FilmDetailView.vue -->
<template>
  <div class="film-detail">
    <button @click="router.back()">← Retour</button>

    <div v-if="film">
      <h1>{{ film.title }}</h1>
      <p>{{ film.overview }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// useRoute() : accès aux infos de la route courante (params, query...)
const route = useRoute()
// useRouter() : navigation programmatique
const router = useRouter()

const film = ref(null)

onMounted(() => {
  // route.params.id contient la valeur du :id dans l'URL
  const id = Number(route.params.id)
  // Jour 2 : chercher dans les données mock
  // Jour 3 : remplacer par un appel API
  film.value = allFilms.find(f => f.id === id) ?? null
})
</script>
```

### 4.5 Navbar avec `RouterLink`

```vue
<!-- src/components/AppNavbar.vue -->
<template>
  <nav class="navbar">
    <RouterLink to="/">🎬 FilmScope</RouterLink>
    <RouterLink to="/favorites">❤️ Favoris</RouterLink>
  </nav>
</template>

<!-- RouterLink ajoute automatiquement la classe .router-link-active
     sur le lien correspondant à la route courante -->

<style scoped>
.router-link-active {
  font-weight: bold;
  border-bottom: 2px solid currentColor;
}
</style>
```

---

## 5. Jour 3 — Pinia & API TMDB

### 5.1 Store Pinia des favoris

```js
// src/stores/favoriteStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Convention de nommage : useXxxStore
export const useFavoriteStore = defineStore('favorites', () => {
  // STATE : données réactives du store
  const favorites = ref([])

  // GETTERS : données dérivées (équivalent computed)
  const favoriteCount = computed(() => favorites.value.length)

  function isFavorite(filmId) {
    return favorites.value.some(f => f.id === filmId)
  }

  // ACTIONS : fonctions qui modifient le state
  function addFavorite(film) {
    if (!isFavorite(film.id)) {
      favorites.value.push(film)
      _persist()
    }
  }

  function removeFavorite(filmId) {
    favorites.value = favorites.value.filter(f => f.id !== filmId)
    _persist()
  }

  function toggleFavorite(film) {
    isFavorite(film.id) ? removeFavorite(film.id) : addFavorite(film)
  }

  // Persistance localStorage (bonus)
  function initStore() {
    const saved = localStorage.getItem('filmscope-favorites')
    if (saved) favorites.value = JSON.parse(saved)
  }

  function _persist() {
    localStorage.setItem('filmscope-favorites', JSON.stringify(favorites.value))
  }

  return { favorites, favoriteCount, isFavorite, addFavorite, removeFavorite, toggleFavorite, initStore }
})
```

### 5.2 Utilisation du store dans un composant

```vue
<script setup>
import { useFavoriteStore } from '@/stores/favoriteStore'

// Instancier le store — c'est un singleton réactif
const favoriteStore = useFavoriteStore()

// Lire l'état (réactif — se met à jour automatiquement dans le template)
// favoriteStore.favorites
// favoriteStore.favoriteCount
// favoriteStore.isFavorite(film.id)

// Appeler une action
function handleToggle(film) {
  favoriteStore.toggleFavorite(film)
}
</script>

<template>
  <FilmCard
    v-for="film in films"
    :key="film.id"
    :film="film"
    :is-fav="favoriteStore.isFavorite(film.id)"
    @toggle-favorite="handleToggle"
  />
</template>
```

> ⚠️ **Ne jamais destructurer le store** : `const { favorites } = store` perd la réactivité.  
> Utiliser `storeToRefs()` si besoin : `const { favorites } = storeToRefs(store)`

### 5.3 Service API TMDB

```js
// src/services/tmdbService.js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'fr-FR'
  }
})

export async function getPopularFilms(page = 1) {
  const { data } = await api.get('/movie/popular', { params: { page } })
  return data.results  // tableau de films
}

export async function searchFilms(query) {
  if (!query.trim()) return []
  const { data } = await api.get('/search/movie', { params: { query } })
  return data.results
}

export async function getFilmDetail(id) {
  const { data } = await api.get(`/movie/${id}`)
  return data
}

// Construire l'URL d'une affiche
export function getPosterUrl(posterPath, size = 'w500') {
  if (!posterPath) return '/placeholder-poster.png'
  return `${import.meta.env.VITE_TMDB_IMAGE_URL.replace('w500', size)}${posterPath}`
}
```

### 5.4 Pattern asynchrone complet dans une vue

```vue
<!-- src/views/HomeView.vue -->
<template>
  <div>
    <SearchBar v-model="searchQuery" />

    <!-- État de chargement -->
    <div v-if="isLoading" class="loading">Chargement...</div>

    <!-- État d'erreur -->
    <div v-else-if="error" class="error">
      Erreur : {{ error.message }}
      <button @click="loadFilms">Réessayer</button>
    </div>

    <!-- Données chargées -->
    <div v-else class="film-grid">
      <FilmCard
        v-for="film in displayedFilms"
        :key="film.id"
        :film="film"
        :is-fav="favoriteStore.isFavorite(film.id)"
        @toggle-favorite="favoriteStore.toggleFavorite"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import FilmCard from '@/components/FilmCard.vue'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { getPopularFilms, searchFilms } from '@/services/tmdbService'

const favoriteStore = useFavoriteStore()

const searchQuery = ref('')
const popularFilms = ref([])
const searchResults = ref([])
const isLoading = ref(false)
const error = ref(null)

// Afficher les résultats de recherche ou les films populaires
const displayedFilms = computed(() =>
  searchQuery.value ? searchResults.value : popularFilms.value
)

async function loadFilms() {
  isLoading.value = true
  error.value = null
  try {
    popularFilms.value = await getPopularFilms()
  } catch (e) {
    error.value = e
  } finally {
    // finally s'exécute toujours, même en cas d'erreur
    isLoading.value = false
  }
}

// watch : réagit aux changements de searchQuery
// { debounce n'est pas natif — utiliser setTimeout ou une lib }
watch(searchQuery, async (newQuery) => {
  if (!newQuery) {
    searchResults.value = []
    return
  }
  isLoading.value = true
  try {
    searchResults.value = await searchFilms(newQuery)
  } finally {
    isLoading.value = false
  }
})

// onMounted : chargement initial au montage du composant
onMounted(() => {
  loadFilms()
  favoriteStore.initStore()
})
</script>
```

---

## 6. Référence des concepts clés

### Directives — Tableau récapitulatif

| Directive | Rôle | Exemple |
|-----------|------|---------|
| `{{ }}` | Interpolation | `{{ film.title }}` |
| `v-bind` / `:` | Attribut dynamique | `:src="url"` |
| `v-on` / `@` | Événement DOM | `@click="handleClick"` |
| `v-model` | Liaison bidirectionnelle | `v-model="query"` |
| `v-if` / `v-else` | Rendu conditionnel | `v-if="isLoading"` |
| `v-show` | Visibilité CSS | `v-show="isOpen"` |
| `v-for` | Rendu de liste | `v-for="film in films" :key="film.id"` |

> **`v-if` vs `v-show`** : `v-if` supprime/crée l'élément du DOM. `v-show` bascule `display: none`. Préférer `v-show` pour des toggles fréquents.

### Composition API — Fonctions essentielles

| Fonction | Rôle | À retenir |
|----------|------|-----------|
| `ref(val)` | Valeur réactive | Accès via `.value` dans `<script>` |
| `reactive(obj)` | Objet réactif profond | Pas de `.value` |
| `computed(fn)` | Valeur dérivée | Lecture seule par défaut |
| `watch(source, fn)` | Observateur | Déclenché sur changement |
| `watchEffect(fn)` | Observateur auto | Détecte ses dépendances |
| `onMounted(fn)` | Hook montage | Appels API initiaux |
| `onUnmounted(fn)` | Hook démontage | Nettoyage (timers, events) |

### Communication entre composants

```
Parent → Enfant : props (:film="filmObject")
Enfant → Parent : events ($emit('toggle-favorite', film))
Partout         : Pinia store (useXxxStore())
```

---

## 7. Ressources

| Ressource | URL |
|-----------|-----|
| Vue 3 Guide | https://vuejs.org/guide/introduction |
| Vue Router 4 | https://router.vuejs.org |
| Pinia | https://pinia.vuejs.org |
| Vite | https://vitejs.dev/guide |
| TMDB API | https://developer.themoviedb.org/docs |
| Vue Playground | https://play.vuejs.org |
| Axios | https://axios-http.com/docs/intro |

---

*Formation CDA — Introduction Vue.js 3 jours | Projet FilmScope*
import { ref } from 'vue'

export const favFilmsList = ref<Record<number, Film>>({});
export const loadedFilmsList = ref<Record<number, Film>>({});
export const detailedFilm = ref<Film>();

export interface Film {
  adult: boolean
  backdrop_path: string | null
  genre_ids: number[]
  id: number
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string | null
  release_date: string
  title: string
  video: boolean
  vote_average: number
  vote_count: number
}


export const toggleFav = (id: number) => {
  if (!favFilmsList.value[id]) {
    favFilmsList.value[id] = loadedFilmsList.value[id];
  } else {
    delete favFilmsList.value[id];
  }
}

export interface TMDBResponse {
  page: number
  results: Film[]
  total_pages: number
  total_results: number
}

export function toRecord(apiFilms: Film[]): Record<number, Film> {
  let results: Record<number, Film> = {};
  for (const film of apiFilms) {
    results[film.id] = film;
  }
  return results;
}


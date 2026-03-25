import axios, { type AxiosInstance } from 'axios'
import { type TMDBResponse, toRecord } from '@/assets/filmsLibrary.ts'

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'fr-FR'
  }
});

export async function getPopularFilm(page: number = 1){
  const { data } = await api.get<TMDBResponse>('/movie/popular', {
    params: {
      page: page,
      language: "fr-FR"
    },
  });
  if (data.results.length > 0) {
    return toRecord(data.results);
  }
  return {};
}

export async function searchFilms(query: string) {
  if (!query.trim()) return []
  const { data } = await api.get<TMDBResponse>('/search/movie', { params: { query } })

  if (data.results.length > 0) {
    return toRecord(data.results);
  }
  return {};
}

export function getPosterUrl(size: number = 500, posterPath: string){
  return `${import.meta.env.VITE_TMDB_IMAGE_URL}/w${size}/${posterPath}`;
}

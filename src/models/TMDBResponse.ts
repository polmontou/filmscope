import type { Film } from '@/models/Film.ts'

export interface TMDBResponse {
  page: number
  results: Film[]
  total_pages: number
  total_results: number
}

export function toRecord(apiFilms: Film[]): Record<number, Film> {
  const results: Record<number, Film> = {}
  for (const film of apiFilms) {
    results[film.id] = film
  }
  return results
}

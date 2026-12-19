import { buildQuery } from '../utils/buildQuery.js'

const BASE_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters({ name, status, page } = {}) {
  const url = `${BASE_URL}${buildQuery({ name, status, page })}`
  const response = await fetch(url)

  if (response.status === 404) { 
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    }
  }

  if (!response.ok) {
    throw new Error('Не вдалося завантажити персонажів')
  }

  return response.json()
}

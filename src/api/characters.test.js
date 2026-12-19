import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchCharacters } from './characters.js'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
}) 

describe('fetchCharacters', () => {
  it('returns characters and calls fetch with the expected URL', async () => {
    const payload = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez' }],
    }

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(payload),
      }),
    )

    const data = await fetchCharacters({
      name: 'rick',
      status: 'alive',
      page: 2,
    })

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=rick&status=alive&page=2',
    )
    expect(data).toEqual(payload)
  })

  it('returns an empty list when the API responds with 404', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        json: vi.fn(),
      }),
    )

    await expect(fetchCharacters({ name: 'unknown-hero' })).resolves.toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    })
  })

  it('throws an error when the API responds with 500', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: vi.fn(),
      }),
    )

    await expect(fetchCharacters()).rejects.toThrow(
      'Не вдалося завантажити персонажів',
    )
  })

  it('rethrows a network error when fetch rejects', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Network error')),
    )

    await expect(fetchCharacters()).rejects.toThrow('Network error')
  })
})

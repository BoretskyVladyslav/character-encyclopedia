import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App.jsx'
import { fetchCharacters } from '../api/characters.js'

vi.mock('../api/characters.js', () => ({
  fetchCharacters: vi.fn(),
}))

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
}

const morty = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
}

function createResponse(results, pages = 1) {
  return {
    info: {
      count: results.length,
      pages,
      next: pages > 1 ? 'next' : null,
      prev: null,
    },
    results,
  }
}

beforeEach(() => {
  fetchCharacters.mockReset()
  fetchCharacters.mockResolvedValue(createResponse([rick, morty], 2))
})

describe('App', () => {
  it('shows a loading indicator and then character cards', async () => {
    let resolveRequest
    fetchCharacters.mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve
      }),
    )

    render(<App />)

    expect(screen.getByRole('status')).toHaveTextContent('Завантаження...')

    resolveRequest(createResponse([rick, morty], 2))

    const cards = await screen.findAllByRole('article')
    expect(cards).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument()
  })

  it('searches by name after typing and clicking Знайти', async () => {
    const user = userEvent.setup()
    render(<App />)

    await screen.findAllByRole('article')
    await user.type(screen.getByRole('searchbox', { name: "Ім'я" }), 'rick')
    await user.click(screen.getByRole('button', { name: 'Знайти' }))

    expect(fetchCharacters).toHaveBeenCalledWith({
      name: 'rick',
      status: '',
      page: 1,
    })
  })

  it('updates the list when the status filter changes', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockResolvedValueOnce(createResponse([rick, morty], 2))
      .mockResolvedValueOnce(
        createResponse(
          [
            {
              id: 4,
              name: 'Alien Rick',
              status: 'Dead',
              species: 'Alien',
              image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
            },
          ],
          1,
        ),
      )

    render(<App />)

    await screen.findAllByRole('article')
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Статус' }),
      'dead',
    )

    expect(
      await screen.findByRole('heading', { name: 'Alien Rick' }),
    ).toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenLastCalledWith({
      name: '',
      status: 'dead',
      page: 1,
    })
  })

  it('disables Назад on the first page and loads the next page', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockResolvedValueOnce(createResponse([rick], 2))
      .mockResolvedValueOnce(createResponse([morty], 2))

    render(<App />)

    await screen.findByRole('heading', { name: 'Rick Sanchez' })
    expect(screen.getByRole('button', { name: 'Назад' })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Вперед' }))

    expect(
      await screen.findByRole('heading', { name: 'Morty Smith' }),
    ).toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenLastCalledWith({
      name: '',
      status: '',
      page: 2,
    })
  })

  it('shows Нічого не знайдено when the result list is empty', async () => {
    fetchCharacters.mockResolvedValue(createResponse([], 0))

    render(<App />)

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument()
  })

  it('shows an alert on network error and retries the request', async () => {
    const user = userEvent.setup()
    fetchCharacters
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(createResponse([rick], 1))

    render(<App />)

    expect(await screen.findByRole('alert')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Повторити' }))

    expect(
      await screen.findByRole('heading', { name: 'Rick Sanchez' }),
    ).toBeInTheDocument()
    expect(fetchCharacters).toHaveBeenCalledTimes(2)
  })
})

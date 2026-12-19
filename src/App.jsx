import { useEffect, useState } from 'react'
import { fetchCharacters } from './api/characters.js'
import CharacterList from './components/CharacterList.jsx'
import Pagination from './components/Pagination.jsx'
import SearchBar from './components/SearchBar.jsx'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [results, setResults] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function loadCharacters() {
      setIsLoading(true)
      setError(false)

      try {
        const data = await fetchCharacters({ name, status, page })

        if (!cancelled) {
          setResults(data.results)
          setTotalPages(data.info.pages)
        }
      } catch {
        if (!cancelled) {
          setResults([])
          setTotalPages(0)
          setError(true)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadCharacters()

    return () => {
      cancelled = true
    }
  }, [name, status, page, reloadKey])

  function handleSearch(nextFilters) {
    setName(nextFilters.name)
    setStatus(nextFilters.status)
    setPage(1)
  }

  function handleRetry() {
    setReloadKey((current) => current + 1)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Енциклопедія персонажів</h1>
      </header>

      <SearchBar status={status} onSearch={handleSearch} />

      {isLoading ? <p role="status">Завантаження...</p> : null}

      {!isLoading && error ? (
        <div className="error-box" role="alert">
          <p>Не вдалося завантажити персонажів</p>
          <button type="button" onClick={handleRetry}>
            Повторити
          </button>
        </div>
      ) : null}

      {!isLoading && !error ? <CharacterList results={results} /> : null}

      {!isLoading && !error && totalPages > 0 ? (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      ) : null}
    </div>
  )
}

export default App

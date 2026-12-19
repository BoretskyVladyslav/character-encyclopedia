import { useState } from 'react'

function SearchBar({ status, onSearch }) {
  const [name, setName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSearch({ name, status })
  }

  function handleStatusChange(event) {
    onSearch({ name, status: event.target.value })
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-field">
        <label htmlFor="character-name">Ім'я</label>
        <input
          id="character-name"
          type="search"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="search-field">
        <label htmlFor="character-status">Статус</label>
        <select
          id="character-status"
          value={status}
          onChange={handleStatusChange}
        >
          <option value="">Усі</option>
          <option value="alive">Живі</option>
          <option value="dead">Мертві</option>
          <option value="unknown">Невідомо</option>
        </select>
      </div>

      <button type="submit">Знайти</button>
    </form>
  )
}

export default SearchBar

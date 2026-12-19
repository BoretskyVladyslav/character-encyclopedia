import CharacterCard from './CharacterCard.jsx'

function CharacterList({ results }) {
  if (results.length === 0) {
    return <p className="empty-message">Нічого не знайдено</p>
  }

  return (
    <ul className="character-list"> 
      {results.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} />
        </li>
      ))}
    </ul>
  )
}

export default CharacterList

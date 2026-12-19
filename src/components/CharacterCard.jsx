import { formatStatus } from '../utils/formatStatus.js'

function CharacterCard({ character }) {
  return (
    <article className="character-card">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>{formatStatus(character.status)}</p>
      <p>{character.species}</p>
    </article>
  )
}

export default CharacterCard

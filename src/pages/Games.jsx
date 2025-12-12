import { useState, useEffect } from 'react'
import { getGames } from '../services/games.js'
import { Link } from 'react-router-dom'

const Games = ({ user, member }) => {
  const [games, setGames] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadGames()
  }, [])

  const loadGames = async () => {
    try {
      const data = await getGames()
      setGames(data)
    } catch (error) {
      console.error('Error loading games:', error)
    }
  }

  const handleSearch = async (e) => {
    const term = e.target.value
    setSearchTerm(term)
    try {
      const data = await getGames(term)
      setGames(data)
    } catch (error) {
      console.error('Search error:', error)
    }
  }

  return (
    <div className="games">
      <h1>Browse Games</h1>
      
      <input
        type="text"
        placeholder="Search games..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />
      
      <div className="games-grid">
        {games.map(game => (
          <div key={game.id} className="game-card">
            <h3>{game.name}</h3>
            <p>{game.description}</p>
            <p>Players: {game.min_players}-{game.max_players}</p>
            <p>Time: {game.playing_time} min</p>
            <p>Difficulty: {game.difficulty}/5</p>
            <Link to={`/games/${game.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Games
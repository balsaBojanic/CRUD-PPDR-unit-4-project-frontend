import { useState, useEffect } from 'react'
import { getGameCopies } from '../services/games.js'
import { createReservation } from '../services/reservations.js'
import { getCurrentLocation } from '../utils/location.js'

const SearchGames = ({ user, member }) => {
  const [games, setGames] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [radius, setRadius] = useState(10)
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      getCurrentLocation().then(loc => setLocation(loc))
    }
  }, [user])

  const handleSearch = async () => {
    setLoading(true)
    try {
      if (location) {
        const gameCopies = await getGameCopies(location.lat, location.lng, radius)
        setGames(gameCopies)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReserve = async (gameCopyId) => {
    try {
      await createReservation(gameCopyId)
      alert('Reservation requested! The owner will be notified.')
    } catch (error) {
      alert('Error creating reservation')
    }
  }

  if (!user) return <div>Please log in to search games</div>

  return (
    <div className="search-games">
      <h1>Find Games Near You</h1>
      
      <div className="search-filters">
        <input
          type="number"
          placeholder="Radius (km)"
          value={radius}
          onChange={(e) => setRadius(e.target.value)}
          min="1"
          max="50"
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="games-grid">
        {games.map(gameCopy => (
          <div key={gameCopy.id} className="game-card">
            <h3>{gameCopy.game.name}</h3>
            <p>Owner: {gameCopy.owner.display_name}</p>
            <p>Condition: {gameCopy.condition}</p>
            <p>Status: {gameCopy.status}</p>
            <button onClick={() => handleReserve(gameCopy.id)}>
              Reserve
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SearchGames
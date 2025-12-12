import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getGames, getGameCopies } from '../services/games.js'
import { createReservation } from '../services/reservations.js'
import { getCurrentLocation } from '../utils/location.js'

const GameDetail = ({ user, member }) => {
  const { id } = useParams()
  const [game, setGame] = useState(null)
  const [copies, setCopies] = useState([])
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadGameDetails()
  }, [id])

  const loadGameDetails = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const gamesData = await getGames()
      const currentGame = gamesData.find(g => g.id == id)
      
      if (!currentGame) {
        setError('Game not found')
        setLoading(false)
        return
      }
      
      setGame(currentGame)
      
      if (user) {
        try {
          const loc = await getCurrentLocation()
          setLocation(loc)
          
          const gameCopies = await getGameCopies(loc.lat, loc.lng, 25)
          const filteredCopies = gameCopies.filter(copy => copy.game.id == id)
          setCopies(filteredCopies)
        } catch (locationError) {
          console.warn('Location access denied, showing all copies')
          const allCopies = await getGameCopies()
          const filteredCopies = allCopies.filter(copy => copy.game.id == id)
          setCopies(filteredCopies)
        }
      }
    } catch (error) {
      console.error('Error loading game details:', error)
      setError('Failed to load game details')
    } finally {
      setLoading(false)
    }
  }

  const handleReserve = async (gameCopyId) => {
    try {
      await createReservation(gameCopyId)
      alert('Reservation requested!')
      loadGameDetails()
    } catch (error) {
      alert('Error creating reservation')
    }
  }

  if (loading) return <div className="loading">Loading game details...</div>
  if (error) return <div className="error">{error}</div>
  if (!game) return <div className="error">Game not found</div>

  return (
    <div className="game-detail">
      <h1>{game.name}</h1>
      <p>{game.description}</p>
      <p>Category: {game.category.name}</p>
      <p>Players: {game.min_players}-{game.max_players}</p>
      <p>Playing Time: {game.playing_time} minutes</p>
      <p>Difficulty: {game.difficulty}/5</p>
      
      <h2>Available Copies Near You</h2>
      {copies.length === 0 ? (
        <p>No copies available near you</p>
      ) : (
        <div className="copies-list">
          {copies.map(copy => (
            <div key={copy.id} className="copy-card">
              <p>Owner: {copy.owner.display_name}</p>
              <p>Condition: {copy.condition}</p>
              <p>Status: {copy.status}</p>
              {copy.status === 'available' && user && copy.owner.user !== user.id && (
                <button onClick={() => handleReserve(copy.id)}>Reserve</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default GameDetail
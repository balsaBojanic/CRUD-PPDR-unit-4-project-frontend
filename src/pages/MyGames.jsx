import { useState, useEffect } from 'react'
import { getMyGameCopies, createGameCopy, updateGameCopy, deleteGameCopy } from '../services/games.js'
import { Link } from 'react-router-dom'

const MyGames = ({ user, member }) => {
  const [games, setGames] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    game: '',
    condition: '',
    notes: '',
    status: 'available'
  })

  useEffect(() => {
    if (user) {
      loadGames()
    }
  }, [user])

  const loadGames = async () => {
    try {
      const data = await getMyGameCopies()
      setGames(data)
    } catch (error) {
      console.error('Error loading games:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createGameCopy(formData)
      setFormData({ game: '', condition: '', notes: '', status: 'available' })
      setShowForm(false)
      loadGames()
    } catch (error) {
      alert('Error adding game')
    }
  }

  const handleStatusChange = async (gameId, newStatus) => {
    try {
      await updateGameCopy(gameId, { status: newStatus })
      loadGames()
    } catch (error) {
      alert('Error updating status')
    }
  }

  const handleDelete = async (gameId) => {
    if (window.confirm('Are you sure you want to delete this game?')) {
      try {
        await deleteGameCopy(gameId)
        loadGames()
      } catch (error) {
        alert('Error deleting game')
      }
    }
  }

  if (!user) return <div>Please log in to view your games</div>

  return (
    <div className="my-games">
      <h1>My Game Collection</h1>
      
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Game'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="add-game-form">
          <input
            type="text"
            placeholder="Game ID"
            value={formData.game}
            onChange={(e) => setFormData({...formData, game: e.target.value})}
            required
          />
          <textarea
            placeholder="Condition description"
            value={formData.condition}
            onChange={(e) => setFormData({...formData, condition: e.target.value})}
            required
          />
          <textarea
            placeholder="Notes (optional)"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          />
          <select
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
          >
            <option value="available">Available</option>
            <option value="hidden">Hidden</option>
          </select>
          <button type="submit">Add Game</button>
        </form>
      )}

      <div className="games-list">
        {games.map(game => (
          <div key={game.id} className="game-item">
            <h3>{game.game.name}</h3>
            <p>Status: {game.status}</p>
            <p>Condition: {game.condition}</p>
            
            <div className="game-actions">
              <select 
                value={game.status} 
                onChange={(e) => handleStatusChange(game.id, e.target.value)}
              >
                <option value="available">Available</option>
                <option value="lent">Lent</option>
                <option value="hidden">Hidden</option>
              </select>
              
              <Link to={`/edit-game/${game.id}`}>Edit</Link>
              <button onClick={() => handleDelete(game.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyGames
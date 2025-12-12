import { useState, useEffect } from 'react'
import { createGameCopy, getGames } from '../services/games.js'
import { useNavigate } from 'react-router-dom'

const AddGame = ({ user, member }) => {
  const navigate = useNavigate()
  const [games, setGames] = useState([])
  const [formData, setFormData] = useState({
    game: '',
    condition: '',
    notes: '',
    status: 'available'
  })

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

  const handleSubmit = async (e) => {
    e.preventDefault()
     console.log('Form data being sent:', formData) 
    if (!formData.game) {
      alert('Please select a game')
      return
    }
    
    try {
      await createGameCopy(formData)
      navigate('/my-games')
    } catch (error) {
      console.error('Error creating game copy:', error)
      alert('Error adding game')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!user) return <div>Please log in to add games</div>

  return (
    <div className="add-game">
      <h1>Add Game to My Collection</h1>
      
      <form onSubmit={handleSubmit}>
        <select
          name="game"
          value={formData.game}
          onChange={handleChange}
          required
        >
          <option value="">Select a Game</option>
          {games.map(game => (
            <option key={game.id} value={game.id}>{game.name}</option>
          ))}
        </select>
        
        <textarea
          name="condition"
          placeholder="Condition Description"
          value={formData.condition}
          onChange={handleChange}
          required
        />
        
        <textarea
          name="notes"
          placeholder="Additional Notes"
          value={formData.notes}
          onChange={handleChange}
        />
        
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="available">Available</option>
          <option value="hidden">Hidden</option>
        </select>
        
        <button type="submit">Add Game</button>
      </form>
    </div>
  )
}

export default AddGame
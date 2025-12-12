import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getGameCopy, updateGameCopy } from '../services/games.js'

const EditGame = ({ user, member }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    condition: '',
    notes: '',
    status: 'available'
  })

  useEffect(() => {
    loadGame()
  }, [])

  const loadGame = async () => {
    try {
      const data = await getGameCopy(id)
      setFormData({
        condition: data.condition,
        notes: data.notes,
        status: data.status
      })
    } catch (error) {
      console.error('Error loading game:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateGameCopy(id, formData)
      navigate('/my-games')
    } catch (error) {
      alert('Error updating game')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!user) return <div>Please log in to edit games</div>

  return (
    <div className="edit-game">
      <h1>Edit Game</h1>
      
      <form onSubmit={handleSubmit}>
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
        
        <button type="submit">Save Changes</button>
      </form>
    </div>
  )
}

export default EditGame
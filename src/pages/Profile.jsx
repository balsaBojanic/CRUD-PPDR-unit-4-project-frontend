import { useState, useEffect } from 'react'
import { getMemberProfile, updateMemberProfile } from '../services/members.js'

const Profile = ({ user, member }) => {
  const [formData, setFormData] = useState({
    display_name: '',
    address: '',
    postal_code: ''
  })
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (member) {
      setFormData({
        display_name: member.display_name || '',
        address: member.address || '',
        postal_code: member.postal_code || ''
      })
    }
  }, [member])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updateMemberProfile(formData)
      setIsEditing(false)
      alert('Profile updated!')
    } catch (error) {
      alert('Error updating profile')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!user || !member) return <div>Please log in to view your profile</div>

  return (
    <div className="profile">
      <h1>My Profile</h1>
      
      <div className="profile-info">
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Member Since:</strong> {new Date(member.joined_date).toLocaleDateString()}</p>
        <p><strong>Average Rating:</strong> {member.average_rating ? member.average_rating.toFixed(1) : 'No ratings yet'}</p>
        <p><strong>Total Lends:</strong> {member.total_lends}</p>
      </div>

      <button onClick={() => setIsEditing(!isEditing)}>
        {isEditing ? 'Cancel' : 'Edit Profile'}
      </button>

      {isEditing && (
        <form onSubmit={handleSubmit} className="profile-form">
          <input
            type="text"
            name="display_name"
            placeholder="Display Name"
            value={formData.display_name}
            onChange={handleChange}
          />
          <textarea
            name="address"
            placeholder="Pickup Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="postal_code"
            placeholder="Postal Code"
            value={formData.postal_code}
            onChange={handleChange}
            required
          />
          <button type="submit">Save Changes</button>
        </form>
      )}
    </div>
  )
}

export default Profile
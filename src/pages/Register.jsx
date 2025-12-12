import { useState } from 'react'
import { registerUser } from '../services/users.js'
import { useNavigate } from 'react-router-dom'

const Register = ({ setUser, setMember }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirm: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log('Form submitted with:', formData)
    if (formData.password !== formData.password_confirm) {
      alert('Passwords do not match')
      return
    }

    try {
    console.log('Sending to backend:', { 
      username: formData.username,
      email: formData.email,
      password: formData.password
    })
    
    const response = await registerUser({
      username: formData.username,
      email: formData.email,
      password: formData.password
    })
    console.log('Backend response:', response)
      
      localStorage.setItem('access_token', response.access)
      localStorage.setItem('refresh_token', response.refresh)
      setUser(response.user)
      setMember(response.member)
      
      navigate('/profile')
    } catch (error) {
        console.error('Registration error:', error)
      alert('Registration failed')
    }
  }

  return (
    <div className="auth-form">
      <h1>Join GeekLoop</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password_confirm"
          placeholder="Confirm Password"
          value={formData.password_confirm}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register
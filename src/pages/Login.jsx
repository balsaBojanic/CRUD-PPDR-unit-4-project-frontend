import { useState } from 'react'
import { loginUser } from '../services/users.js'
import { useNavigate } from 'react-router-dom'

const Login = ({ setUser, setMember }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await loginUser({
        username: formData.username,
        password: formData.password
      })
      
      localStorage.setItem('access_token', response.access)
      localStorage.setItem('refresh_token', response.refresh)
      setUser(response.user)
      setMember(response.member)
      
      navigate('/')
    } catch (error) {
      alert('Login failed')
    }
  }

  return (
    <div className="auth-form">
      <h1>Sign In to GeekLoop</h1>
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
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
import api from './api.js'

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register/', userData)
  return response.data
}

export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/auth/login/', credentials)
    return response.data
  } catch (error) {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    throw error
  }
}

export const verifyUser = async () => {
  const access_token = localStorage.getItem('access_token')
  if (!access_token) return null
  
  try {
    const response = await api.get('/auth/verify/', {
      headers: { Authorization: `Bearer ${access_token}` }
    })
    
    return response.data
  } catch (error) {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    return null
  }
}
import api from './api.js'

export const getGames = async (search = '', category = '') => {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (category) params.append('category', category)
  
  const response = await api.get(`/games/?${params}`)
  return response.data
}

export const getGameCopies = async (lat, lng, radius = 10) => {
  const params = new URLSearchParams()
  if (lat) params.append('lat', lat)
  if (lng) params.append('lng', lng)
  if (radius) params.append('radius', radius)
  
  const response = await api.get(`/game-copies/?${params}`)
  return response.data
}

export const getMyGameCopies = async () => {
  const response = await api.get('/my-game-copies/')
  return response.data
}

export const getGameCopy = async (id) => {
  const response = await api.get(`/game-copies/${id}/`)
  return response.data
}

export const createGameCopy = async (gameData) => {
  const response = await api.post('/my-game-copies/', gameData)
  return response.data
}

export const updateGameCopy = async (id, gameData) => {
  const response = await api.patch(`/game-copies/${id}/`, gameData)
  return response.data
}

export const deleteGameCopy = async (id) => {
  const response = await api.delete(`/game-copies/${id}/`)
  return response.data
}

export const getCategories = async () => {
  const response = await api.get('/categories/')
  return response.data
}

export const createReservation = async (gameCopyId) => {
  const response = await api.post('/reservations/', { game_copy: gameCopyId })
  return response.data
}
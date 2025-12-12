import api from './api.js'

export const createUserRating = async (ratingData) => {
  const response = await api.post('/ratings/user/', ratingData)
  return response.data
}

export const createGameRating = async (ratingData) => {
  const response = await api.post('/ratings/game/', ratingData)
  return response.data
}
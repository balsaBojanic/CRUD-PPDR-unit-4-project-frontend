import api from './api.js'

export const getReservations = async () => {
  const response = await api.get('/reservations/')
  return response.data
}

export const createReservation = async (gameCopyId) => {
  const response = await api.post('/reservations/', { game_copy: gameCopyId })
  return response.data
}

export const respondToReservation = async (reservationId, action) => {
  const response = await api.post(`/reservations/${reservationId}/respond/`, { action })
  return response.data
}

export const pickUpGame = async (reservationId) => {
  const response = await api.post(`/reservations/${reservationId}/pickup/`)
  return response.data
}

export const returnGame = async (reservationId) => {
  const response = await api.post(`/reservations/${reservationId}/return/`)
  return response.data
}
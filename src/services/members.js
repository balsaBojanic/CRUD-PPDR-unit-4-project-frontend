import api from './api.js'

export const getMemberProfile = async () => {
  const response = await api.get('/members/profile/')
  return response.data
}

export const updateMemberProfile = async (profileData) => {
  const response = await api.patch('/members/profile/', profileData)
  return response.data
}
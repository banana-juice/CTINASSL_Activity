// Talks to the Express server (Server/COMPONENTS/controller/userController.js)
import axios from 'axios'

const http = axios.create({ baseURL: '/api/users' })

// Turn an axios error into a plain message the pages can show
const messageFrom = (error) =>
  error.response?.data?.message ||
  (error.request ? 'Cannot reach the server. Please try again.' : error.message)

export const login = async (staffId, password) => {
  try {
    const { data } = await http.post('/login', { staffId, password })
    return data.user
  } catch (error) {
    throw new Error(messageFrom(error), { cause: error })
  }
}

export const forgotPassword = async (email) => {
  try {
    const { data } = await http.post('/forgot-password', { email })
    return data.message
  } catch (error) {
    throw new Error(messageFrom(error), { cause: error })
  }
}

import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth
export const registerUser = (data) => API.post('/api/auth/register/', data)
export const loginUser = (data) => API.post('/api/auth/login/', data)
export const getProfile = () => API.get('/api/auth/profile/')

// Providers
export const getProviders = () => API.get('/api/providers/')
export const addProvider = (data) => API.post('/api/providers/', data)
export const deleteProvider = (id) => API.delete(`/api/providers/${id}/`)

// Bills
export const getBills = () => API.get('/api/bills/')
export const createBill = (data) => API.post('/api/bills/', data)
export const getAnalytics = () => API.get('/api/bills/analytics/')

// Payments
export const payBill = (id) => API.post(`/api/payments/${id}/pay/`)

// UPI Payment
export const initiateUPIPayment = (data) => API.post('/api/upi/pay/', data)
export const getUPITransactions = () => API.get('/api/upi/transactions/')
export const syncBills = () => API.post('/api/bills/sync/')
export default API
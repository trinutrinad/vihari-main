import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle 401 errors (unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  getMe: () => api.get('/api/auth/me'),
}

// Trips API
export const tripsAPI = {
  create: (data) => api.post('/api/trips', data),
  getAll: () => api.get('/api/trips'),
  getById: (id) => api.get(`/api/trips/${id}`),
}

// Hotels API
export const hotelsAPI = {
  search: (params) => api.get('/api/hotels/search', { params }),
  getById: (id) => api.get(`/api/hotels/${id}`),
}

// Restaurants API
export const restaurantsAPI = {
  search: (params) => api.get('/api/restaurants/search', { params }),
  getById: (id) => api.get(`/api/restaurants/${id}`),
}

// Attractions API
export const attractionsAPI = {
  search: (params) => api.get('/api/attractions/search', { params }),
  getById: (id) => api.get(`/api/attractions/${id}`),
}

// Routes API
export const routesAPI = {
  plan: (data) => api.post('/api/routes/plan', data),
}

// Budget API
export const budgetAPI = {
  estimate: (data) => api.post('/api/budget/estimate', data),
  getByTripId: (tripId) => api.get(`/api/budget/${tripId}`),
  createItem: (data) => api.post('/api/budget/items', data),
  getItems: (params) => api.get('/api/budget/items', { params }),
}

export default api




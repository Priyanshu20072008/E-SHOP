import axios from 'axios'

const API_BASE = process.env.VITE_API_BASE || 'http://localhost:5000/api'

const api = axios.create({ baseURL: API_BASE })

// Add token automatically
api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('token')
  if (raw) config.headers.Authorization = `Bearer ${raw}`
  return config
})

export default {
  api,
  // auth
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
  // products
  getProducts: (q) => api.get('/products', { params: q }),
  getProduct: (id) => api.get(`/products/${id}`),
  createProduct: (data) => api.post('/sellers/products', data),
  updateProduct: (id, data) => api.put(`/sellers/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/sellers/products/${id}`),
  // cart / orders
  getCart: () => api.get('/cart'),
  addToCart: (payload) => api.post('/cart', payload),
  checkout: (payload) => api.post('/orders/checkout', payload),
  getOrders: () => api.get('/orders'),
  // seller workflow
  requestSeller: (payload) => api.post('/sellers/request', payload),
}
import axios from 'axios'
import { Product, Order, User, AuthCredentials, RegisterData } from '@types/index'

// Mock API base URL - Change this to your actual backend API URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Products API
export const productService = {
  getAll: () => apiClient.get<Product[]>('/products'),
  getById: (id: number) => apiClient.get<Product>(`/products/${id}`),
  search: (query: string) => apiClient.get<Product[]>('/products/search', { params: { q: query } }),
  getByCategory: (category: string) => apiClient.get<Product[]>(`/products/category/${category}`),
}

// Auth API
export const authService = {
  login: (credentials: AuthCredentials) => apiClient.post<{ user: User; token: string }>('/auth/login', credentials),
  register: (data: RegisterData) => apiClient.post<{ user: User; token: string }>('/auth/register', data),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get<User>('/auth/me'),
}

// Orders API
export const orderService = {
  getAll: () => apiClient.get<Order[]>('/orders'),
  getById: (id: number) => apiClient.get<Order>(`/orders/${id}`),
  create: (orderData: Partial<Order>) => apiClient.post<Order>('/orders', orderData),
  update: (id: number, orderData: Partial<Order>) => apiClient.put<Order>(`/orders/${id}`, orderData),
  cancel: (id: number) => apiClient.post(`/orders/${id}/cancel`),
}

// Admin API
export const adminService = {
  getStats: () => apiClient.get('/admin/stats'),
  getOrders: () => apiClient.get<Order[]>('/admin/orders'),
  updateOrderStatus: (id: number, status: string) => 
    apiClient.put(`/admin/orders/${id}/status`, { status }),
  getUsers: () => apiClient.get<User[]>('/admin/users'),
  getProducts: () => apiClient.get<Product[]>('/admin/products'),
  createProduct: (productData: Partial<Product>) => 
    apiClient.post<Product>('/admin/products', productData),
  updateProduct: (id: number, productData: Partial<Product>) => 
    apiClient.put<Product>(`/admin/products/${id}`, productData),
  deleteProduct: (id: number) => apiClient.delete(`/admin/products/${id}`),
}

export default apiClient

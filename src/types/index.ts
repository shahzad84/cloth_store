export interface Product {
  id: number
  name: string
  price: number
  image: string
  description: string
  category: string
  stock: number
  rating: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: number
  userId: number
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  createdAt: string
  updatedAt: string
}

export interface User {
  id: number
  email: string
  name: string
  role: 'customer' | 'admin'
}

export interface AuthCredentials {
  email: string
  password: string
}

export interface RegisterData extends AuthCredentials {
  name: string
  confirmPassword: string
}

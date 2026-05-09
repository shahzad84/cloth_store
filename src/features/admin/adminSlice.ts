import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Order {
  id: number
  userId: number
  total: number
  status: 'pending' | 'completed' | 'cancelled'
  date: string
}

interface AdminStats {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  totalProducts: number
}

interface AdminState {
  orders: Order[]
  stats: AdminStats
  loading: boolean
  error: string | null
}

const initialState: AdminState = {
  orders: [],
  stats: {
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
  },
  loading: false,
  error: null,
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload
      state.loading = false
    },
    setStats: (state, action: PayloadAction<AdminStats>) => {
      state.stats = action.payload
    },
    updateOrderStatus: (state, action: PayloadAction<{ id: number; status: Order['status'] }>) => {
      const order = state.orders.find(o => o.id === action.payload.id)
      if (order) {
        order.status = action.payload.status
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const { setOrders, setStats, updateOrderStatus, setLoading, setError } = adminSlice.actions
export default adminSlice.reducer

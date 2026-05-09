import { createSlice, PayloadAction } from '@reduxjs/toolkit'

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

interface ProductsState {
  items: Product[]
  selectedProduct: Product | null
  filters: {
    category: string
    priceRange: [number, number]
    searchTerm: string
  }
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  selectedProduct: null,
  filters: {
    category: 'all',
    priceRange: [0, 1000],
    searchTerm: '',
  },
  loading: false,
  error: null,
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload
      state.loading = false
    },
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.filters.priceRange = action.payload
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.filters.searchTerm = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.loading = false
    },
  },
})

export const {
  setProducts,
  setSelectedProduct,
  setCategory,
  setPriceRange,
  setSearchTerm,
  setLoading,
  setError,
} = productsSlice.actions

export default productsSlice.reducer

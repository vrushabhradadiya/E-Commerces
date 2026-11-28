
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  cartItems: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload

      const existingProduct = state.cartItems.find(
        (item) => item._id === product._id
      )

      const requestedQty = product.quantity || 1

      if (existingProduct) {
        existingProduct.quantity = Math.min(
          existingProduct.quantity + requestedQty,
          existingProduct.stock
        )
      } else {
        state.cartItems.push({
          ...product,
          quantity: Math.min(requestedQty, product.stock),
        })
      }
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload
      )
    },

    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (item) => item._id === action.payload
      )

      if (item && item.quantity < item.stock) {
        item.quantity += 1
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (item) => item._id === action.payload
      )

      if (item && item.quantity > 1) {
        item.quantity -= 1
      }
    },

    clearCart: (state) => {
      state.cartItems = []
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer

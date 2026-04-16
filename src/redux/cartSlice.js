import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cart: [],
  checkoutInfo: {
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    country: '',
  },
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.cart.find((item) => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cart.find((item) => item.id === id);
      if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
          state.cart = state.cart.filter((i) => i.id !== id);
        }
      }
    },
    updateCheckoutInfo: (state, action) => {
      state.checkoutInfo = { ...state.checkoutInfo, ...action.payload };
    },
    clearCart: (state) => {
      state.cart = [];
      state.checkoutInfo = initialState.checkoutInfo;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, updateCheckoutInfo, clearCart } = cartSlice.actions;

export const selectCart = (state) => state.cart.cart;
export const selectCheckoutInfo = (state) => state.cart.checkoutInfo;
export const selectCartTotal = (state) =>
  state.cart.cart.reduce((total, item) => total + item.price * item.quantity, 0);
export const selectCartCount = (state) =>
  state.cart.cart.reduce((count, item) => count + item.quantity, 0);

export default cartSlice.reducer;

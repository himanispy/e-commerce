import { createSlice } from '@reduxjs/toolkit';

const cartItems = localStorage.getItem('cartItems')
  ? JSON.parse(localStorage.getItem('cartItems'))
  : [];

const shippingAddress = localStorage.getItem('shippingAddress')
  ? JSON.parse(localStorage.getItem('shippingAddress'))
  : {};


const calculateInitialPrices = () => {
  const itemsPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shippingPrice =
    itemsPrice > 100 || itemsPrice === 0 ? 0 : 10;

  const taxPrice = Number((0.08 * itemsPrice).toFixed(2));

  return {
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice: Number(
      (itemsPrice + shippingPrice + taxPrice).toFixed(2)
    )
  };
};

const prices = calculateInitialPrices();

const initialState = {
  cartItems,
  shippingAddress,
  paymentMethod: 'COD',
  coupon: null,
  itemsPrice: prices.itemsPrice,
  taxPrice: prices.taxPrice,
  shippingPrice: prices.shippingPrice,
  totalPrice: prices.totalPrice
};

const calcPrices = (state) => {
  state.itemsPrice = state.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  state.shippingPrice = state.itemsPrice > 100 || state.itemsPrice === 0 ? 0 : 10;
  state.taxPrice = Number((0.08 * state.itemsPrice).toFixed(2));

  let discount = 0;
  if (state.coupon) {
    discount = (state.coupon.discountPercent / 100) * state.itemsPrice;
  }

  state.totalPrice = Number(
    (state.itemsPrice + state.shippingPrice + state.taxPrice - discount).toFixed(2)
  );

  localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find(
        x => x.product === item.product &&
          x.variant?.size === item.variant?.size &&
          x.variant?.color === item.variant?.color
      );

      if (existItem) {
        state.cartItems = state.cartItems.map(x =>
          x.product === existItem.product &&
            x.variant?.size === existItem.variant?.size &&
            x.variant?.color === existItem.variant?.color
            ? item
            : x
        );
      } else {
        state.cartItems.push(item);
      }
      calcPrices(state);
    },
    removeFromCart: (state, action) => {
      const { product, variant } = action.payload;
      state.cartItems = state.cartItems.filter(
        x => !(x.product === product &&
          x.variant?.size === variant?.size &&
          x.variant?.color === variant?.color)
      );
      calcPrices(state);
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },
    applyCoupon: (state, action) => {
      state.coupon = action.payload; // { code, discountPercent }
      calcPrices(state);
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.coupon = null;
      state.itemsPrice = 0;
      state.shippingPrice = 0;
      state.taxPrice = 0;
      state.totalPrice = 0;
      localStorage.removeItem('cartItems');
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  saveShippingAddress,
  savePaymentMethod,
  applyCoupon,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
export const getCartState = (state) => {
  // Ensure prices are computed on load
  const tempState = { ...state.cart };
  return tempState;
};

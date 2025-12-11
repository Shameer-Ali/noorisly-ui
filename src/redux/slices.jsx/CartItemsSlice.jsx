import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: []
}

const cartItemsSlice = createSlice({
    name: "cartItems",
    initialState,
    reducers: {
        addCartItem: (state, action) => {
            const existingItem = state.cartItems.find(
                item => item.productId === action.payload.productId
            );

            if (existingItem) {
                existingItem.count = action.payload.count;
            } else {
                state.cartItems.push(action.payload)
            }
        },
        removeCartItem: (state, action) => {
            state.cartItems = state.cartItems.filter(item => item.productId !== action.payload);
        },
        clearCartItems: (state) => {
            state.cartItems = []
        }
    }
})

export const { addCartItem, removeCartItem, clearCartItems } = cartItemsSlice.actions;
export default cartItemsSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cartProducts: []
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addTocart: (state, action) => {
            const products = state.cartProducts;
            const productId = action.payload.id;
            const foundProduct = products.find((p) => {
                return p.id === productId
            });
            if (foundProduct) {
                foundProduct.quantity += 1;
            } else {
                state.cartProducts.push(action.payload)
               
            };

        },

        incrementByQuantity: (state, action) => {
            const productId = action.payload;
            const products = state.cartProducts;

            const foundProduct = products.find((p) => {
                return p.id === productId
            });

            if (foundProduct) {
                foundProduct.quantity += 1;
            }

        },

        decrementByQuantity: (state, action) => {
            const productId = action.payload;
            const products = state.cartProducts;

            const foundProduct = products.find((p) => {
                return p.id === productId
            });

            if (foundProduct && foundProduct.quantity > 1) {
                foundProduct.quantity -= 1;
            }

        },

        removeProductFromCart: (state, action) => {
            const productId = action.payload;
            const products = state.cartProducts;

            const newData = products.filter((p) => {
                return p.id !== productId
            });

            state.cartProducts = newData
        }
    }
});

export const { addTocart, incrementByQuantity, decrementByQuantity, removeProductFromCart } = cartSlice.actions;

export default cartSlice.reducer
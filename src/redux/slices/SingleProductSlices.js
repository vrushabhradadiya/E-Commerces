import { createSlice } from "@reduxjs/toolkit";

const SingleProduct = createSlice({
    name: "SingleProduct",
    initialState: {
        Product: [],
        Error: null,
        Loading: true,
    },
    reducers: {
        SetProduct: (state, action) => {
            state.Product = action.payload
        },
        SetError: (state, action) => {
            state.Error = action.payload
        },
        SetLoading: (state, action) => {
            state.Loading = action.payload
        }
    }
})

export const { SetProduct, SetError, SetLoading, SetId } = SingleProduct.actions

export default SingleProduct.reducer
import { createSlice } from "@reduxjs/toolkit";

const ProductSlices = createSlice({
    name: "products",
    initialState: {
        Products: [],
        TotalPage: 0,
        CurrentPage: 1,
        Limit: 8,
        Skip: 0,
        Error: null,
        Loading: true,
    },
    reducers: {
        SetProducts: (state, action) => {
            state.Products = action.payload
        },
        SetTotalPage: (state, action) => {
            state.TotalPage = action.payload;
        },
        SetCurrentPage: (state, action) => {
            state.CurrentPage = action.payload;
        },
        SetLimit: (state, action) => {
            state.Limit = action.payload;
        },
        SetSkip: (state, action) => {
            state.Skip = action.payload;
        },
        SetError: (state, action) => {
            state.Error = action.payload;
        },
        SetLoading: (state, action) => {
            state.Loading = action.payload;
        },
    }
})
export const {
    SetCurrentPage,
    SetError,
    SetLimit,
    SetProducts,
    SetSkip,
    SetLoading,
    SetTotalPage
} = ProductSlices.actions
export default ProductSlices.reducer
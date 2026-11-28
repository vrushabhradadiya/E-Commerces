import { configureStore } from "@reduxjs/toolkit";
import CategorySlice from "./slices/CategorySlices"
import ProductSlice from "./slices/ProductSlices"
import SingleProduct from "./slices/SingleProductSlices";
import cartReducer from "./slices/cartSlice";
import filterReducer from "./slices/filterSlice";
import AuthReducer from './slices/AuthSlice'
import ThemeReducer from './slices/ThemeSlice'

export const store = configureStore({
    reducer: {
        category: CategorySlice,
        products: ProductSlice,
        singleProduct: SingleProduct,
        cart: cartReducer,
        filter: filterReducer,
        auth: AuthReducer,
        theme: ThemeReducer
    }
})
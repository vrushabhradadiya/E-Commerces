import { createSlice } from "@reduxjs/toolkit";

const CategorySlice = createSlice({
    name: "category",
    initialState: {
        allCategory: [],
        SelectCategory: null,
    },
    reducers: {
        setAllCategory: (state, action) => {
            state.allCategory = action.payload
        },
        setSelectCategory: (state, action) => {
            state.SelectCategory = action.payload
        },
        
    }
})
export const { SetError, SetLoading, Parameter, setCategoryData, setAllCategory, setSelectCategory } = CategorySlice.actions
export default CategorySlice.reducer 
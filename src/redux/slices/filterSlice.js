
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sortBy: "",
  order: "",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    SetSort: (state, action) => {
      state.sortBy = action.payload.sortBy;
      state.order = action.payload.order;
    },

    ClearSort: (state) => {
      state.sortBy = "";
      state.order = "";
    },
  },
});

export const { SetSort, ClearSort } = filterSlice.actions;

export default filterSlice.reducer;

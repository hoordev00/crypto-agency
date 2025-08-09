import { createSlice } from "@reduxjs/toolkit";

const coinsSlice = createSlice({
  name: "coins",
  initialState: [],
  reducers: {
    InitialCoins: (state, action) => {
      return action.payload;
    },
  },
});
export const coinsActions = coinsSlice.actions;
export default coinsSlice;

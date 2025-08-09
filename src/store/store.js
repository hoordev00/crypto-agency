import { configureStore } from "@reduxjs/toolkit";
import coinsSlice from "./coinsSlice";
import themeSlice from "./themeSlice";

const store = configureStore({
  reducer: {
    coins: coinsSlice.reducer,
    theme: themeSlice.reducer,
  },
});

export default store;

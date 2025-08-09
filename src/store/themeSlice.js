import { createSlice } from "@reduxjs/toolkit";

const storedTheme = localStorage.getItem("theme");

const themeSlice = createSlice({
  name: "theme",
  initialState: storedTheme || "dark",
  reducers: {
    setTheme: (state) => {
      const newTheme = state === "dark" ? "light" : "dark";
      localStorage.setItem("theme", newTheme);
      document.body.className = newTheme;
      return newTheme;
    },
  },
});

export const themeActions = themeSlice.actions;
export default themeSlice;

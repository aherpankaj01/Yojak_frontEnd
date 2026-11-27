import { createSlice } from "@reduxjs/toolkit";

export const THEME_STORAGE_KEY = "yojak:theme";

const readInitialTheme = () => {
    try {
        const attr = document.documentElement.getAttribute("data-theme");
        if (attr === "light" || attr === "dark") return attr;

        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return saved;
    } catch {
    }
    return "dark";
};

const themeSlice = createSlice({
    name: "theme",
    initialState: { mode: readInitialTheme() },
    reducers: {
        setTheme: (state, action) => {
            state.mode = action.payload === "light" ? "light" : "dark";
        },
        toggleTheme: (state) => {
            state.mode = state.mode === "light" ? "dark" : "light";
        },
    },
});

export const { setTheme, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
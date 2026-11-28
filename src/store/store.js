import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import readerReducer from "./readerSlice";
import themeReducer, { THEME_STORAGE_KEY } from "./themeSlice";
import { STORAGE_KEY } from "../Component/reader/readerConfig";
import { clearCache } from "../utils/simpleCache";

const store = configureStore({
  reducer: {
    auth: authReducer,
    reader: readerReducer,
    theme: themeReducer,
  },
});

const applyTheme = (mode) => {
  document.documentElement.setAttribute("data-theme", mode);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
  }
};

applyTheme(store.getState().theme.mode);

let lastReaderState = store.getState().reader;
let lastThemeMode = store.getState().theme.mode;
let lastUserId = store.getState().auth.userData?.$id ?? null;

store.subscribe(() => {
  const state = store.getState();

  if (state.reader !== lastReaderState) {
    lastReaderState = state.reader;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.reader));
    } catch {
    }
  }

  if (state.theme.mode !== lastThemeMode) {
    lastThemeMode = state.theme.mode;
    applyTheme(lastThemeMode);
  }

  const currentUserId = state.auth.userData?.$id ?? null;
  if (currentUserId !== lastUserId) {
    lastUserId = currentUserId;
    clearCache("profile-posts-");
  }
});

export default store;
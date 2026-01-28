import { createSlice } from "@reduxjs/toolkit";
import { loadFromLocalStorage, saveToLocalStorage } from "@/utils/localStorage";

const initialState = loadFromLocalStorage("auth") || {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { username, email } = action.payload;
      state.user = { username: username || null, email };
      state.isAuthenticated = true;
      saveToLocalStorage("auth", state);
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      saveToLocalStorage("auth", state);
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

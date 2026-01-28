import { createSlice } from "@reduxjs/toolkit";
import { loadFromLocalStorage, saveToLocalStorage } from "@/utils/localStorage";


const initialState = loadFromLocalStorage("ui") || {
theme: "light",
toast: null,
};


const uiSlice = createSlice({
name: "ui",
initialState,
reducers: {
toggleTheme: (state) => {
state.theme = state.theme === "light" ? "dark" : "light";
saveToLocalStorage("ui", state);
},
setToast: (state, action) => {
state.toast = action.payload;
saveToLocalStorage("ui", state);
},
clearToast: (state) => {
state.toast = null;
saveToLocalStorage("ui", state);
},
},
});


export const { toggleTheme, setToast, clearToast } = uiSlice.actions;
export default uiSlice.reducer;
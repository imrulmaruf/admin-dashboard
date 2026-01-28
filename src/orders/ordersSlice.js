import { createSlice, createSelector } from "@reduxjs/toolkit";
import { loadFromLocalStorage, saveToLocalStorage } from "@/utils/localStorage";


const initialState = loadFromLocalStorage("orders") || { orders: [] };


const ordersSlice = createSlice({
name: "orders",
initialState,
reducers: {
addOrder: (state, action) => {
state.orders.unshift(action.payload);
saveToLocalStorage("orders", state);
},
updateOrderStatus: (state, action) => {
const order = state.orders.find(o => o.id === action.payload.id);
if (order) order.status = action.payload.status;
saveToLocalStorage("orders", state);
},
},
});


export const selectOrders = state => state.orders.orders;
export const selectOrdersByStatus = status =>
createSelector([selectOrders], orders =>
status === "all" ? orders : orders.filter(o => o.status === status)
);


export const { addOrder, updateOrderStatus } = ordersSlice.actions;
export default ordersSlice.reducer;
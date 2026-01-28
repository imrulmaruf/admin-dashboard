import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../app/features/auth/authSlice";
import productsReducer from "../products/productsSlice";
import ordersReducer from "../orders/ordersSlice";
import uiReducer from "../ui/uiSlice";
import { productsApi } from "../app/api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    orders: ordersReducer,
    ui: uiReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (gDM) => gDM().concat(productsApi.middleware),
});
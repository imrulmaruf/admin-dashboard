import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./app/features/auth/Login";
import DashboardLayout from "@/pages/DashboardLayout";
import Products from "@/products/Products";
import Orders from "@/orders/Orders";
import ProtectedRoute from "@/routes/ProtectedRoute";
import ToastContainer from "@/ui/ToastContainer";

export default function App() {
  const theme = useSelector((state) => state.ui.theme);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <BrowserRouter>
        <ToastContainer />

        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Products />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Orders />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

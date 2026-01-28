import { useSelector, useDispatch } from "react-redux";
import { clearToast } from "./uiSlice";
import { useEffect } from "react";

export default function ToastContainer() {
  const dispatch = useDispatch();
  const toast = useSelector(state => state.ui.toast);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(()=>dispatch(clearToast()), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  if (!toast) return null;

  const colors = { success: "bg-green-600", error: "bg-red-600" };

  return (
    <div className={`fixed top-4 right-4 text-white p-3 rounded ${colors[toast.type] || "bg-gray-600"}`}>
      {toast.message}
    </div>
  );
}

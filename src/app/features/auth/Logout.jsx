import { useDispatch } from "react-redux";
import { logout } from "./authSlice";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="
        bg-red-600 hover:bg-red-700 
        text-white font-semibold 
        px-4 py-2 
        rounded-lg shadow-md 
        transition duration-300 ease-in-out
        hover:scale-105
        focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-50
      "
    >
      Logout
    </button>
  );
}


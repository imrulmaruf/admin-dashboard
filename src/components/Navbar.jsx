import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../ui/uiSlice";
import { logout } from "../app/features/auth/authSlice";
import {
  SunIcon,
  MoonIcon,
  ShoppingBagIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";

const links = [
  { name: "Products", icon: ShoppingBagIcon, path: "/products" },
  { name: "Orders", icon: ShoppingBagIcon, path: "/orders" },
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { theme } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside
      className={`
        fixed top-0 left-0 h-full z-40
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-20" : "w-64"}
        bg-white/70 dark:bg-gray-900/80
        backdrop-blur-xl border-r shadow-2xl
        flex flex-col justify-between
      `}
    >
      {/* Logo + Collapse */}
      <div className="relative p-4 flex flex-col items-center">
        <div className="w-14 h-14 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">A</span>
        </div>

        {!collapsed && (
          <h1 className="mt-3 text-xl font-black text-gray-900 dark:text-white text-center">
            Admin Panel
          </h1>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-6 w-7 h-7 bg-gray-200 dark:bg-gray-700 rounded-full shadow flex items-center justify-center hover:scale-110 transition"
        >
          <Bars3Icon className="w-4 h-4" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 space-y-2 mt-4">
        {links.map((link) => {
          const active = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              title={collapsed ? link.name : ""}
              className={`
                flex items-center gap-4 p-3 rounded-xl
                transition-all duration-300
                ${collapsed ? "justify-center" : ""}
                ${
                  active
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "text-gray-700 dark:text-gray-200 hover:bg-blue-100 dark:hover:bg-gray-800"
                }
              `}
            >
              <link.icon className="w-6 h-6" />
              {!collapsed && <span className="font-semibold">{link.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 space-y-3">
        <button
          onClick={() => dispatch(toggleTheme())}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-blue-500 dark:to-purple-600 text-white font-semibold transition hover:scale-105"
        >
          {theme === "light" ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
          {!collapsed && (theme === "light" ? "Dark" : "Light") + " Mode"}
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold transition hover:scale-105"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" />
          {!collapsed && "Logout"}
        </button>
      </div>
    </aside>
  );
}

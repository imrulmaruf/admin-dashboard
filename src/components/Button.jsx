
import clsx from "clsx";
import { ChevronRightIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline';

export default function Button({ variant = "primary", size = "md", iconRight, children, className = "", ...props }) {
  const base = "inline-flex items-center justify-center font-semibold rounded-xl shadow-xl backdrop-blur-sm border border-white/30 dark:border-gray-700/50 transition-all duration-300 hover:shadow-2xl active:scale-95 focus:outline-none focus:ring-4 focus:ring-white/20";
  const sizeStyles = { sm: "px-3 py-1.5 text-sm", md: "px-6 py-2.5 text-base", lg: "px-8 py-3 text-lg" };
  const variantStyles = {
    primary: "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700",
    secondary: "bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white hover:bg-white dark:hover:bg-gray-700",
    danger: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700",
    success: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700",
    outline: "bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-600 hover:bg-white dark:hover:bg-gray-700"
  };

  const RightIcon = iconRight === 'chevron' ? ChevronRightIcon : iconRight === 'trash' ? TrashIcon : iconRight === 'edit' ? PencilIcon : null;

  return (
    <button className={clsx(base, sizeStyles[size], variantStyles[variant], className)} {...props}>
      {children}
      {RightIcon && <RightIcon className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform duration-200" />}
    </button>
  );
}

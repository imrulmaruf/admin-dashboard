
import { ShoppingCartIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function Badge({ children, type = "default", size = "md", className = "" }) {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full font-medium shadow-lg backdrop-blur-sm border border-white/30 dark:border-gray-700/50 transition-all duration-300 hover:scale-105 hover:shadow-xl";
  const sizeStyles = { sm: "text-xs px-2 py-0.5", md: "text-sm px-2.5 py-0.5", lg: "text-base px-3 py-1" };
  const typeStyles = {
    default: "bg-gray-100/80 dark:bg-gray-800/80 text-gray-800 dark:text-gray-200",
    success: "bg-emerald-100/80 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border-emerald-200/50 dark:border-emerald-800/50",
    warning: "bg-amber-100/80 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200",
    danger: "bg-red-100/80 dark:bg-red-900/50 text-red-800 dark:text-red-200",
    processing: "bg-blue-100/80 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 animate-pulse"
  };
  const Icon = { success: CheckCircleIcon, danger: XCircleIcon, processing: ClockIcon }[type];

  return (
    <span className={`${baseStyles} ${sizeStyles[size]} ${typeStyles[type]} ${className}`}>
      {Icon && <Icon className="w-3 h-3 mr-1 flex-shrink-0" />}
      {children}
    </span>
  );
}

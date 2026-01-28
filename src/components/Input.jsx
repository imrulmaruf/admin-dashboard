import React from "react";
import clsx from "clsx";

export default function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  icon: Icon,
  rows,
}) {
  const isTextarea = type === "textarea";

  return (
    <div className="flex flex-col">
      {label && (
        <label className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {isTextarea ? (
          <textarea
            rows={rows || 3}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={clsx(
              "w-full px-4 py-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 border-2 border-gray-200/50 dark:border-gray-700/50 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-sm font-medium",
              error && "border-red-500 focus:ring-red-300"
            )}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={clsx(
              "w-full px-4 py-3 rounded-2xl bg-white/80 dark:bg-gray-800/80 border-2 border-gray-200/50 dark:border-gray-700/50 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-sm font-medium",
              error && "border-red-500 focus:ring-red-300",
              Icon && "pl-10"
            )}
          />
        )}
        {Icon && !isTextarea && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}

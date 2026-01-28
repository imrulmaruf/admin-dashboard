import React from "react";

export default function Skeleton({ className = "", rows = 6 }) {
  return (
    <div className={`space-y-4 animate-pulse ${className}`}>
      {[...Array(rows)].map((_, i) => (
        <div
          key={i}
          className="h-12 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200
                     dark:from-gray-700 dark:via-gray-600 dark:to-gray-700
                     rounded-2xl bg-[length:200%_100%] animate-shimmer shadow-lg"
        />
      ))}
    </div>
  );
}

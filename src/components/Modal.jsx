
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function Modal({ open, title, onClose, children, size = "md" }) {
  if (!open) return null;

  const sizeClasses = {
    sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl"
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in zoom-in duration-200">
      <div className={`bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-800/50 w-full max-w-4xl ${sizeClasses[size]} animate-in slide-in-from-bottom-4 duration-200 max-h-[90vh] overflow-y-auto`}>
        <div className="sticky top-0 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-t-3xl border-b border-white/30 dark:border-gray-800/50 p-6 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black bg-gradient-to-r from-gray-900 dark:from-white to-gray-700 dark:to-gray-400 bg-clip-text text-transparent">
              {title}
            </h2>
            <button onClick={onClose} className="p-2 rounded-2xl bg-gray-200/50 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-200">
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
        <div className="p-8 space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}

import React, { createContext, useContext, useState, useCallback } from 'react';
import { XCircle, Check, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'error', duration = 4500) => {
      if (!message) return;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => {
        const filtered = prev.filter((t) => t.message !== message);
        return [...filtered, { id, message, type }].slice(-4);
      });
      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-5 right-5 z-[100] flex flex-col gap-3 max-w-md w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          return (
            <div
              key={toast.id}
              role="alert"
              className={`pointer-events-auto flex items-start gap-3.5 px-5 py-4 rounded-xl border border-l-4 shadow-xl backdrop-blur-md transition-all ${
                isSuccess
                  ? 'bg-emerald-50/95 border-emerald-200 border-l-emerald-500 text-emerald-900'
                  : 'bg-rose-50/95 border-rose-200 border-l-rose-500 text-rose-800'
              }`}
            >
              {isSuccess ? (
                <Check className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5 stroke-[2.5]" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-bold ${
                    isSuccess ? 'text-emerald-800' : 'text-rose-700'
                  }`}
                >
                  {isSuccess ? 'Success' : 'Error'}
                </p>
                {toast.message && toast.message !== 'Success' && (
                  <p
                    className={`text-xs sm:text-sm mt-0.5 leading-snug break-words ${
                      isSuccess ? 'text-emerald-800' : 'text-rose-700'
                    }`}
                  >
                    {toast.message}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className={`shrink-0 mt-0.5 transition-opacity hover:opacity-75 ${
                  isSuccess ? 'text-emerald-800' : 'text-rose-700'
                }`}
                aria-label="Close notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return { showToast: () => {} };
  }
  return ctx;
};

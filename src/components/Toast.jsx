import { useCallback, useState } from 'react';
import { ToastContext } from './ToastContext';
import { IconCheck, IconX } from './Icons';

let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = nextId++;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="fixed bottom-6 right-6 z-[2000] flex flex-col gap-2 items-end pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`animate-slide-up pointer-events-auto flex items-center gap-3 pl-4 pr-5 py-3.5 rounded-2xl shadow-xl text-sm font-semibold text-white min-w-[240px] max-w-sm ${
              toast.type === 'success'
                ? 'bg-stone-900 border border-white/10'
                : 'bg-red-600'
            }`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
              toast.type === 'success' ? 'bg-green-500' : 'bg-white/20'
            }`}>
              {toast.type === 'success'
                ? <IconCheck className="w-3.5 h-3.5" stroke="white" />
                : <IconX className="w-3.5 h-3.5" stroke="white" />
              }
            </span>
            {message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

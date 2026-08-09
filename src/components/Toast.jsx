import React from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

export const Toast = () => {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  const { message, type } = toastMessage;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-500 flex-shrink-0" />,
  };

  const bgStyles = {
    success: 'bg-white dark:bg-slate-900 border-emerald-200 dark:border-emerald-800/60 text-slate-800 dark:text-white shadow-emerald-500/10',
    error: 'bg-white dark:bg-slate-900 border-rose-200 dark:border-rose-800/60 text-slate-800 dark:text-white shadow-rose-500/10',
    warning: 'bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-800/60 text-slate-800 dark:text-white shadow-amber-500/10',
    info: 'bg-white dark:bg-slate-900 border-sky-200 dark:border-sky-800/60 text-slate-800 dark:text-white shadow-sky-500/10',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-down">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl transition-all ${
          bgStyles[type] || bgStyles.info
        }`}
      >
        {icons[type] || icons.info}
        <span className="text-sm font-semibold tracking-wide">{message}</span>
      </div>
    </div>
  );
};

export default Toast;

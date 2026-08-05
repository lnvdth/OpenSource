import React from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom duration-300">
      <div className="bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-gray-700 text-xs sm:text-sm font-medium">
        <div className="w-7 h-7 bg-emerald-500/20 text-emerald-400 rounded-lg flex items-center justify-center">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-2 text-gray-400 hover:text-white font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

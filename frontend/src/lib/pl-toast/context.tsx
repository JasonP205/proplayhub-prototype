import { createContext, useContext, useState } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  isExiting?: boolean;
}

interface ToastContextValue {
  toasts: Toast[];
  push: (type: ToastType, message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_DURATION = 3000;
const EXIT_ANIMATION_DURATION = 500;
const MAX_TOASTS = 3;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = (type: ToastType, message: string) => {
    const id = crypto.randomUUID();

    setToasts((prev) => {
      // Add new toast to the beginning (top)
      const newToasts = [{ id, type, message, isExiting: false }, ...prev];
      // Keep only MAX_TOASTS, remove oldest (last) if necessary
      return newToasts.slice(0, MAX_TOASTS);
    });

    setTimeout(() => {
      // Start exit animation
      setToasts((prev) => 
        prev.map((t) => t.id === id ? { ...t, isExiting: true } : t)
      );
      
      // Remove after animation completes
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, EXIT_ANIMATION_DURATION);
    }, TOAST_DURATION);
  };

  return (
    <ToastContext.Provider value={{ toasts, push }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("pltoast must be used inside <ToastProvider />");
  }
  return ctx;
}

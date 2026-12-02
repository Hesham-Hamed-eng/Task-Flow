
import {
  createContext,
  useState,
  type ReactNode,
} from "react";

import { Toast } from "../components/ui/Toast";

type ToastType = "success" | "error" | "warning";

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
}

interface ToastData {
  message: string;
  type: ToastType;
}
 
// eslint-disable-next-line react-refresh/only-export-components
export const ToastContext = createContext<
  ToastContextType | undefined
>(undefined);

interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toast, setToast] = useState<ToastData | null>(null);

  function showToast(
    message: string,
    type: ToastType = "success"
  ) {
    setToast({ message, type });
  }

  function hideToast() {
    setToast(null);
  }

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}

      {toast && (
        <div className="fixed right-4 top-4 z-50 w-80 max-w-[calc(100vw-2rem)]">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={hideToast}
          />
        </div>
      )}
    </ToastContext.Provider>
  );
}

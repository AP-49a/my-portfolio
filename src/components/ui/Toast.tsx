import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ToastContext } from './toastContext';

interface ToastState {
  id: number;
  message: string;
  tone: 'accent' | 'neutral';
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string, tone: 'accent' | 'neutral' = 'accent') => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      setToast({ id: Date.now(), message, tone });
      timerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-4 left-4 right-4 z-[110] flex justify-center sm:bottom-6 sm:left-auto sm:right-6 sm:max-w-sm sm:justify-end"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
              className="pointer-events-auto flex items-center gap-3 rounded-full border border-[#303030] bg-[#171717]/95 px-4 py-2.5 text-xs font-medium text-[#F5F5F5] shadow-2xl backdrop-blur-md"
            >
              <span
                className={
                  toast.tone === 'accent'
                    ? 'flex h-5 w-5 items-center justify-center rounded-full bg-[#D4FA52] text-[#111111]'
                    : 'flex h-5 w-5 items-center justify-center rounded-full bg-[#303030] text-[#F5F5F5]'
                }
                aria-hidden="true"
              >
                {toast.tone === 'accent' ? (
                  <Check className="h-3 w-3" />
                ) : (
                  <Info className="h-3 w-3" />
                )}
              </span>
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

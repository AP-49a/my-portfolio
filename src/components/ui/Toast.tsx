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
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="pointer-events-auto flex items-center gap-3 rounded-[4px] border border-fg/20 bg-bg px-4 py-2.5 text-xs font-medium text-fg"
            >
              <span
                className={
                  toast.tone === 'accent'
                    ? 'flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-accent text-pearl'
                    : 'flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] bg-fg/15 text-fg'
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

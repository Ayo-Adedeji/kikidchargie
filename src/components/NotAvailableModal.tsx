import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

interface NotAvailableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotAvailableModal({ isOpen, onClose }: NotAvailableModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="not-available-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Clean, eye-friendly modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-100 bg-[#FAF8F5] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                <span className="text-xs font-extrabold tracking-wider text-slate-700">
                  SYSTEM NOTICE
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-stone-200/70 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-600">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3
                id="not-available-modal-title"
                className="mt-4 text-xl font-extrabold tracking-tight text-slate-900"
              >
                Oops! Request Denied. 😂
              </h3>

              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
                <p className="font-semibold text-slate-900">This action is currently unavailable.</p>
                <p>
                  Unfortunately, the option to decline 24/7 availability has not been included in
                  this version of the application.
                </p>
                <p>Please reconsider your decision, Madam.</p>
              </div>

              <div className="mt-5 rounded-xl border border-rose-200/80 bg-rose-50/70 p-3.5 font-mono text-xs text-slate-800">
                <p className="font-bold text-rose-800">ERROR CODE: AVAILABILITY-001</p>
                <p className="mt-1 text-slate-700">
                  REASON: Excessive desire for real-time communication.
                </p>
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                whileTap={{ scale: 0.98 }}
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#15192B] px-5 py-3 text-sm font-bold tracking-wide text-white shadow-xs transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              >
                OKAY, I UNDERSTAND 😂
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

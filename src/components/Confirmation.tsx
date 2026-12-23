import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';

interface ConfirmationProps {
  onReturnToPortal: () => void;
}

export function Confirmation({ onReturnToPortal }: ConfirmationProps) {
  return (
    <section className="flex flex-1 items-center justify-center bg-[#FAF8F5] bg-paper-grid px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-2xl rounded-3xl border border-stone-200/90 bg-white p-6 text-center shadow-lg shadow-stone-900/5 sm:p-12"
      >
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <motion.span
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: [0.95, 1.2, 0.95], opacity: [0.35, 0.1, 0.35] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-emerald-400/25"
            aria-hidden="true"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
            className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
          >
            <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xs"
            aria-hidden="true"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </motion.div>
        </div>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#15192B] sm:text-4xl">
          AVAILABILITY CONFIRMED!
        </h1>

        <p className="mt-3 text-base font-semibold text-emerald-700 sm:text-lg">
          Congratulations! Your communication availability has been successfully registered.
        </p>

        <div className="mt-6 space-y-4 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-5 text-sm leading-relaxed text-slate-600 sm:p-6 sm:text-base">
          <p>
            Your application for uninterrupted conversations has been received. We look forward to
            significantly reducing the average response time.
          </p>
          <p className="font-bold text-slate-900">
            Thank you for your anticipated cooperation, Madam. 😂
          </p>
        </div>

        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-bold text-indigo-800">
          <span>7 Days Active</span>
          <span aria-hidden="true">•</span>
          <span>24 Hours Daily</span>
          <span aria-hidden="true">•</span>
          <span>168 Hours Weekly</span>
        </div>

        <div className="mt-8">
          <motion.button
            type="button"
            onClick={onReturnToPortal}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#15192B] px-6 py-3.5 text-sm font-bold tracking-wide text-white shadow-xs transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>RETURN TO PORTAL</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Ban, CheckCircle2 } from 'lucide-react';

interface AcknowledgementProps {
  onAcknowledge: () => void;
  onNotAvailable: () => void;
}

export function Acknowledgement({ onAcknowledge, onNotAvailable }: AcknowledgementProps) {
  return (
    <section
      id="acknowledgement"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-stone-200/90 bg-[#FAF8F5] p-6 text-center shadow-md shadow-stone-900/5 sm:p-12"
        >
          <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold tracking-wider text-indigo-800">
            FINAL AUTHORIZATION STEP
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#15192B] sm:text-4xl">
            READY TO MAKE COMMUNICATION GREAT AGAIN?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            By proceeding, you acknowledge that your availability has been successfully configured
            for uninterrupted communication.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              onClick={onAcknowledge}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-sm transition-colors duration-200 hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>I ACKNOWLEDGE MY 24/7 AVAILABILITY</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onNotAvailable}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-bold tracking-wide text-slate-700 transition-colors duration-200 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
            >
              <Ban className="h-4 w-4 text-rose-500" aria-hidden="true" />
              <span>I&apos;M NOT AVAILABLE</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import {
  ArrowDown,
  Calendar,
  Clock,
  FileCheck2,
  MessageCircle,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { PORTAL_CONFIG } from '../data/availability';

const FLOATING_MOTIFS = [
  {
    Icon: Clock,
    className: 'left-[7%] top-16 text-indigo-400/50 hidden sm:flex',
    duration: 6,
    y: [-6, 6, -6],
  },
  {
    Icon: MessageCircle,
    className: 'right-[8%] top-20 text-rose-400/45 hidden sm:flex',
    duration: 6.8,
    y: [6, -6, 6],
  },
  {
    Icon: Calendar,
    className: 'left-[10%] bottom-24 text-slate-400/50 hidden md:flex',
    duration: 7.2,
    y: [-5, 7, -5],
  },
  {
    Icon: Sparkles,
    className: 'right-[10%] bottom-28 text-amber-500/45 hidden md:flex',
    duration: 5.8,
    y: [5, -6, 5],
  },
];

export function Hero() {
  const handleScrollToAvailability = () => {
    const el = document.getElementById('availability');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="overview"
      className="relative scroll-mt-28 overflow-hidden border-b border-stone-200/80 bg-[#FAF8F5] bg-paper-grid md:scroll-mt-20"
    >
      {/* Subtle floating decorative icons */}
      {FLOATING_MOTIFS.map(({ Icon, className, duration, y }, index) => (
        <motion.div
          key={index}
          aria-hidden="true"
          animate={{ y }}
          transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
          className={`pointer-events-none absolute z-0 items-center justify-center rounded-2xl border border-stone-200/80 bg-white/80 p-2.5 shadow-xs ${className}`}
        >
          <Icon className="h-4 w-4" />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold tracking-wider text-indigo-800">
              <Clock className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>OFFICIAL COMMUNICATION REQUEST • {PORTAL_CONFIG.recipientTitle}</span>
            </span>
            <span className="inline-flex items-center rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-bold tracking-wider text-slate-700">
              24/7 MODE
            </span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#15192B] sm:text-5xl lg:text-6xl">
            WE NEED TO{' '}
            <span className="text-indigo-600 underline decoration-indigo-200 decoration-4 underline-offset-8">
              TALK.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Well, technically, we need to schedule a time when we can talk without waiting several
            business hours for a response.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="mx-auto mt-10 max-w-3xl"
        >
          <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-md shadow-stone-900/5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-[#F5F2EC] px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-800">
                <FileCheck2 className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>FORMAL DISPATCH MEMORANDUM</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span>
                  TO: <strong className="font-bold text-slate-900">{PORTAL_CONFIG.recipientTitle}</strong>
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">
                  FROM:{' '}
                  <strong className="font-bold text-slate-900">{PORTAL_CONFIG.applicantName}</strong>
                </span>
              </div>
            </div>

            <div className="space-y-4 px-5 py-6 text-left text-sm leading-relaxed text-slate-700 sm:px-7 sm:py-7 sm:text-base">
              <p className="font-bold text-slate-900">Dear {PORTAL_CONFIG.recipientAddress},</p>
              <p>
                Following a series of communication delays observed during our recent interactions, I
                have decided to formally investigate your availability for real-time conversations.
              </p>
              <p>
                To ensure improved communication efficiency, kindly review the availability
                agreement below.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  Priority Level: Immediate Attention Requested
                </span>
                <span>Applicant: {PORTAL_CONFIG.applicantName}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <motion.button
              type="button"
              onClick={handleScrollToAvailability}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#15192B] px-7 py-3.5 text-sm font-bold tracking-wider text-white shadow-sm transition-colors duration-200 hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 sm:w-auto"
            >
              <span>REVIEW MY REQUEST</span>
              <ArrowDown
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

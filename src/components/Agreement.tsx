import { motion } from 'framer-motion';
import {
  CalendarRange,
  Clock,
  Coffee,
  FileText,
  MessageCircle,
  Scale,
  Sparkles,
  Zap,
} from 'lucide-react';
import { AGREEMENT_CLAUSES } from '../data/availability';

const CLAUSE_DECOR = [
  { Icon: Clock, accent: 'bg-indigo-50 text-indigo-700 border-indigo-200', highlight: false },
  { Icon: CalendarRange, accent: 'bg-indigo-50 text-indigo-700 border-indigo-200', highlight: false },
  { Icon: Zap, accent: 'bg-indigo-50 text-indigo-700 border-indigo-200', highlight: false },
  { Icon: MessageCircle, accent: 'bg-amber-50 text-amber-800 border-amber-200', highlight: true },
  { Icon: Coffee, accent: 'bg-rose-50 text-rose-800 border-rose-200', highlight: true },
  { Icon: Sparkles, accent: 'bg-emerald-50 text-emerald-800 border-emerald-200', highlight: true },
];

export function Agreement() {
  return (
    <section
      id="agreement"
      className="scroll-mt-28 border-b border-stone-200/80 bg-[#F5F2EC] py-16 sm:py-24 md:scroll-mt-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-slate-700">
            <Scale className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            TERMS OF UNINTERRUPTED CONVERSATION
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#15192B] sm:text-4xl">
            COMMUNICATION AVAILABILITY AGREEMENT
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-10 overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 bg-[#FAF8F5] px-5 py-3.5 text-xs text-slate-600 sm:px-6">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <FileText className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>DOCUMENT ID: CMS-2026-247</span>
            </div>
            <span className="rounded-full border border-stone-200 bg-white px-2.5 py-0.5 font-semibold text-slate-600">
              Status: Pending Madam&apos;s Review
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6">
            {AGREEMENT_CLAUSES.map((clause, idx) => {
              const decor = CLAUSE_DECOR[idx];
              const Icon = decor.Icon;
              return (
                <motion.div
                  key={clause.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -2 }}
                  className={`flex h-full flex-col rounded-xl border p-5 transition-all duration-200 ${
                    decor.highlight
                      ? 'border-stone-200 bg-[#FAF8F5] hover:border-indigo-300'
                      : 'border-stone-200/90 bg-white hover:border-indigo-300'
                  }`}
                >
                  <div className="flex min-h-[28px] items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-7 shrink-0 items-center rounded-md border px-2.5 text-xs font-extrabold tracking-wider ${decor.accent}`}
                    >
                      CLAUSE {clause.number}
                    </span>
                    <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      <span className="truncate">{clause.title}</span>
                    </div>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed font-semibold text-slate-800 sm:text-base">
                    {clause.number}. {clause.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

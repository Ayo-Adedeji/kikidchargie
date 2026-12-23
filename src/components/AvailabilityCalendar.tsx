import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarCheck2, CheckCircle2, Clock, Lock } from 'lucide-react';
import { AVAILABILITY_DAYS, SCHEDULE_METRICS } from '../data/availability';

const METRIC_ACCENTS = [
  { label: 'text-indigo-200', target: 7, suffix: ' / 7' },
  { label: 'text-emerald-200', target: 24, suffix: ' HRS' },
  { label: 'text-amber-200', target: 168, suffix: ' HRS' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 800;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function AvailabilityCalendar() {
  return (
    <section
      id="availability"
      className="scroll-mt-28 border-b border-stone-200/80 bg-white py-16 sm:py-24 md:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#FAF8F5] px-3.5 py-1 text-xs font-bold tracking-wider text-slate-700">
            <CalendarCheck2 className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
            WEEKLY SCHEDULE CONFIGURATION
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#15192B] sm:text-4xl">
            YOUR AVAILABILITY SCHEDULE
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Please review your preconfigured communication schedule.
          </p>
        </motion.div>

        {/* Clean, high-contrast preconfigured status panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-10 rounded-2xl border border-slate-800 bg-[#15192B] p-6 text-white shadow-lg shadow-slate-900/10 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold tracking-wider text-indigo-200">
                <Lock className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                <span>PRECONFIGURED • READ-ONLY</span>
              </div>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                YOUR AVAILABILITY HAS BEEN PRECONFIGURED.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Because apparently, we need to eliminate the possibility of missing each other
                online.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:shrink-0">
              {SCHEDULE_METRICS.map((metric, idx) => {
                const accent = METRIC_ACCENTS[idx];
                return (
                  <motion.div
                    key={metric.label}
                    whileHover={{ y: -2 }}
                    className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5"
                  >
                    <p className={`text-[11px] font-bold tracking-wider ${accent.label}`}>
                      {metric.label}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-white">
                      <AnimatedNumber target={accent.target} suffix={accent.suffix} />
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">{metric.detail}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Weekly Calendar Presentation */}
        <div
          aria-label="Weekly availability schedule showing all 7 days permanently available 24 hours a day"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7"
        >
          {AVAILABILITY_DAYS.map((item, idx) => (
            <motion.article
              key={item.day}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FAF8F5] p-4 shadow-2xs transition-all duration-200 hover:border-indigo-300 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-stone-200/70 pb-3 lg:flex-col lg:items-start lg:gap-2">
                  <span className="text-xs font-extrabold tracking-wider text-slate-900">
                    {item.day}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                    {item.status}
                  </span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span>{item.window}</span>
                  </div>
                  <p className="text-xs text-slate-500">{item.coverage}</p>
                </div>
              </div>

              {/* Clean 24-hour continuous coverage bar */}
              <div className="mt-4 pt-2">
                <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400">
                  <span>00:00</span>
                  <span className="text-indigo-600">24h Active</span>
                  <span>23:59</span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-indigo-100"
                >
                  <div className="h-full w-full rounded-full bg-indigo-600" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Schedule editing is disabled by system policy. All 168 weekly hours are locked to{' '}
          <span className="font-bold text-slate-800">AVAILABLE</span>.
        </p>
      </div>
    </section>
  );
}

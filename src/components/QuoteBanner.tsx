const QUOTE_TEXT = '"We cannot build an exceptional life on occasional effort."';
const QUOTE_ATTRIBUTION = '— Madam herself.';

const REPEATS = [0, 1, 2];

function QuoteTrack({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {REPEATS.map((item) => (
        <div key={item} className="flex items-center gap-8 px-6 sm:gap-12 sm:px-8">
          <p className="whitespace-nowrap text-xs tracking-wide text-slate-200 sm:text-[13px]">
            <span className="font-medium italic text-white">{QUOTE_TEXT}</span>
            <span className="ml-2.5 font-semibold not-italic text-indigo-200">
              {QUOTE_ATTRIBUTION}
            </span>
          </p>
          <span
            className="h-1 w-1 shrink-0 rounded-full bg-indigo-300/60"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

export function QuoteBanner() {
  return (
    <div
      role="region"
      aria-label="Original quote announcement"
      className="relative w-full overflow-hidden border-b border-slate-800 bg-[#15192B] py-2.5 text-slate-100"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#15192B] to-transparent sm:w-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#15192B] to-transparent sm:w-14"
      />

      <div className="animate-marquee-slow flex w-max">
        <QuoteTrack />
        <QuoteTrack ariaHidden />
      </div>
    </div>
  );
}

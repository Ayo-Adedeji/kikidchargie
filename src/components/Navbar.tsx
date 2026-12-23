import { CalendarClock } from 'lucide-react';
import { PORTAL_CONFIG } from '../data/availability';

interface NavbarProps {
  isConfirmed: boolean;
  onReturnToPortal?: () => void;
}

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Availability', href: '#availability' },
  { label: 'Agreement', href: '#agreement' },
];

export function Navbar({ isConfirmed, onReturnToPortal }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#overview"
          onClick={(e) => {
            if (isConfirmed && onReturnToPortal) {
              e.preventDefault();
              onReturnToPortal();
            }
          }}
          className="group flex min-w-0 items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15192B] text-white shadow-xs transition-transform duration-200 group-hover:scale-105">
            <CalendarClock className="h-5 w-5 text-indigo-200" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold leading-tight tracking-wide text-slate-900 sm:text-sm sm:tracking-wider">
              {PORTAL_CONFIG.productName}
            </p>
            <p className="hidden truncate text-xs text-slate-500 sm:block">
              {PORTAL_CONFIG.subtitle}
            </p>
          </div>
        </a>

        {!isConfirmed && (
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-stone-200/60 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 sm:px-3 sm:py-1.5">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
          </span>
          <span className="text-[10px] font-bold tracking-wider text-emerald-800 sm:text-xs">
            <span className="sm:hidden">OPERATIONAL</span>
            <span className="hidden sm:inline">{PORTAL_CONFIG.systemStatus}</span>
          </span>
        </div>
      </div>

      {!isConfirmed && (
        <nav
          aria-label="Mobile navigation"
          className="flex items-center justify-around border-t border-stone-200/70 bg-[#FAF8F5]/80 px-2 py-1.5 md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors active:bg-stone-200/60 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

import { PORTAL_CONFIG } from '../data/availability';

export function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-[#FAF8F5]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-xs font-extrabold tracking-wider text-slate-900">
            {PORTAL_CONFIG.productName}
          </p>
          <p className="mt-1 text-xs text-slate-500">{PORTAL_CONFIG.footerTagline}</p>
        </div>
        <p className="text-xs text-slate-400">{PORTAL_CONFIG.copyright}</p>
      </div>
    </footer>
  );
}

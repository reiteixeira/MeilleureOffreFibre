import { useRef } from "react";

const operators = [
  { name: "Free", image: "images/free.png" },
  { name: "Bouygues Telecom", image: "images/bouygues.png" },
  { name: "SFR", image: "images/sfr.png" },
];

export const DesktopOffers = () => {
  const operatorListRef = useRef<HTMLDivElement>(null);

  const scrollOperators = (direction: -1 | 1) => {
    operatorListRef.current?.scrollBy({ left: direction * 160, behavior: "smooth" });
  };

  return (
    <div className="relative z-10 mt-8 min-w-0 rounded-xl bg-white p-3 text-blue-950 shadow-lg sm:p-4 lg:rounded-2xl lg:p-5">
      <p className="text-center text-xs font-bold leading-5 sm:text-sm">
        Profitez des meilleurs deals sur les box internet
      </p>
      <div className="mt-3 flex min-w-0 items-center gap-1 sm:gap-2">
        <button type="button" onClick={() => scrollOperators(-1)} aria-label="Voir les offres précédentes" className="flex h-10 w-6 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 sm:w-8">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <div ref={operatorListRef} className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto sm:gap-2 md:justify-center lg:justify-start">
          {operators.map((operator) => (
            <div key={operator.name} className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-slate-50 p-2 sm:h-14 sm:w-[72px]">
              <img src={operator.image} alt={operator.name} className="max-h-8 max-w-full object-contain" />
            </div>
          ))}
          <span className="shrink-0 whitespace-nowrap px-1 text-xs font-semibold text-slate-500">+ d'autres</span>
        </div>
        <button type="button" onClick={() => scrollOperators(1)} aria-label="Voir les offres suivantes" className="flex h-10 w-6 shrink-0 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 sm:w-8">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-gray-200 pt-3 text-[11px] font-bold sm:gap-x-3 sm:text-xs">
        <span>✓ Gratuit</span><span className="text-gray-400">/</span>
        <span>✓ 2 minutes</span><span className="text-gray-400">/</span>
        <span>✓ Conseiller dédié</span>
      </div>
    </div>
  );
};

import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { DEMO_CONCEPT_LABEL } from '../data/demos';

interface DemoChromeBarProps {
  demoName: string;
  onBack: () => void;
  onRequestSimilar: (demoName: string) => void;
}

export function DemoChromeBar({
  demoName,
  onBack,
  onRequestSimilar,
}: DemoChromeBarProps) {
  return (
    <div className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 px-4 py-2.5 text-[#172554] shadow-xs sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#172554] transition-colors hover:bg-[#DBEAFE] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to WEBNEX.CNG</span>
        </button>

        <span className="hidden truncate text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B] md:inline-block">
          {DEMO_CONCEPT_LABEL} · {demoName}
        </span>

        <button
          type="button"
          onClick={() => onRequestSimilar(demoName)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Get a Website Like This</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

import {
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  MonitorPlay,
  X,
} from 'lucide-react';
import React, { useEffect } from 'react';
import { SLIDES_META } from '../data/slidesData';

export type ViewMode = 'deck' | 'scroll';

interface DeckControlsProps {
  currentSlide: number;
  totalSlides: number;
  viewMode: ViewMode;
  overviewOpen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectSlide: (index: number) => void;
  onToggleViewMode: (mode: ViewMode) => void;
  onToggleOverview: (open: boolean) => void;
}

export const DeckControls: React.FC<DeckControlsProps> = ({
  currentSlide,
  totalSlides,
  viewMode,
  overviewOpen,
  onPrev,
  onNext,
  onSelectSlide,
  onToggleViewMode,
  onToggleOverview,
}) => {
  const activeMeta = SLIDES_META[currentSlide];
  const progressPct = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <>
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[820px]">
        <div className="relative overflow-hidden rounded-full bg-[#101B30]/88 border border-[#D9B56D]/30 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.65)] px-3 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-4">
          {/* Top hairline progress track */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#F3EFE7]/8">
            <div
              className="h-full bg-gradient-to-r from-[#B88E3D] to-[#D9B56D] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Left: Mode Toggle */}
          <div className="flex items-center gap-1 bg-[#080A0F]/65 p-1 rounded-full border border-[#F3EFE7]/10 shrink-0">
            <button
              type="button"
              onClick={() => onToggleViewMode('deck')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tech text-[10px] tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'deck'
                  ? 'bg-[#D9B56D] text-[#080A0F] font-semibold'
                  : 'text-[#A9B0BC] hover:text-[#F3EFE7]'
              }`}
              title="Slide-by-slide Presentation View"
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Deck</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleViewMode('scroll')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono-tech text-[10px] tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'scroll'
                  ? 'bg-[#D9B56D] text-[#080A0F] font-semibold'
                  : 'text-[#A9B0BC] hover:text-[#F3EFE7]'
              }`}
              title="All 12 Slides Scrollable View"
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">All Slides</span>
            </button>
          </div>

          {/* Center: Slide Prev / Indicator / Next */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onPrev}
              disabled={viewMode === 'deck' && currentSlide === 0}
              aria-label="Previous slide"
              className="w-8 h-8 rounded-full flex items-center justify-center border border-[#F3EFE7]/15 text-[#F3EFE7] hover:border-[#D9B56D] hover:text-[#D9B56D] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onToggleOverview(true)}
              className="flex items-center gap-2 px-3 py-1 rounded-full hover:bg-[#F3EFE7]/8 transition-colors cursor-pointer min-w-0"
              title="Open Slide Overview"
            >
              <span className="font-mono-tech text-[12px] font-semibold text-[#D9B56D] whitespace-nowrap shrink-0">
                {String(currentSlide + 1).padStart(2, '0')} / {totalSlides}
              </span>
              <span className="hidden md:inline text-[12px] text-[#A9B0BC] truncate max-w-[240px]">
                {activeMeta.shortTitle}
              </span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={viewMode === 'deck' && currentSlide === totalSlides - 1}
              aria-label="Next slide"
              className="w-8 h-8 rounded-full flex items-center justify-center border border-[#F3EFE7]/15 text-[#F3EFE7] hover:border-[#D9B56D] hover:text-[#D9B56D] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Slide Index Grid Button */}
          <button
            type="button"
            onClick={() => onToggleOverview(!overviewOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D9B56D]/35 bg-[#080A0F]/65 text-[#D9B56D] font-mono-tech text-[10px] tracking-[0.1em] uppercase hover:bg-[#D9B56D]/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Index</span>
          </button>
        </div>
      </div>

      {overviewOpen && (
        <SlideOverviewModal
          currentSlide={currentSlide}
          onClose={() => onToggleOverview(false)}
          onSelectSlide={(idx) => {
            onSelectSlide(idx);
            onToggleOverview(false);
          }}
        />
      )}
    </>
  );
};

interface SlideOverviewModalProps {
  currentSlide: number;
  onClose: () => void;
  onSelectSlide: (idx: number) => void;
}

const SlideOverviewModal: React.FC<SlideOverviewModalProps> = ({
  currentSlide,
  onClose,
  onSelectSlide,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Presentation slide index"
      className="fixed inset-0 z-50 bg-[#080A0F]/92 backdrop-blur-2xl overflow-y-auto px-6 py-8 md:px-14 md:py-12 animate-slide-reveal"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8 pb-4 border-b border-[#F3EFE7]/12">
          <div>
            <div className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#D9B56D] mb-1">
              Presentation Index · 12 Briefings
            </div>
            <h2 className="font-display text-[32px] font-semibold text-[#F3EFE7]">
              The Game Beyond The Game
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F3EFE7]/25 text-[#F3EFE7] font-mono-tech text-[11px] tracking-wider uppercase hover:border-[#D9B56D] hover:text-[#D9B56D] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Close [ESC]</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SLIDES_META.map((slide, idx) => {
            const isCurrent = idx === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
                className={`group text-left p-5 rounded-[14px] border transition-all cursor-pointer flex flex-col justify-between min-h-[140px] relative overflow-hidden ${
                  isCurrent
                    ? 'bg-[#101B30]/90 border-[#D9B56D] shadow-[0_12px_32px_rgba(217,181,109,0.18)]'
                    : 'bg-[#101B30]/48 border-[#F3EFE7]/12 hover:border-[#D9B56D]/55 hover:bg-[#101B30]/75'
                }`}
              >
                <div className="flex justify-between items-center gap-2 mb-3">
                  <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#D9B56D]">
                    {String(slide.id).padStart(2, '0')} / 12
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#A9B0BC]">
                    {slide.section}
                  </span>
                </div>

                <div>
                  <div className="font-display text-[22px] font-semibold text-[#F3EFE7] group-hover:text-[#D9B56D] transition-colors leading-tight mb-1.5">
                    {slide.title}
                  </div>
                  <div className="text-[12px] text-[#A9B0BC] line-clamp-2">
                    {slide.notes.objective}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

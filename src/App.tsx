import React, { useCallback, useEffect, useRef, useState } from 'react';
import { DeckControls, ViewMode } from './components/DeckNavigation';
import {
  Slide03,
  Slide04,
  Slide05,
} from './components/slides/EvaluationSlides';
import {
  Slide09,
  Slide10,
  Slide11,
  Slide12,
} from './components/slides/FinancialRiskClosingSlides';
import {
  Slide01,
  Slide02,
} from './components/slides/OpeningAndMacroSlides';
import {
  Slide06,
  Slide07,
  Slide08,
} from './components/slides/VehicleAndStrategySlides';
import { SLIDES_META } from './data/slidesData';

const SLIDE_COMPONENTS = [
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09,
  Slide10,
  Slide11,
  Slide12,
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [scrollScale, setScrollScale] = useState(1);
  const [isDesktopStage, setIsDesktopStage] = useState(true);
  const scrollRefs = useRef<(HTMLElement | null)[]>([]);

  const totalSlides = SLIDE_COMPONENTS.length;

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const desktop = vw >= 1024;
      setIsDesktopStage(desktop);
      if (desktop) {
        const availW = vw - 32;
        const availH = vh - 96;
        const nextScale = Math.min(availW / 1280, availH / 720, 1.35);
        setScale(Math.max(nextScale, 0.45));
        setScrollScale(Math.min((vw - 64) / 1280, 1));
      } else {
        setScale(1);
        setScrollScale(1);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const handleSelectSlide = useCallback(
    (index: number) => {
      setCurrentSlide(index);
      if (viewMode === 'scroll') {
        const target = scrollRefs.current[index];
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    },
    [viewMode],
  );

  // Keyboard navigation in Deck Mode
  useEffect(() => {
    if (viewMode !== 'deck' || overviewOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === ' ' && tag !== 'BUTTON') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentSlide(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'g') {
        setOverviewOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, overviewOpen, goNext, goPrev, totalSlides]);

  // Track active slide during scroll mode via IntersectionObserver
  useEffect(() => {
    if (viewMode !== 'scroll') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-slide-index'));
            if (!Number.isNaN(idx)) {
              setCurrentSlide(idx);
            }
          }
        });
      },
      { threshold: 0.45 },
    );

    scrollRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  const ActiveSlideComponent = SLIDE_COMPONENTS[currentSlide];

  return (
    <div className="min-h-screen bg-[#080A0F] text-[#F3EFE7] relative flex flex-col">
      {viewMode === 'deck' ? (
        <main className="w-full flex-1 flex flex-col items-center pb-[84px] pt-3 px-3 sm:px-5 overflow-x-hidden">
          {isDesktopStage ? (
            <div
              className="my-auto relative shrink-0 rounded-[14px] overflow-hidden border border-[#D9B56D]/20 shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
              style={{
                width: `${1280 * scale}px`,
                height: `${720 * scale}px`,
              }}
            >
              <div
                className="origin-top-left"
                style={{
                  width: '1280px',
                  height: '720px',
                  transform: `scale(${scale})`,
                }}
              >
                <div key={currentSlide} className="w-full h-full animate-slide-reveal">
                  <ActiveSlideComponent />
                </div>
              </div>
            </div>
          ) : (
            <div
              key={currentSlide}
              className="my-auto w-full max-w-[820px] rounded-[16px] overflow-hidden border border-[#D9B56D]/20 shadow-[0_20px_60px_rgba(0,0,0,0.75)] animate-slide-reveal"
            >
              <ActiveSlideComponent />
            </div>
          )}
        </main>
      ) : (
        <main className="w-full px-3 sm:px-4 md:px-8 pt-6 md:pt-8 pb-28 space-y-8 md:space-y-10 max-w-[1340px] mx-auto">
          {SLIDE_COMPONENTS.map((SlideComp, idx) => (
            <section
              key={SLIDES_META[idx].id}
              ref={(el) => {
                scrollRefs.current[idx] = el;
              }}
              data-slide-index={idx}
              aria-label={SLIDES_META[idx].title}
              className="w-full flex justify-center"
            >
              {isDesktopStage ? (
                <div
                  className="relative rounded-[14px] overflow-hidden border border-[#D9B56D]/20 shadow-[0_24px_70px_rgba(0,0,0,0.8)]"
                  style={{
                    width: `${1280 * scrollScale}px`,
                    height: `${720 * scrollScale}px`,
                  }}
                >
                  <div
                    className="origin-top-left"
                    style={{
                      width: '1280px',
                      height: '720px',
                      transform: `scale(${scrollScale})`,
                    }}
                  >
                    <SlideComp />
                  </div>
                </div>
              ) : (
                <div className="w-full max-w-[820px] rounded-[16px] overflow-hidden border border-[#D9B56D]/20 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
                  <SlideComp />
                </div>
              )}
            </section>
          ))}
        </main>
      )}

      <DeckControls
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        viewMode={viewMode}
        overviewOpen={overviewOpen}
        onPrev={() => {
          if (viewMode === 'scroll') {
            handleSelectSlide(Math.max(0, currentSlide - 1));
          } else {
            goPrev();
          }
        }}
        onNext={() => {
          if (viewMode === 'scroll') {
            handleSelectSlide(Math.min(totalSlides - 1, currentSlide + 1));
          } else {
            goNext();
          }
        }}
        onSelectSlide={handleSelectSlide}
        onToggleViewMode={(mode) => {
          setViewMode(mode);
          if (mode === 'scroll') {
            setTimeout(() => {
              const target = scrollRefs.current[currentSlide];
              if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 60);
          }
        }}
        onToggleOverview={setOverviewOpen}
      />
    </div>
  );
}

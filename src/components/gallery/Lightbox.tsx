import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import type { DesignWork } from '../../types';
import { cn } from '../../utils/cn';

interface LightboxProps {
  items: DesignWork[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [slideState, setSlideState] = useState<{
    itemId: string;
    index: number;
  }>({ itemId: '', index: 0 });

  const activeItem =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
      ? items[activeIndex]
      : null;

  const slides =
    activeItem?.gallery && activeItem.gallery.length > 0
      ? activeItem.gallery
      : activeItem
        ? [
            {
              src: activeItem.image,
              alt: activeItem.alt,
              label: activeItem.title,
              width: activeItem.width,
              height: activeItem.height,
            },
          ]
        : [];

  const slideIndex =
    activeItem && slideState.itemId === activeItem.id
      ? Math.min(slideState.index, Math.max(0, slides.length - 1))
      : 0;
  const currentSlide = slides[slideIndex] ?? null;

  const handleStepPrev = useCallback(() => {
    if (!activeItem) return;
    if (slides.length > 1 && slideIndex > 0) {
      setSlideState({ itemId: activeItem.id, index: slideIndex - 1 });
      return;
    }
    onPrev();
  }, [activeItem, slides.length, slideIndex, onPrev]);

  const handleStepNext = useCallback(() => {
    if (!activeItem) return;
    if (slides.length > 1 && slideIndex < slides.length - 1) {
      setSlideState({ itemId: activeItem.id, index: slideIndex + 1 });
      return;
    }
    onNext();
  }, [activeItem, slides.length, slideIndex, onNext]);

  useEffect(() => {
    if (!activeItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        handleStepPrev();
      } else if (event.key === 'ArrowRight') {
        handleStepNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [activeItem, onClose, handleStepPrev, handleStepNext]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && currentSlide && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — ${activeItem.category}`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C0C0C]/95 p-4 sm:p-8 backdrop-blur-md"
          onClick={onClose}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#A0A0A0]">
                <span className="text-[#D4FA52]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <span>·</span>
                <span>{activeItem.category}</span>
                {slides.length > 1 && (
                  <>
                    <span>·</span>
                    <span className="text-[#F5F5F5]">
                      {currentSlide.label} ({slideIndex + 1}/{slides.length})
                    </span>
                  </>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#303030] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Image Container */}
            <div className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#303030] bg-[#141414]">
              <img
                src={currentSlide.src}
                alt={currentSlide.alt}
                width={currentSlide.width}
                height={currentSlide.height}
                className="max-h-[52vh] sm:max-h-[60vh] w-auto object-contain"
              />

              {(items.length > 1 || slides.length > 1) && (
                <>
                  <button
                    type="button"
                    onClick={handleStepPrev}
                    aria-label="Previous design work"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#303030] bg-[#0C0C0C]/85 text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleStepNext}
                    aria-label="Next design work"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#303030] bg-[#0C0C0C]/85 text-[#F5F5F5] transition-colors hover:border-[#D4FA52] hover:text-[#D4FA52]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Series Thumbnails (when item has multiple pieces) */}
            {slides.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {slides.map((slide, idx) => {
                  const isActive = idx === slideIndex;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() =>
                        setSlideState({ itemId: activeItem.id, index: idx })
                      }
                      className={cn(
                        'flex shrink-0 items-center gap-2.5 rounded-xl border p-1.5 pr-3 text-left transition-colors',
                        isActive
                          ? 'border-[#D4FA52] bg-[#171717] text-[#F5F5F5]'
                          : 'border-[#303030] bg-[#121212] text-[#A0A0A0] hover:border-[#F5F5F5]/40 hover:text-[#F5F5F5]'
                      )}
                    >
                      <img
                        src={slide.src}
                        alt=""
                        width={48}
                        height={36}
                        className="h-9 w-12 rounded-md object-cover bg-[#0C0C0C]"
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Metadata Footer */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
                  {activeItem.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.12em] text-[#A0A0A0]">
                  {activeItem.context}
                </p>
              </div>
              {activeItem.description && (
                <p className="max-w-lg text-sm leading-relaxed text-[#A0A0A0]">
                  {activeItem.description}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

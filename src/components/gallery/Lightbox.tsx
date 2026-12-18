import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import type { DesignGallerySlide, DesignWork } from '../../types';

interface LightboxProps {
  items: DesignWork[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function ArtworkImage({ slide }: { slide: DesignGallerySlide }) {
  const [display, setDisplay] = useState(slide);
  const [failed, setFailed] = useState('');
  useEffect(() => {
    if (display.src === slide.src) return;
    let active = true;
    const next = new Image();
    next.src = slide.src;
    next.decode().then(() => { if (active) setDisplay(slide); }, () => { if (active) setFailed(slide.src); });
    return () => { active = false; };
  }, [display.src, slide]);
  return (
    <>
      <img src={display.src} alt={display.alt} width={display.width} height={display.height} draggable={false} />
      {failed === slide.src && display.src !== slide.src && <p role="status">Image unavailable</p>}
    </>
  );
}

function ArtworkViewer({ items, activeIndex, onClose, onPrev, onNext }: LightboxProps & { activeIndex: number }) {
  const reduced = usePrefersReducedMotion();
  const close = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const active = items[activeIndex];
  const [selection, setSelection] = useState({ id: '', index: 0 });
  const slides = active.gallery?.length ? active.gallery : [{
    src: active.image, alt: active.alt, label: active.title, width: active.width, height: active.height,
  }];
  const index = selection.id === active.id ? selection.index : 0;
  const slide = slides[index];
  const change = (step: -1 | 1) => {
    const next = index + step;
    if (next >= 0 && next < slides.length) setSelection({ id: active.id, index: next });
    else {
      setSelection({ id: '', index: 0 });
      if (step < 0) onPrev();
      else onNext();
    }
  };

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    close.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div
      className="studio-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.36 }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          change(event.key === 'ArrowLeft' ? -1 : 1);
        }
        if (event.key === 'Tab') {
          const buttons = event.currentTarget.querySelectorAll('button');
          const first = buttons[0];
          const last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }
      }}
    >
      <div className="studio-viewer-inner" data-lenis-prevent>
        <header>
          <span className="studio-mono">{active.category} / {index + 1} of {slides.length}</span>
          <button type="button" ref={close} aria-label="Close artwork viewer" onClick={onClose}><X size={21} /></button>
        </header>
        <div
          className="studio-viewer-image"
          onTouchStart={(event) => {
            const start = event.touches.length === 1 ? event.touches[0] : null;
            if (!start) {
              touch.current = null;
              return;
            }
            touch.current = { x: start.clientX, y: start.clientY };
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={(event) => {
            const start = touch.current;
            touch.current = null;
            const end = event.changedTouches[0];
            if (!start || !end || event.touches.length > 0) return;
            const x = end.clientX - start.x;
            const y = end.clientY - start.y;
            if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.25) change(x < 0 ? 1 : -1);
          }}
        >
          <ArtworkImage slide={slide} />
          <button type="button" aria-label="Previous artwork" onClick={() => change(-1)}><ChevronLeft /></button>
          <button type="button" aria-label="Next artwork" onClick={() => change(1)}><ChevronRight /></button>
        </div>
        {slides.length > 1 && <div className="studio-viewer-slides studio-mono" role="group" aria-label="Artwork in this collection">
          {slides.map((item, itemIndex) => (
            <button type="button" key={item.src} aria-pressed={index === itemIndex} onClick={() => setSelection({ id: active.id, index: itemIndex })}>{item.label}</button>
          ))}
        </div>}
        <footer>
          <div><h3>{active.title}</h3><span className="studio-mono">{active.context}</span></div>
          {active.description && <p>{active.description}</p>}
        </footer>
      </div>
    </motion.div>
  );
}

export function Lightbox({ activeIndex, ...props }: LightboxProps) {
  return (
    <AnimatePresence>
      {activeIndex !== null && props.items[activeIndex] && <ArtworkViewer key="artwork-viewer" activeIndex={activeIndex} {...props} />}
    </AnimatePresence>
  );
}

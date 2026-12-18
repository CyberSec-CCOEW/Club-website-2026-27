import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './DiagonalImageStack.css';

const IMAGES = [
  {
    id: 'sos',
    src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    tag: 'UPCOMING',
    label: 'SOS',
    description: 'A murder mystery cybersecurity challenge',
  },
  {
    id: 'web-security',
    src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    tag: 'PAST',
    label: 'Web Security',
    description: 'Cyber Security Month workshop · 16 October 2026',
  },
  {
    id: 'ctf-innovation',
    src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    tag: 'PAST',
    label: 'CTF Innovation',
    description: 'College annual technical fest · Superhero theme',
  },
];

const frameTransition = { type: 'spring', stiffness: 240, damping: 30, mass: 0.9 };
const LEAVE_GUARD_MS = 350;
const LEAVE_GRACE_MS = 260;
const REOPEN_COOLDOWN_MS = 260;

export default function DiagonalImageStack() {
  const [activeIndex, setActiveIndex] = useState(null);
  const openedAtRef = useRef(-1000);
  const closedAtRef = useRef(-1000);
  const leaveTimerRef = useRef(null);

  const cancelLeave = useCallback(() => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const openImage = useCallback((index) => {
    if (performance.now() - closedAtRef.current < REOPEN_COOLDOWN_MS) return;
    cancelLeave();
    openedAtRef.current = performance.now();
    setActiveIndex(index);
  }, [cancelLeave]);

  const closeImage = useCallback(() => {
    cancelLeave();
    closedAtRef.current = performance.now();
    setActiveIndex(null);
  }, [cancelLeave]);

  const stepImage = useCallback((direction) => {
    // Keep the overlay open and just swap the zoomed frame. The frame is
    // re-keyed by image id so framer-motion can animate from the matching
    // stacked card into the centre of the screen for the new image.
    cancelLeave();
    openedAtRef.current = performance.now();
    setActiveIndex((current) => {
      if (current === null) return current;
      return (current + direction + IMAGES.length) % IMAGES.length;
    });
  }, [cancelLeave]);

  const handleFrameLeave = useCallback(() => {
    // Ignore the first pointer-leave right after the zoom opens so the
    // layout animation is never cancelled by the mouse leaving mid-flight.
    if (performance.now() - openedAtRef.current < LEAVE_GUARD_MS) return;
    // Small grace period so travelling from the image to the prev/next
    // arrows never dismisses the viewer mid-click.
    cancelLeave();
    leaveTimerRef.current = window.setTimeout(closeImage, LEAVE_GRACE_MS);
  }, [cancelLeave, closeImage]);

  const handleFrameEnter = useCallback(() => {
    cancelLeave();
  }, [cancelLeave]);

  useEffect(() => cancelLeave, [cancelLeave]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeImage();
      if (event.key === 'ArrowRight') stepImage(1);
      if (event.key === 'ArrowLeft') stepImage(-1);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeImage, stepImage]);

  const activeImage = activeIndex === null ? null : IMAGES[activeIndex];

  return (
    <div className={`diag-stack${activeIndex !== null ? ' diag-stack--expanded' : ''}`}>
      <span className="diag-stack__beam" aria-hidden="true" />

      {IMAGES.map((image, index) => {
        const isActive = activeIndex === index;
        const isDimmed = activeIndex !== null && !isActive;

        return (
          <button
            key={image.id}
            type="button"
            className={`diag-stack__card diag-stack__card--${index + 1}${isDimmed ? ' is-dimmed' : ''}`}
            onMouseEnter={() => openImage(index)}
            onFocus={() => openImage(index)}
            onClick={() => openImage(index)}
            aria-label={`Magnify ${image.label}`}
            aria-haspopup="dialog"
          >
            {!isActive && (
              <motion.span
                className="diag-stack__frame"
                layoutId={`diag-frame-${image.id}`}
                transition={frameTransition}
              >
                <img src={image.src} alt="" decoding="async" draggable="false" />
                <span className="diag-stack__tag">{image.tag}</span>
                <span className="diag-stack__label">{image.label}</span>
              </motion.span>
            )}
          </button>
        );
      })}

      {createPortal(
        activeImage && (
          <div
            className="diag-zoom"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeImage.label} preview`}
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) closeImage();
            }}
          >
            <motion.div
              key={activeImage.id}
              className="diag-zoom__frame"
              layoutId={`diag-frame-${activeImage.id}`}
              transition={frameTransition}
              onMouseEnter={handleFrameEnter}
              onMouseLeave={handleFrameLeave}
            >
              <img src={activeImage.src} alt={activeImage.label} decoding="async" draggable="false" />
              <span className="diag-zoom__scrim" aria-hidden="true" />
              <span className="diag-zoom__sheen" aria-hidden="true" />

              <span className="diag-zoom__count" aria-hidden="true">
                {String(activeIndex + 1).padStart(2, '0')}
                <em>/ {String(IMAGES.length).padStart(2, '0')}</em>
              </span>

              <div className="diag-zoom__caption" aria-live="polite">
                <span className="diag-zoom__tag">{activeImage.tag}</span>
                <p>{activeImage.label}</p>
                <span className="diag-zoom__hint">{activeImage.description}</span>
                <br />
                <span className="diag-zoom__hint">
                  Use the arrows or ← → keys · Esc to close
                </span>
              </div>

              <button
                type="button"
                className="diag-zoom__close"
                onClick={closeImage}
                aria-label="Close preview"
              >
                <X size={18} />
              </button>

              <button
                type="button"
                className="diag-zoom__nav diag-zoom__nav--prev"
                onClick={() => stepImage(-1)}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="diag-zoom__nav diag-zoom__nav--next"
                onClick={() => stepImage(1)}
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </div>
        ),
        document.body
      )}
    </div>
  );
}

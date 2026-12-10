import { useCallback, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TEAM_PAIRS } from '../data/teamData.js';
import HoloCard from './HoloCard.jsx';
import './TeamCarousel.css';

const PAIR_COUNT = TEAM_PAIRS.length;
const PAIR_SPREAD_DEG = 19;

function getWrappedIndex(step) {
  return ((step % PAIR_COUNT) + PAIR_COUNT) % PAIR_COUNT;
}

function getAngularDistance(degA, degB) {
  const diff = (((degA - degB) % 360) + 540) % 360 - 180;
  return Math.abs(diff);
}

export default function TeamCarousel({
  standalone = false,
  step: controlledStep,
  onStepChange,
  onSelectMember,
}) {
  const [internalStep, setInternalStep] = useState(0);
  const [selectingId, setSelectingId] = useState(null);
  const prefersReducedMotion = useReducedMotion();
  const touchStartRef = useRef({ x: 0, y: 0 });

  const step = controlledStep !== undefined ? controlledStep : internalStep;
  const updateStep = useCallback(
    (updater) => {
      if (onStepChange) {
        onStepChange(updater);
      } else {
        setInternalStep(updater);
      }
    },
    [onStepChange]
  );

  const activePairIndex = getWrappedIndex(step);
  const activePair = TEAM_PAIRS[activePairIndex];
  const ringAngle = -step * 90;

  const goNext = useCallback(() => {
    updateStep((prev) => prev + 1);
  }, [updateStep]);

  const goPrev = useCallback(() => {
    updateStep((prev) => prev - 1);
  }, [updateStep]);

  const handleCardSelect = useCallback(
    (member) => {
      if (!onSelectMember || selectingId) return;
      if (prefersReducedMotion) {
        onSelectMember(member);
        return;
      }
      setSelectingId(member.id);
      setTimeout(() => {
        setSelectingId(null);
        onSelectMember(member);
      }, 240);
    },
    [onSelectMember, prefersReducedMotion, selectingId]
  );

  const handleStageKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section
      className={`team-carousel-section ${standalone ? 'team-carousel-section--standalone' : ''}`}
      aria-label="Club Leadership Holographic Carousel"
      onKeyDown={handleStageKeyDown}
    >
      <div className="container team-carousel__header">
        <span className="eyebrow">
          <span className="status-dot" />
          LEADERSHIP / PAIR 0{activePairIndex + 1} OF 0{PAIR_COUNT}
        </span>
        <h2 className="team-carousel__title">{activePair.label}</h2>
      </div>

      <div className="team-carousel__stage">
        <button
          type="button"
          className="carousel-side-arrow carousel-side-arrow--prev"
          onClick={goPrev}
          aria-label="Previous leadership pair"
        >
          <ChevronLeft size={24} />
        </button>

        <div
          className={`team-carousel__viewport ${prefersReducedMotion ? 'team-carousel__viewport--reduced' : ''}`}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Team leadership pairs. Use left and right arrow keys to rotate."
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="team-carousel__ring"
            style={{ '--ring-angle': `${ringAngle}deg` }}
          >
            {TEAM_PAIRS.flatMap((pair) =>
              pair.members.map((member, slotIdx) => {
                const baseAngle = pair.pairIndex * 90 + (slotIdx === 0 ? -PAIR_SPREAD_DEG : PAIR_SPREAD_DEG);
                const worldAngle = baseAngle + ringAngle;
                const distFromFront = getAngularDistance(worldAngle, 0);
                const isFront = pair.pairIndex === activePairIndex;

                let depthScale = 0.72;
                let depthOpacity = 0.18;
                let depthBrightness = 0.52;

                if (isFront) {
                  depthScale = 1;
                  depthOpacity = 1;
                  depthBrightness = 1;
                } else if (distFromFront < 120) {
                  depthScale = 0.84;
                  depthOpacity = 0.42;
                  depthBrightness = 0.68;
                }

                const counterAngle = -(baseAngle + ringAngle);

                return (
                  <div
                    key={member.id}
                    className={`carousel-slot ${isFront ? 'carousel-slot--front' : 'carousel-slot--back'} ${
                      selectingId === member.id ? 'carousel-slot--selecting' : ''
                    }`}
                    aria-hidden={!isFront}
                    inert={!isFront ? '' : undefined}
                    style={{
                      '--slot-angle': `${baseAngle}deg`,
                      '--counter-angle': `${counterAngle}deg`,
                      '--depth-scale': depthScale,
                      '--depth-opacity': depthOpacity,
                      '--depth-brightness': depthBrightness,
                      zIndex: isFront ? 10 : distFromFront < 120 ? 5 : 1,
                    }}
                  >
                    <HoloCard
                      member={member}
                      isFront={isFront}
                      floatDelay={`${(pair.pairIndex * 2 + slotIdx) * 0.45}s`}
                      reducedMotion={Boolean(prefersReducedMotion)}
                      onSelect={handleCardSelect}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>

        <button
          type="button"
          className="carousel-side-arrow carousel-side-arrow--next"
          onClick={goNext}
          aria-label="Next leadership pair"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}

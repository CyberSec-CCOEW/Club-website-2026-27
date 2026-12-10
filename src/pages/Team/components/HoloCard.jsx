import { useCallback, useRef } from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import './HoloCard.css';

export default function HoloCard({
  member,
  isFront,
  floatDelay = '0s',
  reducedMotion = false,
  onSelect,
}) {
  const tiltRef = useRef(null);
  const rafRef = useRef(null);

  const handlePointerMove = useCallback(
    (event) => {
      if (!isFront || reducedMotion) return;
      const el = tiltRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;

      const clampedX = Math.max(0, Math.min(1, nx));
      const clampedY = Math.max(0, Math.min(1, ny));

      const rotateY = (clampedX - 0.5) * 18;
      const rotateX = (0.5 - clampedY) * 16;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
        el.style.setProperty('--mx', `${(clampedX * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(clampedY * 100).toFixed(1)}%`);
        el.style.setProperty('--holo-opacity', '1');
      });
    },
    [isFront, reducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    const el = tiltRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
    el.style.setProperty('--holo-opacity', '0');
  }, []);

  const handleKeyDown = (event) => {
    if (!isFront) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(member);
    }
  };

  return (
    <div
      className={`holo-card-float ${isFront ? 'holo-card-float--front' : ''}`}
      style={{ '--float-delay': floatDelay }}
    >
      <div
        ref={tiltRef}
        className={`holo-card holo-card--${member.accent} ${isFront ? 'holo-card--front' : ''}`}
        role={isFront ? 'button' : undefined}
        tabIndex={isFront ? 0 : -1}
        aria-label={isFront ? `${member.designation}, ${member.name}` : undefined}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => isFront && onSelect?.(member)}
        onKeyDown={handleKeyDown}
      >
        <div className="holo-card__foil" aria-hidden="true" />
        <div className="holo-card__glare" aria-hidden="true" />
        <div className="holo-card__border-glow" aria-hidden="true" />

        <div className="holo-card__inner">
          <header className="holo-card__top">
            <span className="holo-card__id">{member.personnelId}</span>
            <span className="holo-card__tier">
              <ShieldCheck size={12} />
              {member.clearance}
            </span>
          </header>

          <div className="holo-card__portrait-frame">
            <span className="holo-card__bracket holo-card__bracket--tl" aria-hidden="true" />
            <span className="holo-card__bracket holo-card__bracket--tr" aria-hidden="true" />
            <span className="holo-card__bracket holo-card__bracket--bl" aria-hidden="true" />
            <span className="holo-card__bracket holo-card__bracket--br" aria-hidden="true" />
            <svg
              className="holo-card__avatar"
              viewBox="0 0 120 120"
              role="img"
              aria-label={`${member.designation} portrait placeholder`}
            >
              <defs>
                <linearGradient id={`grad-${member.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="52" fill="rgba(3, 9, 20, 0.72)" stroke={`url(#grad-${member.id})`} strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="60" cy="46" r="18" fill="none" stroke={`url(#grad-${member.id})`} strokeWidth="1.8" />
              <path
                d="M28 96 C32 76, 44 68, 60 68 C76 68, 88 76, 92 96"
                fill="none"
                stroke={`url(#grad-${member.id})`}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="holo-card__scan-sheen" aria-hidden="true" />
          </div>

          <div className="holo-card__meta">
            <span className="holo-card__dept">{member.department}</span>
            <h3 className="holo-card__name">{member.name}</h3>
            <p className="holo-card__role">{member.designation}</p>
          </div>

          <footer className="holo-card__footer">
            <span className="holo-card__status">
              <span className="holo-card__status-dot" />
              NODE READY
            </span>
            <span className="holo-card__access">
              PROFILE <ChevronRight size={13} />
            </span>
          </footer>
        </div>
      </div>

      <div className="holo-platform" aria-hidden="true">
        <span className="holo-platform__ring holo-platform__ring--outer" />
        <span className="holo-platform__ring holo-platform__ring--inner" />
        <span className="holo-platform__beam" />
      </div>
    </div>
  );
}

import { useCallback, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Sparkles } from 'lucide-react';
import './OperativeCard.css';

export default function OperativeCard({ operative, floatDelay = '0s' }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion) return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      const rotateY = (nx - 0.5) * 14;
      const rotateX = (0.5 - ny) * 12;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
        el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
        el.style.setProperty('--holo-opacity', '1');
      });
    },
    [prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
    el.style.setProperty('--holo-opacity', '0');
  }, []);

  return (
    <div className="operative-float" style={{ '--float-delay': floatDelay }}>
      <article
        ref={cardRef}
        className={`operative-card operative-card--${operative.accent}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="operative-card__foil" aria-hidden="true" />
        <div className="operative-card__glare" aria-hidden="true" />

        <div className="operative-card__inner">
          <header className="operative-card__top">
            <span className="operative-card__id">{operative.personnelId}</span>
            <span className="operative-card__ability-pill">
              <Sparkles size={11} />
              {operative.ability}
            </span>
          </header>

          <div className="operative-card__portrait">
            <svg
              className="operative-card__avatar"
              viewBox="0 0 100 100"
              role="img"
              aria-label={`${operative.name} portrait placeholder`}
            >
              <defs>
                <linearGradient id={`op-grad-${operative.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="rgba(3, 9, 20, 0.72)"
                stroke={`url(#op-grad-${operative.id})`}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <circle cx="50" cy="39" r="14" fill="none" stroke={`url(#op-grad-${operative.id})`} strokeWidth="1.6" />
              <path
                d="M25 80 C28 63, 38 57, 50 57 C62 57, 72 63, 75 80"
                fill="none"
                stroke={`url(#op-grad-${operative.id})`}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="operative-card__body">
            <h3 className="operative-card__name">{operative.name}</h3>
            <p className="operative-card__role">{operative.role}</p>
          </div>

          {(operative.socials?.github || operative.socials?.linkedin) && (
            <footer className="operative-card__socials">
              {operative.socials.github && (
                <a
                  href={operative.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${operative.name} GitHub`}
                >
                  <Github size={15} />
                </a>
              )}
              {operative.socials.linkedin && (
                <a
                  href={operative.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${operative.name} LinkedIn`}
                >
                  <Linkedin size={15} />
                </a>
              )}
            </footer>
          )}
        </div>
      </article>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import './BiometricPortrait.css';

export default function BiometricPortrait({ member }) {
  const prefersReducedMotion = useReducedMotion();
  const [scanProgress, setScanProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [verified, setVerified] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setScanProgress(100);
      setVerified(true);
      return undefined;
    }

    setScanProgress(0);
    setVerified(false);

    const duration = 2000;
    const start = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setScanProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVerified(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [member.id, prefersReducedMotion]);

  return (
    <div
      className={`biometric-portrait ${verified ? 'biometric-portrait--verified' : ''}`}
      aria-label={`Biometric portrait display for ${member.designation}`}
    >
      <div className="biometric-portrait__ambient" aria-hidden="true" />

      <div className="biometric-portrait__frame">
        {/* Corner scanning brackets */}
        <span className="bio-bracket bio-bracket--tl" aria-hidden="true" />
        <span className="bio-bracket bio-bracket--tr" aria-hidden="true" />
        <span className="bio-bracket bio-bracket--bl" aria-hidden="true" />
        <span className="bio-bracket bio-bracket--br" aria-hidden="true" />

        {/* Large standalone portrait */}
        <div className="biometric-portrait__media">
          <svg
            className="biometric-portrait__avatar"
            viewBox="0 0 240 280"
            role="img"
            aria-label={`${member.designation} portrait placeholder`}
          >
            <defs>
              <linearGradient id={`bio-grad-${member.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.9" />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <circle
              cx="120"
              cy="102"
              r="48"
              fill="rgba(0, 229, 255, 0.06)"
              stroke={`url(#bio-grad-${member.id})`}
              strokeWidth="2.2"
            />
            <path
              d="M42 246 C50 186, 82 164, 120 164 C158 164, 190 186, 198 246"
              fill="rgba(168, 85, 247, 0.06)"
              stroke={`url(#bio-grad-${member.id})`}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Decorative facial wireframe mesh overlay (fades after scan completes) */}
        <svg
          className="biometric-portrait__wireframe"
          viewBox="0 0 240 280"
          aria-hidden="true"
        >
          <polygon
            points="120,56 154,82 150,126 120,148 90,126 86,82"
            fill="none"
            stroke="rgba(0, 229, 255, 0.55)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <line x1="86" y1="98" x2="154" y2="98" stroke="rgba(0, 229, 255, 0.45)" strokeWidth="0.9" />
          <line x1="120" y1="56" x2="120" y2="148" stroke="rgba(0, 229, 255, 0.45)" strokeWidth="0.9" />
          <circle cx="102" cy="96" r="6" fill="none" stroke="rgba(0, 229, 255, 0.65)" strokeWidth="1" />
          <circle cx="138" cy="96" r="6" fill="none" stroke="rgba(0, 229, 255, 0.65)" strokeWidth="1" />
        </svg>

        {/* Animated scanning grid */}
        <div className="biometric-portrait__grid" aria-hidden="true" />

        {/* Horizontal laser scanning line */}
        {!prefersReducedMotion && !verified && (
          <div className="biometric-portrait__laser" aria-hidden="true" />
        )}

        {/* Top & bottom HUD telemetry */}
        <div className="biometric-portrait__hud-top" aria-hidden="true">
          <span>ID // {member.personnelId}</span>
          <span>NODE // {member.clearance}</span>
        </div>

        <div className="biometric-portrait__hud-bottom">
          {verified ? (
            <span className="bio-status bio-status--verified">
              <ShieldCheck size={14} />
              IDENTITY VERIFIED
            </span>
          ) : (
            <span className="bio-status bio-status--scanning">
              SCANNING BIOMETRICS... {scanProgress}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

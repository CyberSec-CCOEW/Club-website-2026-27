import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';

const SESSION_KEY = 'ccoew_learn_boot_seen';
const DURATION_MS = 2000;

export default function BootScreen() {
  const reduced = Boolean(useReducedMotion());
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;

    if (reduced) {
      setProgress(100);
      const id = window.setTimeout(dismiss, 450);
      return () => window.clearTimeout(id);
    }

    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / DURATION_MS) * 100);
      setProgress(pct);
      if (elapsed >= DURATION_MS) {
        dismiss();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, reduced]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  const modal = (
    <div className="learn-page">
      <AnimatePresence>
        {visible && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Initialising secure connection"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.05 : 0.35, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050B1A]/95 px-4 backdrop-blur-md"
          >
            <div className="learn-glass-card relative w-full max-w-md overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[.2em] text-[#00E5FF]">
                  <ShieldCheck size={15} />
                  CCOEW // LEARN HUD
                </span>
                <button
                  type="button"
                  onClick={dismiss}
                  className="inline-flex items-center gap-1 rounded border border-white/15 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
                >
                  Skip <X size={12} />
                </button>
              </div>

              <div className="mt-6 font-mono text-sm text-white">
                Initialising secure connection
                <span className={reduced ? '' : 'learn-blink'}>_</span>
              </div>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#A9B8D6]">
                <span>TLS_HANDSHAKE // MODULE_SYNC</span>
                <span className="text-[#00E5FF]">{Math.round(progress)}%</span>
              </div>

              <div
                className="mt-3 h-2 w-full overflow-hidden rounded-full border border-[#00E5FF]/25 bg-[#07132c]"
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.75)] transition-[width] duration-75"
                />
              </div>

              <div className="mt-4 font-mono text-[10px] text-slate-400">
                Press Esc or click Skip to enter immediately
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal;
}

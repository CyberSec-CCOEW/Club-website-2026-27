import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HelpCircle, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { GlitchTitle, RippleButton } from './LearnUI.jsx';

const CIPHERTEXT = 'VHFUHW';
const ANSWER = 'SECRET';

export default function CipherChallenge() {
  const reduced = Boolean(useReducedMotion());
  const [guess, setGuess] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'granted'
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = guess.trim().toUpperCase();
    if (!normalized) return;

    if (normalized === ANSWER) {
      setStatus('granted');
    } else {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setGuess('');
    setStatus('idle');
    setShowHint(false);
  };

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="learn-glass-card group relative mt-7 overflow-hidden p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[.16em] text-[#00E5FF]">
          {status === 'granted' ? <ShieldCheck size={15} className="text-[#22FF88]" /> : <Lock size={15} />}
          <span>TRY A CHALLENGE // CAESAR CIPHER</span>
        </div>
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          aria-expanded={showHint}
          className="inline-flex items-center gap-1 rounded border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-2.5 py-1 font-mono text-[10px] text-violet-200 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
        >
          <HelpCircle size={12} />
          {showHint ? 'Hide hint' : 'Hint'}
        </button>
      </div>

      <h3 className="mt-3 font-display text-lg font-semibold text-white">
        <GlitchTitle reduced={reduced}>Decode the Intercepted Word</GlitchTitle>
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-[#A9B8D6]">
        Each letter below was shifted forward by <span className="font-mono text-[#00E5FF]">3</span>{' '}
        positions in the alphabet. Shift it back to unlock access:
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div
          aria-label={`Ciphertext ${CIPHERTEXT}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#00E5FF]/35 bg-[#07132c] px-4 py-2 font-mono text-lg font-bold tracking-[.28em] text-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.18)]"
        >
          {CIPHERTEXT}
        </div>
        {showHint && (
          <span className="font-mono text-xs text-violet-200">
            V → S, H → E, F → C ...
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        {status === 'granted' ? (
          <motion.div
            key="granted"
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.35, ease: 'easeOut' }}
            className="relative mt-5 overflow-hidden rounded-xl border border-[#22FF88]/60 bg-[#22FF88]/10 p-4 shadow-[0_0_24px_rgba(34,255,136,0.28)]"
            role="status"
            aria-live="polite"
          >
            {!reduced && (
              <motion.div
                aria-hidden="true"
                initial={{ x: '-110%', opacity: 0.9 }}
                animate={{ x: '130%', opacity: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#22FF88]/35 to-transparent"
              />
            )}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-sm font-bold tracking-[.2em] text-[#22FF88]">
                  <ShieldCheck size={18} />
                  ACCESS GRANTED
                </div>
                <div className="mt-1 text-xs text-slate-200">
                  Decoded <span className="font-mono text-[#00E5FF]">{CIPHERTEXT}</span> →{' '}
                  <span className="font-mono font-semibold text-[#22FF88]">{ANSWER}</span> (Caesar shift -3).
                </div>
              </div>
              <RippleButton
                reduced={reduced}
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#22FF88]/40 bg-[#22FF88]/10 px-3 py-1.5 font-mono text-xs text-[#22FF88] transition hover:bg-[#22FF88]/20"
              >
                <RotateCcw size={13} />
                Reset
              </RippleButton>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            animate={
              !reduced && status === 'error'
                ? { x: [0, -6, 6, -4, 4, 0] }
                : undefined
            }
            transition={{ duration: 0.32 }}
            className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center"
          >
            <input
              type="text"
              value={guess}
              onChange={(e) => {
                setGuess(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="Enter decoded word..."
              aria-label="Decoded Caesar cipher word"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              className="w-full rounded-md border border-[#00E5FF]/30 bg-[#07132c] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none sm:max-w-xs"
            />
            <RippleButton
              type="submit"
              reduced={reduced}
              className="rounded-md bg-[#00E5FF] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#050B1A] shadow-[0_0_18px_rgba(0,229,255,0.18)] transition hover:brightness-110"
            >
              DECRYPT
            </RippleButton>
            {status === 'error' && (
              <span className="font-mono text-xs text-[#FFB020]" role="alert">
                ACCESS DENIED — shift each letter back 3 places.
              </span>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

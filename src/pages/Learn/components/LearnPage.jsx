import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import Modules from './Modules.jsx';
import Paths from './Paths.jsx';
import Roadmap from './Roadmap.jsx';

export default function LearnPage({ tab }) {
  const { slug } = useParams();
  const reduced = Boolean(useReducedMotion());
  const prevTab = useRef(tab);
  const [wipeKey, setWipeKey] = useState(0);

  useEffect(() => {
    if (prevTab.current !== tab) {
      prevTab.current = tab;
      if (!reduced) {
        setWipeKey((k) => k + 1);
      }
    }
  }, [tab, reduced]);

  useEffect(() => {
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [tab, reduced]);

  return (
    <div className="relative">
      <AnimatePresence>
        {!reduced && wipeKey > 0 && (
          <motion.div
            key={`wipe-${wipeKey}`}
            aria-hidden="true"
            initial={{ y: '-15vh', opacity: 0.95 }}
            animate={{ y: '105vh', opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => setWipeKey(0)}
            className="pointer-events-none fixed inset-x-0 top-0 z-40 h-28"
          >
            <div className="h-full w-full bg-gradient-to-b from-transparent via-[#00E5FF]/10 to-[#8B5CF6]/15" />
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent shadow-[0_0_16px_#00E5FF,0_0_28px_#8B5CF6]" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0.01 : 0.24 }}
          style={{ scrollMarginTop: 'var(--learn-navbar-height)' }}
        >
          {tab === 'roadmap' ? (
            <Roadmap />
          ) : tab === 'paths' ? (
            <Paths slug={slug} />
          ) : (
            <Modules slug={slug} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

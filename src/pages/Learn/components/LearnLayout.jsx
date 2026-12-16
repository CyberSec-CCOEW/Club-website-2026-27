import { Outlet } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import PageWrapper from '../../../components/layout/PageWrapper.jsx';
import BootScreen from './BootScreen.jsx';
import DecryptedText from './DecryptedText.jsx';
import HeroTerminal from './HeroTerminal.jsx';
import NetworkBackground from './NetworkBackground.jsx';
import StatsStrip from './StatsStrip.jsx';
import TabBar from './TabBar.jsx';

function HudRings({ reduced }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-12 -top-10 h-64 w-64 select-none opacity-65 sm:right-2 sm:-top-8 sm:h-80 sm:w-80 md:h-[360px] md:w-[360px]"
    >
      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.14)_0%,rgba(139,92,246,0.08)_45%,transparent_72%)]" />
      <svg
        viewBox="0 0 320 320"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        <motion.g
          style={{ transformOrigin: '160px 160px' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={
            reduced
              ? undefined
              : { duration: 48, repeat: Infinity, ease: 'linear' }
          }
        >
          <circle
            cx="160"
            cy="160"
            r="142"
            stroke="#00E5FF"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle
            cx="160"
            cy="160"
            r="134"
            stroke="#00E5FF"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="36 28 8 28"
          />
        </motion.g>

        <motion.g
          style={{ transformOrigin: '160px 160px' }}
          animate={reduced ? undefined : { rotate: -360 }}
          transition={
            reduced
              ? undefined
              : { duration: 32, repeat: Infinity, ease: 'linear' }
          }
        >
          <circle
            cx="160"
            cy="160"
            r="108"
            stroke="#8B5CF6"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="48 22 12 22"
          />
          <circle
            cx="160"
            cy="160"
            r="96"
            stroke="#00E5FF"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 10"
          />
        </motion.g>

        <motion.g
          style={{ transformOrigin: '160px 160px' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={
            reduced
              ? undefined
              : { duration: 64, repeat: Infinity, ease: 'linear' }
          }
        >
          <circle
            cx="160"
            cy="160"
            r="68"
            stroke="#00E5FF"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="18 14"
          />
          <line x1="160" y1="82" x2="160" y2="96" stroke="#00E5FF" strokeOpacity="0.45" />
          <line x1="160" y1="224" x2="160" y2="238" stroke="#00E5FF" strokeOpacity="0.45" />
          <line x1="82" y1="160" x2="96" y2="160" stroke="#8B5CF6" strokeOpacity="0.55" />
          <line x1="224" y1="160" x2="238" y2="160" stroke="#8B5CF6" strokeOpacity="0.55" />
        </motion.g>
      </svg>
    </div>
  );
}

export default function LearnLayout() {
  const reduced = useReducedMotion();

  return (
    <PageWrapper className="learn-page">
      <div className="relative text-white">
        <BootScreen />

        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_4%,rgba(11,29,74,.8),transparent_37%),radial-gradient(ellipse_at_95%_86%,rgba(42,15,92,.55),transparent_34%)]" />
          <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_98%)]">
            <NetworkBackground reduced={Boolean(reduced)} />
          </div>
          {!reduced && (
            <>
              <i className="absolute left-[12%] top-[28%] h-1 w-1 animate-pulse rounded-full bg-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.18)]" />
              <i className="absolute right-[14%] top-[58%] h-1.5 w-1.5 animate-pulse rounded-full bg-[#8B5CF6]" />
            </>
          )}
        </div>

        <div className="relative z-10 mx-auto max-w-6xl pb-8">
          <motion.header
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden pb-8 pt-6 sm:pt-10"
          >
            <HudRings reduced={Boolean(reduced)} />

            <div className="relative z-10">
              <div className="mb-4 font-mono text-xs tracking-[.2em] text-[#00E5FF]">
                [ LEARN ]
              </div>
              <h1 className="font-display text-3xl font-bold tracking-wide text-[#00E5FF] drop-shadow-[0_0_15px_rgba(0,229,255,.3)] sm:text-5xl">
                <DecryptedText text="LEARN CYBERSECURITY" reduced={Boolean(reduced)} />
              </h1>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-[#A9B8D6] sm:text-base">
                Start from the basics and grow step by step. Follow the roadmap, pick a
                path, and learn each topic with video explanations.
              </p>
              <HeroTerminal reduced={Boolean(reduced)} />
              <StatsStrip reduced={Boolean(reduced)} />
            </div>
          </motion.header>

          <TabBar />
          <div className="pt-8">
            <Outlet />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

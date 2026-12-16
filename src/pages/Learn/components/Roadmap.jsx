import { useRef } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Cloud, GraduationCap, Radio, Search, Swords, Trophy } from 'lucide-react';
import { roadmapStages, specialisations } from '../data/roadmap.js';
import CipherChallenge from './CipherChallenge.jsx';
import { Intro, GlitchTitle, RippleLink, RippleLayer, cx, useRipple } from './LearnUI.jsx';

const DATA_PACKETS = [
  { id: 'pkt-1', delay: 0, duration: 3.1, color: 'cyan' },
  { id: 'pkt-2', delay: 1.15, duration: 3.6, color: 'violet' },
  { id: 'pkt-3', delay: 2.25, duration: 2.9, color: 'cyan', desktopOnly: true },
];

function TiltCard({ children, unlocked = false, className = '', reduced = false }) {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 260, damping: 24 });
  const { ripples, trigger, remove } = useRipple(reduced);

  const handlePointerMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 7);
    rawY.set(px * 7);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={trigger}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
      }
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className={cx(
        'learn-glass-card group relative overflow-hidden transition-shadow duration-200 hover:shadow-[0_0_28px_rgba(0,229,255,0.36)]',
        className
      )}
    >
      <RippleLayer ripples={ripples} onDone={remove} />
      {!reduced && unlocked && (
        <motion.div
          aria-hidden="true"
          initial={{ x: '-110%', opacity: 0.85 }}
          animate={{ x: '130%', opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-y-0 left-0 z-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#00E5FF]/25 to-transparent"
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function UnlockFlashBadge({ unlocked, reduced, isRight = true }) {
  if (!unlocked) return null;

  return (
    <motion.span
      initial={reduced ? false : { opacity: 0, scale: 0.85 }}
      animate={
        reduced
          ? { opacity: 1, scale: 1 }
          : {
              opacity: [0, 1, 1, 0.88],
              scale: [0.85, 1.08, 1],
              boxShadow: [
                '0 0 0px rgba(34,255,136,0)',
                '0 0 18px rgba(34,255,136,0.75)',
                '0 0 8px rgba(0,229,255,0.25)',
              ],
            }
      }
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={cx(
        'mb-2 inline-flex items-center gap-1.5 rounded border border-[#22FF88]/45 bg-[#22FF88]/10 px-2 py-0.5 font-mono text-[9px] tracking-[.16em] text-[#22FF88]',
        !isRight && 'md:ml-auto'
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#22FF88]" aria-hidden="true" />
      STAGE UNLOCKED
    </motion.span>
  );
}

function RoadmapStage({ stage, index, reduced }) {
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, {
    once: true,
    margin: '0px 0px -18% 0px',
  });
  const lit = reduced || isInView;
  const isRight = index % 2 === 1;

  return (
    <motion.article
      ref={stageRef}
      initial={reduced ? false : { opacity: 0, x: isRight ? 25 : -25 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.45 }}
      className={cx(
        'relative mb-8 pl-10 md:w-[calc(50%-2rem)] md:pl-0',
        isRight ? 'md:ml-auto md:pr-2' : 'md:mr-auto md:pr-2 md:text-right'
      )}
    >
      <motion.span
        animate={
          reduced
            ? undefined
            : lit
              ? {
                  scale: [1, 1.3, 1],
                  boxShadow: '0 0 18px rgba(0, 229, 255, 0.85)',
                  borderColor: '#00E5FF',
                  backgroundColor: '#0a2244',
                }
              : {
                  scale: 1,
                  boxShadow: '0 0 0px rgba(0, 229, 255, 0)',
                  borderColor: 'rgba(0, 229, 255, 0.35)',
                  backgroundColor: '#050B1A',
                }
        }
        transition={{ duration: 0.45 }}
        className={cx(
          'absolute left-[10px] top-6 z-10 grid h-4 w-4 place-items-center rounded-full border font-mono text-[9px] md:left-auto',
          lit ? 'border-[#00E5FF] text-[#00E5FF]' : 'border-[#00E5FF]/35 text-[#00E5FF]/50',
          isRight ? 'md:-left-[42px]' : 'md:-right-[42px]'
        )}
      >
        {stage.number}
      </motion.span>

      <TiltCard unlocked={isInView} reduced={reduced} className="p-5 sm:p-6">
        <div className={cx('flex', isRight ? 'justify-start' : 'md:justify-end')}>
          <UnlockFlashBadge unlocked={lit} reduced={reduced} isRight={isRight} />
        </div>

        <div
          className={cx(
            'mb-3 flex items-center justify-between gap-3',
            isRight ? '' : 'md:flex-row-reverse'
          )}
        >
          <h3 className="font-display text-lg font-semibold text-white">
            <GlitchTitle reduced={reduced}>{stage.title}</GlitchTitle>
          </h3>
          <span className="whitespace-nowrap rounded border border-[#8B5CF6]/30 px-2 py-1 font-mono text-[10px] text-violet-200">
            {stage.time}
          </span>
        </div>

        <p
          className={cx(
            'text-sm leading-6 text-[#A9B8D6]',
            isRight ? '' : 'md:ml-auto md:max-w-lg'
          )}
        >
          {stage.learn}
        </p>

        <div
          className={cx(
            'mt-4 flex flex-wrap gap-2',
            isRight ? '' : 'md:justify-end'
          )}
        >
          {stage.modules.map(([name, slug]) => (
            <RippleLink
              key={slug}
              reduced={reduced}
              to={`/learn/modules/${slug}`}
              className="rounded-md border border-[#00E5FF]/20 bg-[#00E5FF]/[.04] px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
            >
              {name} ↗
            </RippleLink>
          ))}
        </div>
      </TiltCard>
    </motion.article>
  );
}

export default function Roadmap() {
  const reduced = Boolean(useReducedMotion());
  const timelineRef = useRef(null);
  const stage4Ref = useRef(null);
  const goalRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 82%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  const pulseTipTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const stage4InView = useInView(stage4Ref, {
    once: true,
    margin: '0px 0px -18% 0px',
  });
  const stage4Lit = stage4InView || reduced;
  const goalLit =
    useInView(goalRef, { once: true, margin: '0px 0px -12% 0px' }) || reduced;

  return (
    <section>
      <Intro title="Your Cybersecurity Roadmap">
        New to cybersecurity? Follow this journey from the basics to your chosen
        specialisation. Each stage builds on the one before it.
      </Intro>

      <div ref={timelineRef} className="relative mx-auto max-w-5xl">
        {/* Static base track */}
        <div
          aria-hidden="true"
          className="absolute bottom-16 left-[17px] top-4 w-px bg-gradient-to-b from-[#00E5FF]/25 via-[#8B5CF6]/35 to-[#00E5FF]/25 md:left-1/2"
        />

        {/* Scroll-driven filled line, glowing pulse, and travelling data packets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 left-[17px] top-4 w-px md:left-1/2"
        >
          <motion.div
            style={reduced ? undefined : { scaleY: smoothProgress }}
            className="h-full w-full origin-top bg-gradient-to-b from-[#00E5FF] via-[#8B5CF6] to-[#00E5FF] shadow-[0_0_10px_#00e5ff]"
          />

          {!reduced && (
            <>
              <motion.span
                style={{ top: pulseTipTop }}
                className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00E5FF] shadow-[0_0_14px_#00e5ff,0_0_24px_#8B5CF6]"
              />
              <motion.span
                animate={{
                  top: ['0%', '100%'],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute left-1/2 h-10 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-transparent via-[#00E5FF] to-white shadow-[0_0_12px_#00e5ff]"
              />

              {DATA_PACKETS.map((pkt) => (
                <motion.span
                  key={pkt.id}
                  animate={{
                    top: ['0%', '100%'],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: pkt.duration,
                    delay: pkt.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className={cx(
                    'absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center',
                    pkt.desktopOnly && 'hidden md:flex'
                  )}
                >
                  <span
                    className={cx(
                      'h-3.5 w-[2px] rounded-full',
                      pkt.color === 'violet'
                        ? 'bg-gradient-to-b from-transparent to-[#8B5CF6]'
                        : 'bg-gradient-to-b from-transparent to-[#00E5FF]'
                    )}
                  />
                  <span
                    className={cx(
                      'h-2 w-2 rounded-sm rotate-45',
                      pkt.color === 'violet'
                        ? 'bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]'
                        : 'bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]'
                    )}
                  />
                </motion.span>
              ))}
            </>
          )}
        </div>

        <div className="relative mb-8 flex items-center gap-4 pl-1 md:justify-center">
          <span
            className={cx(
              'h-3 w-3 rounded-full bg-[#00E5FF] shadow-[0_0_28px_rgba(0,229,255,0.36)]',
              !reduced && 'animate-pulse'
            )}
          />
          <span className="font-mono text-xs tracking-[.2em] text-[#00E5FF]">START</span>
        </div>

        {roadmapStages.map((stage, i) => (
          <RoadmapStage key={stage.number} stage={stage} index={i} reduced={reduced} />
        ))}

        <motion.article
          ref={stage4Ref}
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-8 pl-10"
        >
          <motion.span
            animate={
              reduced
                ? undefined
                : stage4Lit
                  ? {
                      scale: [1, 1.25, 1],
                      boxShadow: '0 0 18px rgba(139, 92, 246, 0.85)',
                    }
                  : undefined
            }
            transition={{ duration: 0.45 }}
            className={cx(
              'absolute left-[8px] top-6 z-10 grid h-5 w-5 place-items-center rounded-full border bg-[#050B1A]',
              stage4Lit
                ? 'border-[#8B5CF6] text-violet-200 shadow-[0_0_14px_rgba(139,92,246,0.6)]'
                : 'border-[#8B5CF6]/40 text-violet-200/50'
            )}
          >
            <GraduationCap size={12} />
          </motion.span>

          <TiltCard unlocked={stage4InView} reduced={reduced} className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="mb-2 font-mono text-[10px] text-violet-200">STAGE 04</div>
              <UnlockFlashBadge unlocked={stage4Lit} reduced={reduced} />
            </div>
            <h3 className="font-display text-lg">
              <GlitchTitle reduced={reduced}>CHOOSE YOUR SPECIALISATION</GlitchTitle>
            </h3>
            <p className="mt-2 text-sm text-[#A9B8D6]">
              Pick a career direction and go deeper.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {specialisations.map((item, i) => {
                const Icon = [Swords, Radio, Cloud, Search][i];
                return (
                  <div
                    key={item.name}
                    className="rounded-lg border border-[#8B5CF6]/20 bg-[#0a1530]/70 p-3 transition hover:border-[#00E5FF]/40"
                  >
                    <div className="flex items-center justify-between">
                      <Icon size={18} className="text-[#00E5FF]" />
                      <span className="font-mono text-[9px] text-violet-200">
                        COMING SOON
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-[#A9B8D6]">{item.team}</div>
                  </div>
                );
              })}
            </div>
          </TiltCard>
        </motion.article>

        <div ref={goalRef} className="relative flex items-center gap-3 pl-1">
          <motion.span
            animate={
              reduced
                ? undefined
                : goalLit
                  ? {
                      scale: [1, 1.2, 1],
                      boxShadow: '0 0 18px rgba(34, 255, 136, 0.7)',
                    }
                  : undefined
            }
            transition={{ duration: 0.45 }}
            className={cx(
              'grid h-8 w-8 place-items-center rounded-full border',
              goalLit
                ? 'border-[#22FF88] bg-[#22FF88]/15 text-[#22FF88] shadow-[0_0_14px_rgba(34,255,136,0.45)]'
                : 'border-[#22FF88]/40 bg-[#22FF88]/10 text-[#22FF88]/60'
            )}
          >
            <Trophy size={15} />
          </motion.span>
          <div>
            <span className="font-mono text-[10px] text-[#22FF88]">GOAL</span>
            <div className="text-sm">Cybersecurity Professional</div>
          </div>
        </div>
      </div>

      <CipherChallenge />

      <div className="learn-glass-card mt-5 flex gap-3 p-4 text-sm text-[#A9B8D6]">
        <span className="text-[#00E5FF]">TIP //</span>
        <p>Don&apos;t rush. Finish each stage before moving on, and take notes.</p>
      </div>
    </section>
  );
}

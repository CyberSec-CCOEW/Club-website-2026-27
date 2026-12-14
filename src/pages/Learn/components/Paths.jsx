import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  KeyRound,
  LockKeyhole,
  Network,
  Radio,
  Shield,
} from 'lucide-react';
import { useLearnItem, useLearnList } from '../data/useLearnData.js';
import {
  Badge,
  Chip,
  ErrorBox,
  GlitchTitle,
  Info,
  Intro,
  Label,
  RippleButton,
  RippleLayer,
  Skeletons,
  useRipple,
} from './LearnUI.jsx';

const pathIcons = {
  shield: Shield,
  network: Network,
  globe: LockKeyhole,
  terminal: BookOpen,
  radar: Radio,
  key: KeyRound,
};

const drawerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
};

const drawerItem = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
};

function BorderBeam({ reduced }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[12px] p-[1.5px]"
      style={{
        WebkitMask:
          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
      }}
    >
      <div className="absolute left-1/2 top-1/2 aspect-square w-[190%] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={reduced ? undefined : { rotate: 360 }}
          transition={
            reduced
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: 'linear' }
          }
          className="h-full w-full bg-[conic-gradient(from_0deg,transparent_0deg,transparent_265deg,#00E5FF_320deg,#8B5CF6_348deg,transparent_360deg)]"
        />
      </div>
    </div>
  );
}

function PathCard({ path, index, reduced, onSelect }) {
  const Icon = pathIcons[path.icon] || Shield;
  const cardRef = useRef(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(0, 229, 255, 0.16), rgba(139, 92, 246, 0.07) 45%, transparent 80%)`;
  const { ripples, trigger, remove } = useRipple(reduced);

  const handlePointerMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={reduced ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0.01 } : { delay: index * 0.06 }}
      onPointerMove={handlePointerMove}
      onClick={trigger}
      className="learn-glass-card group relative flex flex-col overflow-hidden p-5 transition hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,229,255,0.36)]"
    >
      <RippleLayer ripples={ripples} onDone={remove} />
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0 rounded-[12px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {path.recommended && <BorderBeam reduced={reduced} />}

      {path.recommended && (
        <span className="absolute right-0 top-4 z-20 rounded-l bg-[#00E5FF] px-3 py-1 font-mono text-[9px] font-bold text-[#050B1A] shadow-[0_0_12px_rgba(0,229,255,0.45)]">
          RECOMMENDED START
        </span>
      )}

      <div className="relative z-10 flex flex-1 flex-col">
        <Icon className="mb-4 text-[#00E5FF] transition group-hover:drop-shadow-[0_0_9px_#00e5ff]" />
        <h3 className="pr-6 font-display text-base leading-6">
          <GlitchTitle reduced={reduced}>{path.title}</GlitchTitle>
        </h3>
        <div className="mt-3">
          <Badge level={path.level} />
        </div>
        <p className="mt-4 flex-1 text-sm leading-6 text-[#A9B8D6]">
          {path.description}
        </p>
        <div className="mt-4 font-mono text-xs text-slate-400">
          {path.moduleCount} modules
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {path.moduleSlugs.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded border border-white/10 px-2 py-1 text-[10px] text-slate-400"
            >
              {s.replaceAll('-', ' ')}
            </span>
          ))}
        </div>
        <RippleButton
          reduced={reduced}
          onClick={() => onSelect(path.slug)}
          className="mt-5 flex items-center justify-between rounded-md border border-[#00E5FF]/40 px-3 py-2.5 text-sm text-[#00E5FF] transition hover:bg-[#00E5FF]/10"
        >
          View Path{' '}
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </RippleButton>
      </div>
    </motion.article>
  );
}

export default function Paths({ slug }) {
  const navigate = useNavigate();
  const reduced = Boolean(useReducedMotion());
  const paths = useLearnList('paths');
  const detail = useLearnItem('paths', slug);
  const drawer = useRef(null);
  const [previous, setPrevious] = useState(null);

  useEffect(() => {
    if (slug && drawer.current) {
      setPrevious(document.activeElement);
      drawer.current.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      if (previous && typeof previous.focus === 'function') previous.focus();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [slug]);

  useEffect(() => {
    function keys(e) {
      if (!slug) return;
      if (e.key === 'Escape') navigate('/learn/paths');
      if (e.key === 'Tab' && drawer.current) {
        const els = [
          ...drawer.current.querySelectorAll('button,a,[tabindex="0"]'),
        ].filter((el) => !el.disabled);
        if (!els.length) return;
        const first = els[0];
        const last = els.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [slug, navigate]);

  const drawerPortal = (
    <div className="learn-page">
      <AnimatePresence>
        {slug && (
          <>
            <motion.button
              aria-label="Close path details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0.01 } : undefined}
              onClick={() => navigate('/learn/paths')}
              className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              ref={drawer}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label="Learning path details"
              initial={reduced ? { opacity: 0 } : { x: '100%' }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: '100%' }}
              transition={
                reduced
                  ? { duration: 0.01 }
                  : { type: 'spring', damping: 30, stiffness: 280 }
              }
              className="fixed inset-y-0 right-0 z-[80] w-full overflow-y-auto border-l border-[#00E5FF]/25 bg-[#071126] p-5 shadow-2xl sm:max-w-xl sm:p-8"
            >
              {detail.loading ? (
                <div className="animate-pulse text-[#A9B8D6]">Loading path…</div>
              ) : detail.error ? (
                <ErrorBox error={detail.error} retry={detail.retry} />
              ) : (
                detail.data && (
                  <motion.div
                    key={slug}
                    variants={drawerContainer}
                    initial={reduced ? false : 'hidden'}
                    animate="visible"
                  >
                    <motion.div variants={drawerItem}>
                      <button
                        onClick={() => navigate('/learn/paths')}
                        className="mb-7 inline-flex items-center gap-2 text-sm text-[#00E5FF]"
                      >
                        <ArrowLeft size={16} /> Back to Paths
                      </button>
                    </motion.div>

                    <motion.div variants={drawerItem}>
                      <Label>PATH DETAILS</Label>
                      <h2 className="font-display text-2xl">{detail.data.title}</h2>
                      <div className="mt-3">
                        <Badge level={detail.data.level} />
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[#A9B8D6]">
                        {detail.data.description}
                      </p>
                    </motion.div>

                    <motion.div variants={drawerItem}>
                      <Info title="Who is this for">{detail.data.whoIsItFor}</Info>
                    </motion.div>

                    <motion.div variants={drawerItem}>
                      <Info title="What you'll be able to do">
                        <ul className="list-disc space-y-2 pl-5">
                          {detail.data.outcomes.map((x) => (
                            <li key={x}>{x}</li>
                          ))}
                        </ul>
                      </Info>
                    </motion.div>

                    <motion.div variants={drawerItem}>
                      <Info title="Prerequisites">{detail.data.prerequisites}</Info>
                    </motion.div>

                    <motion.div
                      variants={drawerItem}
                      className="mt-5 rounded-lg border border-[#00E5FF]/20 bg-[#00E5FF]/5 p-3 font-mono text-xs text-[#00E5FF]"
                    >
                      TOTAL VIDEO TIME · {detail.data.totalHours} hours
                    </motion.div>

                    <motion.div variants={drawerItem} className="my-6">
                      <h3 className="mb-4 font-display text-sm">YOUR STEPS</h3>
                      {detail.data.modules.map((m, i) => (
                        <motion.button
                          key={m.slug}
                          variants={drawerItem}
                          onClick={() => navigate(`/learn/modules/${m.slug}`)}
                          className="mb-3 flex w-full items-center gap-3 rounded-lg border border-white/10 bg-white/[.025] p-3 text-left transition hover:border-[#00E5FF]/40"
                        >
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#00E5FF]/40 font-mono text-xs text-[#00E5FF]">
                            {i + 1}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm">{m.title}</span>
                            <span className="text-xs text-[#A9B8D6]">
                              {m.video?.durationLabel}
                            </span>
                          </span>
                          <ArrowRight size={15} />
                        </motion.button>
                      ))}
                    </motion.div>

                    <motion.div variants={drawerItem} className="mb-5">
                      <h3 className="mb-3 font-display text-sm">
                        SKILLS YOU&apos;LL GAIN
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {detail.data.skills.map((x) => (
                          <Chip key={x}>{x}</Chip>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div variants={drawerItem}>
                      <h3 className="mb-3 font-display text-sm">RELATED CAREERS</h3>
                      <div className="flex flex-wrap gap-2">
                        {detail.data.careers.map((x) => (
                          <Chip key={x}>{x}</Chip>
                        ))}
                      </div>
                    </motion.div>

                    {detail.data.notes && (
                      <motion.div variants={drawerItem}>
                        <Info title="NOTE">{detail.data.notes}</Info>
                      </motion.div>
                    )}

                    {detail.data.safetyNote && (
                      <motion.div variants={drawerItem}>
                        <Info warn title="SAFETY">
                          {detail.data.safetyNote}
                        </Info>
                      </motion.div>
                    )}

                    <motion.div variants={drawerItem}>
                      <RippleButton
                        reduced={reduced}
                        onClick={() =>
                          detail.data.modules[0] &&
                          navigate(`/learn/modules/${detail.data.modules[0].slug}`)
                        }
                        className="mt-7 flex w-full items-center justify-center gap-2 rounded-md bg-[#00E5FF] p-3 font-semibold text-[#050B1A] shadow-[0_0_18px_rgba(0,229,255,0.18)] transition hover:brightness-110"
                      >
                        Start Path <ArrowUpRight size={16} />
                      </RippleButton>
                    </motion.div>
                  </motion.div>
                )
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <section>
      <Intro title="Learning Paths">
        A path is a guided set of topics for one goal. Pick the one that matches what
        you want to become.
      </Intro>

      {paths.loading ? (
        <Skeletons />
      ) : paths.error ? (
        <ErrorBox error={paths.error} retry={paths.retry} />
      ) : (
        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {paths.data.map((p, i) => (
            <PathCard
              key={p.slug}
              path={p}
              index={i}
              reduced={reduced}
              onSelect={(pathSlug) => navigate(`/learn/paths/${pathSlug}`)}
            />
          ))}
        </motion.div>
      )}

      {typeof document !== 'undefined' ? createPortal(drawerPortal, document.body) : drawerPortal}
    </section>
  );
}

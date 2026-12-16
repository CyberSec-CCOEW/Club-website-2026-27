import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ExternalLink, TriangleAlert } from 'lucide-react';
import { Badge, Chip, ErrorBox, GlitchTitle, Info, RippleButton } from './LearnUI.jsx';
import Thumb from './Thumb.jsx';

const topicsContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const topicItem = {
  hidden: { opacity: 0, y: 10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
};

export default function ModuleDetail({ slug, state, navigate }) {
  const reduced = Boolean(useReducedMotion());
  const [, setPrev] = useState(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (state.data) setPrev(state.data.prev);
  }, [slug, state.data]);

  if (state.loading) return <div className="learn-glass-card h-96 animate-pulse" />;
  if (state.error) return <ErrorBox error={state.error} retry={state.retry} />;

  const m = state.data;
  if (!m) return null;

  const progressBar = (
    <div className="learn-page">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduced ? scrollYProgress : smoothProgress }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.75)]"
      />
    </div>
  );

  return (
    <motion.div
      key={slug}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0.01 } : undefined}
      className="mx-auto max-w-4xl"
    >
      {typeof document !== 'undefined' ? createPortal(progressBar, document.body) : progressBar}

      <button
        onClick={() => navigate('/learn/modules')}
        className="mb-5 inline-flex items-center gap-2 text-sm text-[#00E5FF]"
      >
        <ArrowLeft size={16} /> Back to Modules
      </button>

      <Thumb module={m} />

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs text-[#00E5FF]">
          STAGE {m.stage} · {m.stageName}
        </span>
        <Badge level={m.level} />
        <span className="font-mono text-xs text-slate-400">
          {m.video.durationLabel}
        </span>
      </div>

      <h2 className="mt-4 font-display text-2xl sm:text-3xl">
        <GlitchTitle reduced={reduced}>{m.title}</GlitchTitle>
      </h2>
      <p className="mt-3 text-sm leading-7 text-[#A9B8D6]">{m.summary}</p>

      <div className="mt-6">
        <h3 className="learn-mono-heading mb-3 font-mono text-xs text-[#00E5FF]">TOPICS COVERED</h3>
        <motion.div
          variants={topicsContainer}
          initial={reduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-wrap gap-2"
        >
          {m.topics.map((x) => (
            <motion.span key={x} variants={topicItem} className="inline-flex">
              <Chip>{x}</Chip>
            </motion.span>
          ))}
        </motion.div>
      </div>

      <div className="learn-glass-card mt-6 p-5">
        <div className="font-display text-sm">{m.video.title}</div>
        <div className="mt-2 text-xs text-[#A9B8D6]">
          {m.video.channel} · {m.video.durationLabel}
        </div>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={m.video.url}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#00E5FF]/40 px-3 py-2 text-xs text-[#00E5FF]"
        >
          Open on YouTube ↗ <ExternalLink size={13} />
        </a>
      </div>

      {m.note && <Info title="NOTE">{m.note}</Info>}
      {m.safetyNote && (
        <Info warn title="SAFETY">
          <span className="inline-flex items-center gap-2">
            <TriangleAlert size={16} />
            {m.safetyNote}
          </span>
        </Info>
      )}

      <div className="mt-7 flex flex-col justify-between gap-3 sm:flex-row">
        {m.prev ? (
          <RippleButton
            reduced={reduced}
            onClick={() => navigate(`/learn/modules/${m.prev.slug}`)}
            className="rounded-md border border-white/20 px-4 py-3 text-left text-sm hover:border-[#00E5FF]/60"
          >
            ← Previous module{' '}
            <span className="block text-xs text-[#A9B8D6]">{m.prev.title}</span>
          </RippleButton>
        ) : (
          <span />
        )}
        {m.next && (
          <RippleButton
            reduced={reduced}
            onClick={() => navigate(`/learn/modules/${m.next.slug}`)}
            className="rounded-md border border-white/20 px-4 py-3 text-right text-sm hover:border-[#00E5FF]/60"
          >
            Next module →{' '}
            <span className="block text-xs text-[#A9B8D6]">{m.next.title}</span>
          </RippleButton>
        )}
      </div>

      {m.relatedPaths?.length > 0 && (
        <div className="mt-7">
          <h3 className="learn-mono-heading mb-3 font-mono text-xs text-[#00E5FF]">RELATED PATHS</h3>
          <div className="flex flex-wrap gap-2">
            {m.relatedPaths.map((p) => (
              <RippleButton
                key={p.slug}
                reduced={reduced}
                onClick={() => navigate(`/learn/paths/${p.slug}`)}
                className="rounded-md border border-[#8B5CF6]/30 px-3 py-2 text-xs text-violet-200 hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                {p.title} ↗
              </RippleButton>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

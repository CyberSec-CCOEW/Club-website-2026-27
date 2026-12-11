import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import { useLearnItem, useLearnList } from '../data/useLearnData.js';
import {
  Badge,
  ErrorBox,
  GlitchTitle,
  Intro,
  RippleButton,
  RippleLayer,
  Skeletons,
  cx,
  useRipple,
} from './LearnUI.jsx';
import ModuleDetail from './ModuleDetail.jsx';
import Thumb from './Thumb.jsx';

function ModuleCard({ module: m, index, reduced, onOpen }) {
  const { ripples, trigger, remove } = useRipple(reduced);

  return (
    <motion.article
      layout
      initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        reduced
          ? { duration: 0.01 }
          : { duration: 0.35, delay: Math.min(index * 0.05, 0.25) }
      }
      onClick={(e) => {
        trigger(e);
        onOpen(m.slug);
      }}
      className="learn-glass-card group relative cursor-pointer overflow-hidden transition hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,229,255,0.36)]"
    >
      <RippleLayer ripples={ripples} onDone={remove} />
      <Thumb module={m} compact />
      <div className="relative z-10 p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-[#00E5FF]">
            MODULE {String(m.order).padStart(2, '0')}
          </span>
          <Badge level={m.level} />
        </div>
        <h3 className="font-display text-base">
          <GlitchTitle reduced={reduced}>{m.title}</GlitchTitle>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#A9B8D6]">
          {m.summary}
        </p>
        <div className="mt-4 flex justify-between text-xs text-slate-400">
          <span>{m.video?.durationLabel}</span>
          <span>
            Stage {m.stage}: {m.stageName}
          </span>
        </div>
        {m.safetyNote && (
          <div className="mt-3 flex gap-2 text-xs text-[#FFB020]">
            <TriangleAlert size={15} />
            {m.safetyNote}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Modules({ slug }) {
  const navigate = useNavigate();
  const reduced = Boolean(useReducedMotion());
  const [stage, setStage] = useState('');
  const modules = useLearnList('modules', stage || undefined);
  const detail = useLearnItem('modules', slug);
  const filtered = stage
    ? modules.data.filter((m) => m.stage === Number(stage))
    : modules.data;

  return (
    <section>
      <Intro title={slug && detail.data ? detail.data.title : 'Modules'}>
        {slug && detail.data
          ? 'Video lessons and topics for this module.'
          : 'Each module covers one topic. Watch the video explanation to learn it in detail.'}
      </Intro>

      {slug ? (
        <ModuleDetail slug={slug} state={detail} navigate={navigate} />
      ) : modules.loading ? (
        <Skeletons />
      ) : modules.error ? (
        <ErrorBox error={modules.error} retry={modules.retry} />
      ) : (
        <>
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter modules by stage">
            {['', '1', '2', '3'].map((x) => {
              const active = stage === x;
              return (
                <RippleButton
                  key={x || 'all'}
                  reduced={reduced}
                  onClick={() => setStage(x)}
                  aria-pressed={active}
                  className={cx(
                    'rounded-full border px-3.5 py-1.5 text-xs transition-colors',
                    active
                      ? 'border-transparent text-[#00E5FF]'
                      : 'border-white/15 text-slate-400 hover:border-[#00E5FF]/40 hover:text-slate-200'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="module-stage-pill"
                      aria-hidden="true"
                      transition={
                        reduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full border border-[#00E5FF] bg-[#00E5FF]/15 shadow-[0_0_12px_rgba(0,229,255,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{x ? `Stage ${x}` : 'All'}</span>
                </RippleButton>
              );
            })}
          </div>

          <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((m, i) => (
              <ModuleCard
                key={m.slug}
                module={m}
                index={i}
                reduced={reduced}
                onOpen={(moduleSlug) => navigate(`/learn/modules/${moduleSlug}`)}
              />
            ))}
          </motion.div>
        </>
      )}
    </section>
  );
}

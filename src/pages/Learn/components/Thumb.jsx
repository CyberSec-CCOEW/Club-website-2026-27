import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { cx } from './LearnUI.jsx';

export default function Thumb({ module, compact = false }) {
  const [fallback, setFallback] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();

  return (
    <div
      className={cx(
        'group/thumb relative aspect-video overflow-hidden bg-[#081329]',
        compact ? '' : 'rounded-xl border border-[#00E5FF]/20'
      )}
    >
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${module.video.youtubeId}?autoplay=1&rel=0`}
          title={module.video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#102448] to-[#080f22]" />
          <img
            loading="lazy"
            onError={() => setFallback(true)}
            src={`https://img.youtube.com/vi/${module.video.youtubeId}/${fallback ? 'hqdefault' : 'maxresdefault'}.jpg`}
            alt={`${module.title} video thumbnail`}
            className="relative h-full w-full object-cover opacity-75 transition duration-300 group-hover/thumb:scale-105 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050b1a]/70 to-transparent" />

          {!reduced && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-200 group-hover/thumb:opacity-100 group-hover:opacity-100"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,229,255,0.06)_50%)] bg-[length:100%_4px]" />
              <div className="thumb-scanline absolute inset-0">
                <div className="h-12 w-full bg-gradient-to-b from-transparent via-[#00E5FF]/30 to-transparent">
                  <div className="h-[1.5px] w-full bg-[#00E5FF]/90 shadow-[0_0_12px_#00E5FF]" />
                </div>
              </div>
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setPlaying(true);
            }}
            aria-label={`Play ${module.video.title}`}
            className="absolute left-1/2 top-1/2 z-10 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#00E5FF] bg-[#00E5FF]/20 text-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.18)] transition hover:scale-110"
          >
            <Play size={22} fill="currentColor" />
          </button>
        </>
      )}
    </div>
  );
}

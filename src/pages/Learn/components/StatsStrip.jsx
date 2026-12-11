import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import moduleData from '../data/modules.json';
import pathData from '../data/paths.json';

function CountUp({ target, decimals = 0, suffix = '', reduced = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(() => (reduced ? target : 0));

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (!inView) return;

    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setValue(latest),
    });

    return () => controls.stop();
  }, [target, inView, reduced]);

  const formatted =
    decimals > 0 ? Number(value).toFixed(decimals) : Math.round(value).toString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsStrip({ reduced = false }) {
  const stats = useMemo(() => {
    const modulesCount = moduleData.length;
    const pathsCount = pathData.length;
    const stagesCount = new Set(moduleData.map((m) => m.stage)).size;
    const totalHours =
      Math.round(
        moduleData.reduce((sum, m) => sum + (m.video?.durationHours || 0), 0) * 10
      ) / 10;
    const topicsCount = moduleData.reduce(
      (sum, m) => sum + (m.topics?.length || 0),
      0
    );

    return [
      { label: 'LEARNING PATHS', target: pathsCount, decimals: 0, suffix: '' },
      { label: 'CORE MODULES', target: modulesCount, decimals: 0, suffix: '' },
      { label: 'ROADMAP STAGES', target: stagesCount, decimals: 0, suffix: '' },
      {
        label: 'VIDEO HOURS',
        target: totalHours,
        decimals: Number.isInteger(totalHours) ? 0 : 1,
        suffix: 'h',
      },
      { label: 'KEY TOPICS', target: topicsCount, decimals: 0, suffix: '' },
    ];
  }, []);

  return (
    <div
      aria-label="Curriculum statistics"
      className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
    >
      {stats.map((item, idx) => (
        <div
          key={item.label}
          className="rounded-xl border border-[#00E5FF]/20 bg-[#07132c]/75 px-3.5 py-2.5 backdrop-blur-md"
        >
          <div className="font-mono text-[10px] tracking-[.16em] text-slate-400">
            {item.label}
          </div>
          <div
            className={`mt-1 font-display text-xl font-semibold sm:text-2xl ${
              idx % 2 === 1 ? 'text-violet-300' : 'text-[#00E5FF]'
            }`}
          >
            <CountUp
              target={item.target}
              decimals={item.decimals}
              suffix={item.suffix}
              reduced={reduced}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

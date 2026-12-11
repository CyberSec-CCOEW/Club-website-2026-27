import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, GitBranch, Route as RouteIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const tabs = [
  { to: '/learn/roadmap', label: 'Roadmap', icon: RouteIcon },
  { to: '/learn/paths', label: 'Paths', icon: GitBranch },
  { to: '/learn/modules', label: 'Modules', icon: BookOpen },
];

export default function TabBar() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const active = location.pathname.includes('/paths')
    ? 1
    : location.pathname.includes('/modules')
      ? 2
      : 0;

  useEffect(() => {
    function onKey(event) {
      if (
        !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) ||
        !event.target.closest('[role="tablist"]')
      ) {
        return;
      }
      event.preventDefault();
      let index = active;
      if (event.key === 'ArrowLeft') index = (active + 2) % 3;
      else if (event.key === 'ArrowRight') index = (active + 1) % 3;
      else index = event.key === 'Home' ? 0 : 2;
      document.getElementById(`learn-tab-${index}`)?.focus();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  return (
    <div className="relative z-20 px-4">
      <div
        className="relative mx-auto flex w-full max-w-[680px] items-center justify-center rounded-xl border border-[#00E5FF]/30 bg-[#07132c]/90 p-1.5 shadow-[0_0_18px_rgba(0,229,255,0.18)] backdrop-blur-xl"
        role="tablist"
        aria-label="Learn sections"
      >
        {tabs.map(({ to, label, icon: Icon }, index) => (
          <Link
            id={`learn-tab-${index}`}
            role="tab"
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            key={to}
            to={to}
            className={`relative flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg px-1.5 text-xs font-semibold transition-colors sm:gap-2.5 sm:text-sm ${
              active === index ? 'text-[#00E5FF]' : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            {active === index && (
              <motion.span
                layoutId="learn-tab-highlight"
                className="absolute inset-0 rounded-lg bg-[#00E5FF]/[.09]"
                transition={
                  reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }
                }
              />
            )}
            <Icon size={17} className="relative" />
            <span className="relative">{label}</span>
            <span className="relative hidden font-mono text-[10px] text-[#00E5FF]/45 sm:inline">
              [ 0{index + 1} ]
            </span>
            {active === index && (
              <motion.i
                layoutId="learn-tab-underline"
                className="absolute -bottom-1 left-4 right-4 h-0.5 rounded-full bg-[#00E5FF] shadow-[0_0_9px_#00e5ff]"
              />
            )}
          </Link>
        ))}
        {/* Placeholder until real learner progress is wired in. */}
        <div className="ml-3 hidden whitespace-nowrap border-l border-white/10 pl-3 font-mono text-[10px] text-slate-500 xl:block">
          ◌ 0 / 6
        </div>
      </div>
    </div>
  );
}

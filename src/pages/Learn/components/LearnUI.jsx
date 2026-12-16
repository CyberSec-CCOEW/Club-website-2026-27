import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export const cx = (...parts) => parts.filter(Boolean).join(' ');

export function useRipple(reduced = false) {
  const [ripples, setRipples] = useState([]);

  const trigger = useCallback(
    (e) => {
      if (reduced || !e?.currentTarget) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const hasCoords =
        typeof e.clientX === 'number' &&
        typeof e.clientY === 'number' &&
        (e.clientX !== 0 || e.clientY !== 0);
      const x = hasCoords ? e.clientX - rect.left : rect.width / 2;
      const y = hasCoords ? e.clientY - rect.top : rect.height / 2;
      const size = Math.max(rect.width, rect.height) * 1.45;
      const id = `${Date.now()}-${Math.random()}`;
      setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
    },
    [reduced]
  );

  const remove = useCallback((id) => {
    setRipples((prev) => prev.filter((r) => r.id !== id));
  }, []);

  return { ripples, trigger, remove };
}

export function RippleLayer({ ripples, onDone }) {
  if (!ripples.length) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          onAnimationEnd={() => onDone(r.id)}
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
          className="neon-ripple-ring absolute rounded-full border border-[#00E5FF]/60 bg-[radial-gradient(circle,rgba(0,229,255,0.4)_0%,rgba(139,92,246,0.22)_50%,transparent_72%)]"
        />
      ))}
    </span>
  );
}

export function GlitchTitle({ children, reduced = false, className = '' }) {
  const text = typeof children === 'string' ? children : '';
  return (
    <span
      data-text={text}
      className={cx(!reduced && text && 'cyber-glitch', className)}
    >
      {children}
    </span>
  );
}

export function RippleButton({
  children,
  reduced = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const { ripples, trigger, remove } = useRipple(reduced);
  return (
    <button
      type={type}
      {...props}
      onClick={(e) => {
        trigger(e);
        onClick?.(e);
      }}
      className={cx('relative overflow-hidden', className)}
    >
      <RippleLayer ripples={ripples} onDone={remove} />
      {children}
    </button>
  );
}

export function RippleLink({
  children,
  reduced = false,
  className = '',
  onClick,
  ...props
}) {
  const { ripples, trigger, remove } = useRipple(reduced);
  return (
    <Link
      {...props}
      onClick={(e) => {
        trigger(e);
        onClick?.(e);
      }}
      className={cx('relative overflow-hidden', className)}
    >
      <RippleLayer ripples={ripples} onDone={remove} />
      {children}
    </Link>
  );
}

export function Label({ children }) {
  return (
    <div className="mb-3 font-mono text-[11px] tracking-[.18em] text-[#00E5FF]">
      [ {children} ]
    </div>
  );
}

export function Badge({ level }) {
  return (
    <span
      className={cx(
        'rounded-full px-2.5 py-1 font-mono text-[10px]',
        level === 'Beginner'
          ? 'level-beginner'
          : level === 'Intermediate'
            ? 'level-intermediate'
            : 'level-mix'
      )}
    >
      {level}
    </span>
  );
}

export function Chip({ children, to }) {
  const className =
    'inline-flex rounded-md border border-[#00E5FF]/20 bg-[#00E5FF]/[.05] px-2.5 py-1 text-xs text-slate-300 transition hover:border-[#00E5FF]/60 hover:text-[#00E5FF]';
  return to ? (
    <Link to={`/learn/modules/${to}`} className={className}>
      {children}
    </Link>
  ) : (
    <span className={className}>{children}</span>
  );
}

export function ErrorBox({ error, retry }) {
  return (
    <div className="learn-glass-card mx-auto max-w-xl p-8 text-center">
      <ShieldAlert className="mx-auto mb-4 text-[#FFB020]" />
      <h3 className="font-display text-lg">
        {error === 'not-found'
          ? 'This item could not be found'
          : 'Unable to load content'}
      </h3>
      <p className="mt-2 text-sm text-[#A9B8D6]">
        {error === 'not-found'
          ? 'Check the link or return to the list.'
          : error}
      </p>
      {retry && (
        <button
          onClick={retry}
          className="mt-5 rounded-md bg-[#00E5FF] px-4 py-2 text-sm font-semibold text-[#050B1A]"
        >
          Retry
        </button>
      )}
    </div>
  );
}

export function Skeletons() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {[0, 1, 2, 3, 4, 5].map((n) => (
        <div key={n} className="learn-glass-card h-72 animate-pulse p-5">
          <div className="mb-5 h-8 w-8 rounded bg-slate-700/60" />
          <div className="h-5 w-2/3 rounded bg-slate-700/60" />
          <div className="mt-5 h-20 rounded bg-slate-800/60" />
        </div>
      ))}
    </div>
  );
}

export function Intro({ title, children }) {
  return (
    <div className="mb-7">
      <Label>LEARNING HUB</Label>
      <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-[#A9B8D6]">{children}</p>
    </div>
  );
}

export function Info({ title, children, warn }) {
  return (
    <div
      className={cx(
        'mt-5 rounded-lg border p-4 text-sm leading-6 text-[#A9B8D6]',
        warn ? 'border-[#FFB020]/40 bg-[#FFB020]/[.06]' : 'border-white/10 bg-white/[.025]'
      )}
    >
      <h3
        className={cx(
          'mb-2 font-mono text-[10px] tracking-widest',
          warn ? 'learn-mono-heading--warn text-[#FFB020]' : 'learn-mono-heading text-[#00E5FF]'
        )}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

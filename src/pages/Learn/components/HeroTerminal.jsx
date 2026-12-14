import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal } from 'lucide-react';

const BOOT_CMD = '> learn.init()';
const BOOT_STATUS = ' ... status: READY ✓';
const BOOT_FULL = `${BOOT_CMD}${BOOT_STATUS}`;
const QUICK_COMMANDS = ['help', 'roadmap', 'paths', 'modules'];

export default function HeroTerminal({ reduced = false }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [bootCount, setBootCount] = useState(() => (reduced ? BOOT_FULL.length : 0));
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (reduced) {
      setBootCount(BOOT_FULL.length);
      return;
    }

    let current = 0;
    let timeoutId;

    const step = () => {
      current += 1;
      setBootCount(current);
      if (current >= BOOT_FULL.length) return;
      const delay = current === BOOT_CMD.length ? 260 : 30;
      timeoutId = window.setTimeout(step, delay);
    };

    timeoutId = window.setTimeout(step, 180);
    return () => window.clearTimeout(timeoutId);
  }, [reduced]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    if (cmd === 'help') {
      setHistory((prev) => [
        ...prev.slice(-2),
        {
          cmd,
          output: 'Commands: help · roadmap · paths · modules · clear',
          tone: 'cyan',
        },
      ]);
      setInput('');
      return;
    }

    if (cmd === 'roadmap' || cmd === 'paths' || cmd === 'modules') {
      setHistory((prev) => [
        ...prev.slice(-2),
        {
          cmd,
          output: `Opening /learn/${cmd} ...`,
          tone: 'ok',
        },
      ]);
      setInput('');
      navigate(`/learn/${cmd}`);
      return;
    }

    setHistory((prev) => [
      ...prev.slice(-2),
      {
        cmd,
        output: `Unknown command "${cmd}". Try "help", "roadmap", "paths", or "modules".`,
        tone: 'warn',
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    execute(input);
  };

  return (
    <div
      onClick={(e) => {
        if (!e.target.closest('button')) {
          inputRef.current?.focus();
        }
      }}
      className="mt-5 max-w-2xl cursor-text rounded-xl border border-[#00E5FF]/25 bg-[#07122a]/80 p-3.5 font-mono text-xs backdrop-blur-md transition focus-within:border-[#00E5FF]/60 focus-within:shadow-[0_0_18px_rgba(0,229,255,0.18)] sm:p-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-white/10 pb-2 text-[10px] tracking-[.14em] text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-[#00E5FF]">
          <Terminal size={12} />
          CCOEW // SHELL
        </span>
        <span className="hidden sm:inline">type or tap a command</span>
      </div>

      <div className="min-h-[1.25rem] text-[#22FF88]" aria-label={BOOT_FULL}>
        <span aria-hidden="true">
          {BOOT_FULL.slice(0, bootCount)}
          {bootCount < BOOT_FULL.length && (
            <span className={reduced ? 'opacity-90' : 'learn-blink'}>▋</span>
          )}
        </span>
      </div>

      {history.length > 0 && (
        <div className="mt-2 space-y-1.5 border-l border-[#00E5FF]/25 pl-2.5" aria-live="polite">
          {history.map((entry, idx) => (
            <div key={`${entry.cmd}-${idx}`}>
              <div className="text-slate-400">&gt; {entry.cmd}</div>
              <div
                className={
                  entry.tone === 'warn'
                    ? 'text-[#FFB020]'
                    : entry.tone === 'ok'
                      ? 'text-[#22FF88]'
                      : 'text-[#00E5FF]'
                }
              >
                {entry.output}
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-2.5 flex items-center gap-2">
        <span className="select-none text-[#00E5FF]" aria-hidden="true">
          &gt;
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='type "help" or tap below...'
          aria-label="Learn terminal command input"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-2.5 py-1 text-[11px] text-[#00E5FF] transition hover:bg-[#00E5FF]/20"
        >
          Run
        </button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => execute(cmd)}
            className="min-h-[30px] rounded-md border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2.5 py-1 text-[11px] text-violet-200 transition hover:border-[#00E5FF]/60 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] active:scale-95"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>[]';

export default function DecryptedText({
  text,
  reduced = false,
  speed = 36,
  className = '',
}) {
  const [revealedCount, setRevealedCount] = useState(() =>
    reduced ? text.length : 0
  );
  const [scrambled, setScrambled] = useState(text);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (reduced) {
      setRevealedCount(text.length);
      setScrambled(text);
      return;
    }

    let frame = 0;
    const totalFrames = Math.max(text.length * 2, 24);
    setRevealedCount(0);

    const id = window.setInterval(() => {
      frame += 1;
      const locked = Math.floor((frame / totalFrames) * text.length);
      setRevealedCount(locked);

      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < locked) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setScrambled(next);

      if (frame >= totalFrames) {
        window.clearInterval(id);
        setRevealedCount(text.length);
        setScrambled(text);
      }
    }, speed);

    return () => window.clearInterval(id);
  }, [text, reduced, speed, runKey]);

  const handleReplay = () => {
    if (!reduced && revealedCount >= text.length) {
      setRunKey((k) => k + 1);
    }
  };

  return (
    <span
      className={className}
      onMouseEnter={handleReplay}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {scrambled.split('').map((ch, idx) => (
          <span
            key={idx}
            className={
              idx < revealedCount || ch === ' '
                ? undefined
                : 'text-[#8B5CF6]/90'
            }
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}

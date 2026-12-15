import { useEffect, useRef } from 'react';

const LABEL_IDLE = 'SCAN';
const LABEL_LOCK = 'LOCK-ON';

/**
 * Cybersecurity themed cursor: a targeting reticle with corner brackets,
 * a crosshair that snaps outward, and a "SCAN / LOCK-ON" status readout.
 * Rendered per-page (Events only) so the rest of the site stays untouched.
 */
export default function CustomCursor() {
  const crosshairRef = useRef(null);
  const reticleRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const crosshair = crosshairRef.current;
    const reticle = reticleRef.current;
    const label = labelRef.current;
    if (!crosshair || !reticle || !label) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let rafId = null;
    let visible = false;
    let locked = false;

    const render = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      crosshair.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      reticle.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(render);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      crosshair.style.opacity = '1';
      reticle.style.opacity = '1';
    };

    const hide = () => {
      visible = false;
      crosshair.style.opacity = '0';
      reticle.style.opacity = '0';
    };

    const onMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      show();
    };

    const isTarget = (target) =>
      target instanceof Element &&
      !!target.closest(
        'a, button, input, textarea, select, [role="button"], .nav-link, .event-card, .ops-brief, .next-event',
      );

    const lockOn = (state) => {
      if (locked === state) return;
      locked = state;
      crosshair.classList.toggle('cursor-crosshair--locked', state);
      reticle.classList.toggle('cursor-reticle--locked', state);
      label.textContent = state ? LABEL_LOCK : LABEL_IDLE;
    };

    const onOver = (event) => lockOn(isTarget(event.target));
    const onOut = (event) => {
      if (isTarget(event.target)) lockOn(false);
    };

    const onDown = () => reticle.classList.add('cursor-reticle--fire');
    const onUp = () => reticle.classList.remove('cursor-reticle--fire');

    label.textContent = LABEL_IDLE;

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div ref={reticleRef} className="cursor-reticle">
        <span className="cursor-reticle__ring" />
        <span className="cursor-reticle__bracket cursor-reticle__bracket--tl" />
        <span className="cursor-reticle__bracket cursor-reticle__bracket--tr" />
        <span className="cursor-reticle__bracket cursor-reticle__bracket--bl" />
        <span className="cursor-reticle__bracket cursor-reticle__bracket--br" />
        <span ref={labelRef} className="cursor-reticle__label">
          SCAN
        </span>
      </div>
      <div ref={crosshairRef} className="cursor-crosshair">
        <span className="cursor-crosshair__tick cursor-crosshair__tick--n" />
        <span className="cursor-crosshair__tick cursor-crosshair__tick--s" />
        <span className="cursor-crosshair__tick cursor-crosshair__tick--e" />
        <span className="cursor-crosshair__tick cursor-crosshair__tick--w" />
        <span className="cursor-crosshair__core" />
      </div>
    </div>
  );
}

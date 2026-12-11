import { useEffect, useRef } from 'react';

export default function NetworkBackground({ reduced = false }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let rafId = null;
    let isHidden = document.hidden;
    let lastTime = performance.now();
    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const mobile = width < 768;
      const count = mobile ? 24 : 50;
      const speedScale = mobile ? 0.24 : 0.34;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speedScale * 60,
        vy: (Math.random() - 0.5) * speedScale * 60,
        r: Math.random() * 1.3 + 1.2,
        violet: idx % 5 === 0,
      }));
    };

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = (dt) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const mobile = width < 768;
      const maxDist = mobile ? 115 : 145;
      const pointerDist = 165;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduced) {
          n.x += n.vx * dt;
          n.y += n.vy * dt;

          if (n.x < 0 || n.x > width) {
            n.vx *= -1;
            n.x = Math.max(0, Math.min(width, n.x));
          }
          if (n.y < 0 || n.y > height) {
            n.vy *= -1;
            n.y = Math.max(0, Math.min(height, n.y));
          }

          if (pointer.active) {
            const dx = n.x - pointer.x;
            const dy = n.y - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 > 1 && d2 < pointerDist * pointerDist) {
              const dist = Math.sqrt(d2);
              const force = ((pointerDist - dist) / pointerDist) * 26 * dt;
              n.x += (dx / dist) * force;
              n.y += (dy / dist) * force;
            }
          }
        }
      }

      // Node-to-node links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.2;
            ctx.strokeStyle =
              a.violet || b.violet
                ? `rgba(139, 92, 246, ${alpha.toFixed(3)})`
                : `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Pointer-to-node reactive links
        if (!reduced && pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < pointerDist) {
            const alpha = (1 - pdist / pointerDist) * 0.38;
            ctx.strokeStyle = a.violet
              ? `rgba(139, 92, 246, ${alpha.toFixed(3)})`
              : `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let boost = 0;
        if (!reduced && pointer.active) {
          const pdist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (pdist < pointerDist) {
            boost = (1 - pdist / pointerDist) * 0.45;
          }
        }
        const alpha = Math.min(0.85, 0.34 + boost);
        ctx.fillStyle = n.violet
          ? `rgba(139, 92, 246, ${alpha.toFixed(3)})`
          : `rgba(0, 229, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + boost * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (isHidden || reduced) {
        rafId = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced || isHidden || rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    drawFrame(0);
    if (!reduced && !isHidden) {
      startLoop();
    }

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame(0);
    });
    resizeObserver.observe(container);

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reduced]);

  return (
    <div ref={containerRef} className="h-full w-full" aria-hidden="true">
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
    </div>
  );
}

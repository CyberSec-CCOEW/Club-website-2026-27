import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import CscMark from "./CscLogo.jsx";
import "./WebsiteLoader.css";

/* ------------------------------------------------------------------
   CSC INTRO — light, CSS-driven, ends by docking the logo into the
   home page hero (the element marked [data-hero-logo]).

   boot  : matrix rain only, a short beat before the logo      (BOOT_MS)
   build : circuit traces draw, logo assembles,
           fingerprint scan, title decrypts          (BUILD_MS)
   dock  : backdrop fades, logo flies into the hero  (DOCK_MS)
------------------------------------------------------------------ */
const BOOT_MS = 900;
const BUILD_MS = 2400;
const DOCK_MS = 900;
const INTRO_SESSION_KEY = "csc-loader-intro-played";

const ROOT = document.documentElement;
const TITLE = "CYBER SECURITY CLUB";
const GLYPHS = "01<>/\\#$%&*+=";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Lightweight matrix rain: one canvas, ~20fps, transparent fade trails. */
function MatrixRain() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const CHARS = "01010101<>/{}$#=+*";
    const FPS_GAP = 50; // ms between frames (~20fps)
    let size, cols, drops, w, h, raf, last = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      size = w < 600 ? 15 : 19;
      cols = Math.ceil(w / size);
      drops = Array.from({ length: cols }, () => -Math.random() * (h / size));
      ctx.font = `600 ${size}px "Space Mono", Consolas, monospace`;
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (t - last < FPS_GAP) return;
      last = t;

      // fade previous frame (keeps the canvas transparent)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,.14)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      for (let i = 0; i < cols; i += 1) {
        const y = drops[i] * size;
        if (y > 0) {
          const bright = Math.random() > 0.965;
          ctx.fillStyle = bright ? "#eaffff" : i % 3 === 0 ? "#a855f7" : "#00d9f5";
          ctx.fillText(CHARS[(Math.random() * CHARS.length) | 0], i * size, y);
        }
        drops[i] += 1;
        if (y > h && Math.random() > 0.975) drops[i] = -Math.random() * 12;
      }
    }

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas className="cl-matrix" ref={ref} />;
}

export default function WebsiteLoader() {
  const [playIntro] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== "true";
    } catch {
      return true;
    }
  });
  const [visible, setVisible] = useState(playIntro);
  const [reduced] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState(reduced ? "build" : "boot");
  const [fast, setFast] = useState(reduced);
  const [flies, setFlies] = useState(true);
  const [buildDone, setBuildDone] = useState(false);
  const [ready, setReady] = useState(() => document.readyState === "complete");

  const stageRef = useRef(null);
  const titleRef = useRef(null);
  const docked = useRef(false);
  const timers = useRef([]);

  const later = (fn, ms) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  // Hide the home page content until the intro hands over to it.
  useLayoutEffect(() => {
    if (!playIntro) return undefined;
    ROOT.classList.add("csc-intro-active", "csc-logo-pending");
    return () => ROOT.classList.remove("csc-intro-active", "csc-logo-pending");
  }, [playIntro]);

  useEffect(() => {
    if (!playIntro) return;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      /* intro still works without storage */
    }
  }, [playIntro]);

  // Wait for the page to finish loading before leaving the intro.
  useEffect(() => {
    if (ready) return undefined;
    const markReady = () => setReady(true);
    window.addEventListener("load", markReady, { once: true });
    return () => window.removeEventListener("load", markReady);
  }, [ready]);

  // Timeline.
  useEffect(() => {
    if (!playIntro) return undefined;
    if (reduced) {
      later(() => setBuildDone(true), 1100);
    } else {
      later(() => setPhase("build"), BOOT_MS);
      later(() => setBuildDone(true), BOOT_MS + BUILD_MS);
    }
    const pending = timers.current;
    return () => {
      pending.forEach(window.clearTimeout);
      timers.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playIntro]);

  useEffect(() => {
    if (buildDone && ready) dock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buildDone, ready]);

  // Title "decrypt" — updates one text node, no React re-renders.
  useEffect(() => {
    if (phase === "boot" || !titleRef.current) return undefined;
    const el = titleRef.current;
    if (fast) {
      el.textContent = TITLE;
      return undefined;
    }
    const total = 950;
    const begin = performance.now() + 900;
    const id = window.setInterval(() => {
      const t = Math.min(1, Math.max(0, (performance.now() - begin) / total));
      const solved = Math.floor(t * TITLE.length);
      let out = "";
      for (let i = 0; i < TITLE.length; i += 1) {
        const ch = TITLE[i];
        out += ch === " " || i < solved ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = performance.now() < begin ? "" : out;
      if (t >= 1) {
        el.textContent = TITLE;
        window.clearInterval(id);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [phase, fast]);

  function dock() {
    if (docked.current) return;
    docked.current = true;

    const stage = stageRef.current;
    const target = document.querySelector("[data-hero-logo]");
    let canFly = false;

    if (stage && target) {
      window.scrollTo(0, 0);
      const from = stage.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      if (to.width > 0 && to.top < window.innerHeight * 0.92 && to.bottom > 0) {
        stage.style.setProperty("--dx", `${to.left + to.width / 2 - (from.left + from.width / 2)}px`);
        stage.style.setProperty("--dy", `${to.top + to.height / 2 - (from.top + from.height / 2)}px`);
        stage.style.setProperty("--ds", String(to.width / from.width));
        canFly = true;
      }
    }

    setFlies(canFly);
    setPhase("dock");
    ROOT.classList.remove("csc-intro-active"); // hero text starts revealing

    later(() => {
      ROOT.classList.remove("csc-logo-pending"); // real hero logo appears...
      setVisible(false); // ...exactly where the flying one lands
    }, canFly ? DOCK_MS : 650);
  }

  function skip() {
    if (docked.current) return;
    setFast(true);
    setBuildDone(true);
    setPhase("build");
  }

  if (!visible) return null;

  return (
    <div
      className="cyber-loader"
      data-phase={phase}
      data-fast={fast ? "true" : undefined}
      data-fly={flies ? "true" : "false"}
      role="status"
      aria-label="Loading Cyber Security Club"
    >
      <div className="cl-bg" aria-hidden="true">
        <div className="cl-grid" />
        {!reduced && <MatrixRain />}
        <div className="cl-beam" />
        <div className="cl-vignette" />
      </div>

      <div className="cl-hud" aria-hidden="true">
        <span>CSC // SECURE BOOT</span>
        <span className="cl-live"><i /> LIVE</span>
      </div>

      {/* Logo build */}
      <main className="cl-core">
        <CscMark className="cl-stage" animated markRef={stageRef}>
          <div className="cl-scan" aria-hidden="true"><span /></div>
          <div className="cl-sweep" aria-hidden="true" />
        </CscMark>

        <div className="cl-brand">
          <div className="cl-title" ref={titleRef} aria-label={TITLE} />
          <div className="cl-sub">EXPLORE. ANALYZE. SECURE.</div>
          <div className="cl-status"><span>&gt;</span> IDENTITY VERIFIED<em>_</em></div>
        </div>
      </main>

      <div className="cl-progress" aria-hidden="true"><span /></div>
      <button className="cl-skip" type="button" onClick={skip}>SKIP ▸</button>
    </div>
  );
}
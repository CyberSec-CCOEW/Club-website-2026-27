import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './LetterPortalHero.css';

const SVG_WIDTH = 1200;
const RADIAL_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export default function LetterPortalHero() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const teamTextRef = useRef(null);
  const rafParallaxRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  const geometryRef = useRef({
    vw: SVG_WIDTH,
    vh: 680,
    portalX: SVG_WIDTH * 0.58,
    portalY: 360,
  });
  const [svgHeight, setSvgHeight] = useState(680);

  useLayoutEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const updateMedia = () => setIsMobile(mq.matches);
    updateMedia();
    mq.addEventListener('change', updateMedia);
    return () => mq.removeEventListener('change', updateMedia);
  }, []);

  useLayoutEffect(() => {
    const measureSvgPortal = () => {
      const stageEl = stageRef.current;
      const svgEl = svgRef.current;
      const teamEl = teamTextRef.current;
      if (!stageEl || !svgEl || !teamEl) return;

      const rect = stageEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const vh = Math.round((SVG_WIDTH * rect.height) / rect.width);
      setSvgHeight(vh);

      let portalX = SVG_WIDTH * 0.575;
      let portalY = vh * 0.54;

      try {
        const aExtent = teamEl.getExtentOfChar(2);
        if (aExtent && aExtent.width > 0 && aExtent.height > 0) {
          portalX = aExtent.x + aExtent.width * 0.5;
          portalY = aExtent.y + aExtent.height * 0.5;
        }
      } catch {
        // Fallback already initialized
      }

      geometryRef.current = {
        vw: SVG_WIDTH,
        vh,
        portalX,
        portalY,
      };

      if (prefersReducedMotion || scrollProgressRef.current < 0.05) {
        svgEl.setAttribute('viewBox', `0 0 ${SVG_WIDTH} ${vh}`);
      }
    };

    measureSvgPortal();

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) requestAnimationFrame(measureSvgPortal);
      });
    }

    const observer = new ResizeObserver(() => {
      requestAnimationFrame(measureSvgPortal);
    });
    if (stageRef.current) observer.observe(stageRef.current);

    window.addEventListener('resize', measureSvgPortal);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('resize', measureSvgPortal);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || isMobile) return undefined;

    const onPointerMove = (event) => {
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

      if (rafParallaxRef.current) cancelAnimationFrame(rafParallaxRef.current);
      rafParallaxRef.current = requestAnimationFrame(() => {
        stageEl.style.setProperty('--px', nx.toFixed(3));
        stageEl.style.setProperty('--py', ny.toFixed(3));
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafParallaxRef.current) cancelAnimationFrame(rafParallaxRef.current);
    };
  }, [prefersReducedMotion, isMobile]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Crisp SVG viewBox zoom into the triangular opening of 'A'
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const p = clamp01(latest);
    scrollProgressRef.current = p;

    if (prefersReducedMotion) return;
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const { vw, vh, portalX, portalY } = geometryRef.current;

    const zoomProgress = clamp01(p / 0.8);
    const easedZoom =
      zoomProgress < 0.5
        ? 2 * zoomProgress * zoomProgress
        : 1 - Math.pow(-2 * zoomProgress + 2, 2) / 2;

    const maxZoom = isMobile ? 26 : 48;
    const zoom = Math.pow(maxZoom, easedZoom);

    const centerProgress = clamp01(p / 0.42);
    const easedCenter = 1 - Math.pow(1 - centerProgress, 3);

    const cx = vw * 0.5 + (portalX - vw * 0.5) * easedCenter;
    const cy = vh * 0.5 + (portalY - vh * 0.5) * easedCenter;

    const currentW = vw / zoom;
    const currentH = vh / zoom;
    const minX = cx - currentW * 0.5;
    const minY = cy - currentH * 0.5;

    svgEl.setAttribute(
      'viewBox',
      `${minX.toFixed(3)} ${minY.toFixed(3)} ${currentW.toFixed(3)} ${currentH.toFixed(3)}`
    );
  });

  // Synchronized Letter Portal scroll curves:
  // 1. Background elements fade smoothly to black as the letter enlarges (0.06 -> 0.45)
  const bgOpacity = useTransform(scrollYProgress, [0, 0.08, 0.45], [1, 0.92, 0]);
  const metaLabelsOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  // 2. Enlarged letter geometry fades out cleanly after passing through 'A' (0.60 -> 0.82)
  const headingOpacity = useTransform(scrollYProgress, [0, 0.6, 0.82], [1, 1, 0]);

  // 3. Brief transition through darkness dissolves into the holographic carousel (0.80 -> 1.0)
  const stageOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  const headingFontLine1 = 74;
  const headingFontLine2 = 108;
  const centerY = svgHeight * 0.5;
  const line1Y = centerY - 46;
  const line2Y = centerY + 50;
  const kickerY = line1Y - 72;
  const subtitleY = line2Y + 82;

  return (
    <section
      ref={trackRef}
      className={`team-portal-hero ${isMobile ? 'team-portal-hero--mobile' : ''} ${
        prefersReducedMotion ? 'team-portal-hero--reduced' : ''
      }`}
      aria-label="Meet the Team"
    >
      <motion.div
        ref={stageRef}
        className="team-portal-hero__sticky"
        style={prefersReducedMotion ? undefined : { opacity: stageOpacity }}
      >
        {/* Background environment fades to pure dark as the letter enlarges */}
        <motion.div
          className="hero-bg-layer"
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { opacity: bgOpacity }}
        >
          {/* Layer 0: Full-bleed atmospheric lighting, beams, haze & seamless edge vignette */}
          <div className="hero-env-lighting">
            <span className="hero-beam hero-beam--left" />
            <span className="hero-beam hero-beam--right" />
            <span className="hero-haze" />
            <span className="hero-vignette" />
          </div>

          {/* Layer 1: Full-screen dual technical grid */}
          <div className="hero-hud-grid" />

          {/* Layer 2: Perspective 3D wireframe floor + glowing projection platform */}
          <div className="hero-hud-floor-wrap">
            <div className="hero-hud-floor" />
            <div className="hero-projection-platform">
              <span className="proj-ring proj-ring--outer" />
              <span className="proj-ring proj-ring--inner" />
              <span className="proj-beam" />
            </div>
          </div>

          {/* Layer 3: Dramatic Energy Portal centered behind heading */}
          <div className="hero-energy-portal">
            <svg viewBox="0 0 820 820" className="hero-energy-portal__svg">
              <defs>
                <linearGradient id="portal-arc-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EAF6FF" />
                  <stop offset="45%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
                <linearGradient id="portal-arc-purple" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00E5FF" />
                  <stop offset="55%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>

              <g className="portal-ring portal-ring--ticks">
                {RADIAL_TICKS.map((deg) => (
                  <line
                    key={deg}
                    x1="410"
                    y1="26"
                    x2="410"
                    y2={deg % 30 === 0 ? '44' : '35'}
                    stroke={deg % 30 === 0 ? 'rgba(0, 229, 255, 0.78)' : 'rgba(0, 229, 255, 0.3)'}
                    strokeWidth={deg % 30 === 0 ? '2' : '1'}
                    transform={`rotate(${deg} 410 410)`}
                  />
                ))}
              </g>

              <g className="portal-ring portal-ring--outer">
                <circle
                  cx="410"
                  cy="410"
                  r="356"
                  fill="none"
                  stroke="url(#portal-arc-cyan)"
                  strokeWidth="2.4"
                  strokeDasharray="130 42 56 42 210 50"
                />
                <circle
                  cx="410"
                  cy="410"
                  r="340"
                  fill="none"
                  stroke="rgba(168, 85, 247, 0.4)"
                  strokeWidth="1.2"
                  strokeDasharray="6 14"
                />
              </g>

              <g className="portal-ring portal-ring--mid">
                <circle
                  cx="410"
                  cy="410"
                  r="292"
                  fill="none"
                  stroke="url(#portal-arc-purple)"
                  strokeWidth="3"
                  strokeDasharray="165 75 95 75"
                />
                <circle
                  cx="410"
                  cy="410"
                  r="272"
                  fill="none"
                  stroke="rgba(234, 246, 255, 0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="24 18 8 18"
                />
              </g>

              <g className="portal-ring portal-ring--pulse">
                <circle
                  cx="410"
                  cy="410"
                  r="224"
                  fill="none"
                  stroke="rgba(0, 229, 255, 0.24)"
                  strokeWidth="1.5"
                />
                <circle
                  className="portal-pulse-arc"
                  cx="410"
                  cy="410"
                  r="224"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="70 1340"
                />
                <circle
                  className="portal-pulse-arc portal-pulse-arc--purple"
                  cx="410"
                  cy="410"
                  r="198"
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="52 1190"
                />
              </g>

              <circle
                cx="410"
                cy="410"
                r="164"
                fill="none"
                stroke="rgba(234, 246, 255, 0.35)"
                strokeWidth="1"
                strokeDasharray="12 10"
              />
            </svg>
          </div>

          {/* Layer 4: Animated circuit traces (left & right) */}
          <svg className="hero-circuits hero-circuits--left" viewBox="0 0 340 440">
            <path className="circuit-base" d="M0 90 H102 L144 132 H256" />
            <path className="circuit-pulse" d="M0 90 H102 L144 132 H256" />
            <path className="circuit-base" d="M0 220 H136 L178 178 H284" />
            <path className="circuit-pulse circuit-pulse--alt" d="M0 220 H136 L178 178 H284" />
            <path className="circuit-base" d="M0 342 H88 L128 302 H224" />
            <path className="circuit-pulse" d="M0 342 H88 L128 302 H224" />
            <circle className="circuit-node" cx="256" cy="132" r="4" />
            <circle className="circuit-node circuit-node--purple" cx="284" cy="178" r="4" />
            <circle className="circuit-node" cx="224" cy="302" r="3.5" />
          </svg>

          <svg className="hero-circuits hero-circuits--right" viewBox="0 0 340 440">
            <path className="circuit-base" d="M340 94 H238 L196 136 H84" />
            <path className="circuit-pulse" d="M340 94 H238 L196 136 H84" />
            <path className="circuit-base" d="M340 224 H204 L162 182 H56" />
            <path className="circuit-pulse circuit-pulse--alt" d="M340 224 H204 L162 182 H56" />
            <path className="circuit-base" d="M340 346 H252 L212 306 H116" />
            <path className="circuit-pulse" d="M340 346 H252 L212 306 H116" />
            <circle className="circuit-node" cx="84" cy="136" r="4" />
            <circle className="circuit-node circuit-node--purple" cx="56" cy="182" r="4" />
            <circle className="circuit-node" cx="116" cy="306" r="3.5" />
          </svg>
        </motion.div>

        {/* Angular HUD corner brackets */}
        <motion.div
          className="hero-hud-corners"
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { opacity: metaLabelsOpacity }}
        >
          <span className="hud-corner hud-corner--tl" />
          <span className="hud-corner hud-corner--tr" />
          <span className="hud-corner hud-corner--bl" />
          <span className="hud-corner hud-corner--br" />
        </motion.div>

        {/* Outer edge technical status labels */}
        <motion.div
          className="hero-terminal-labels"
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { opacity: metaLabelsOpacity }}
        >
          <span className="hero-term-label hero-term-label--tl">
            <span className="hero-term-dot" />
            SYSTEM ONLINE
          </span>
          <span className="hero-term-label hero-term-label--tr">
            PERSONNEL DATABASE
          </span>
          <span className="hero-term-label hero-term-label--bl">
            SECURE CONNECTION
          </span>
          <span className="hero-term-label hero-term-label--br">
            SESSION // 2026–27
          </span>
        </motion.div>

        {/* Crisp Vector SVG Heading Group */}
        <h1 className="sr-only">MEET THE TEAM — THE HUMAN FIREWALL</h1>
        <motion.svg
          ref={svgRef}
          className="team-portal-svg"
          viewBox={`0 0 ${SVG_WIDTH} ${svgHeight}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { opacity: headingOpacity }}
        >
          <defs>
            <linearGradient
              id="team-portal-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="25%"
            >
              <stop offset="0%" stopColor="var(--accent-cyan)" />
              <stop offset="55%" stopColor="var(--accent-blue)" />
              <stop offset="100%" stopColor="var(--accent-purple)" />
            </linearGradient>

            <linearGradient
              id="team-sweep-gradient"
              x1="-35%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0.68)" />
              <stop offset="55%" stopColor="rgba(0,229,255,0.55)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              {!prefersReducedMotion && (
                <animate
                  attributeName="x1"
                  values="-55%;130%;130%"
                  keyTimes="0;0.38;1"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
              )}
              {!prefersReducedMotion && (
                <animate
                  attributeName="x2"
                  values="-20%;165%;165%"
                  keyTimes="0;0.38;1"
                  dur="4.4s"
                  repeatCount="indefinite"
                />
              )}
            </linearGradient>
          </defs>

          <motion.text
            x={SVG_WIDTH / 2}
            y={kickerY}
            textAnchor="middle"
            dominantBaseline="central"
            className="team-portal-svg__kicker"
            fontSize={isMobile ? 20 : 15}
            style={prefersReducedMotion ? undefined : { opacity: metaLabelsOpacity }}
          >
            [ THE HUMAN FIREWALL ]
          </motion.text>

          <text
            x={SVG_WIDTH / 2}
            y={line1Y}
            textAnchor="middle"
            dominantBaseline="central"
            className="team-portal-svg__line1"
            fontSize={headingFontLine1}
          >
            MEET THE
          </text>

          <text
            ref={teamTextRef}
            x={SVG_WIDTH / 2}
            y={line2Y}
            textAnchor="middle"
            dominantBaseline="central"
            className="team-portal-svg__line2"
            fontSize={headingFontLine2}
            fill="url(#team-portal-gradient)"
          >
            TEAM
          </text>

          <text
            x={SVG_WIDTH / 2}
            y={line2Y}
            textAnchor="middle"
            dominantBaseline="central"
            className="team-portal-svg__line2"
            fontSize={headingFontLine2}
            fill="url(#team-sweep-gradient)"
            opacity="0.72"
          >
            TEAM
          </text>

          <motion.text
            x={SVG_WIDTH / 2}
            y={subtitleY}
            textAnchor="middle"
            dominantBaseline="central"
            className="team-portal-svg__sub"
            fontSize={isMobile ? 19 : 14}
            style={prefersReducedMotion ? undefined : { opacity: metaLabelsOpacity }}
          >
            THE MINDS BEHIND THE DEFENSE
          </motion.text>
        </motion.svg>

        {/* Subtle SCROLL TO ACCESS cue */}
        <motion.div
          className="hero-scroll-cue"
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { opacity: scrollCueOpacity }}
        >
          <span className="hero-scroll-cue__text">SCROLL TO ACCESS</span>
          <span className="hero-scroll-cue__chevrons">
            <ChevronDown size={15} />
            <ChevronDown size={15} />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

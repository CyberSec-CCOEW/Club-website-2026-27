import React, { useEffect, useRef, useState } from "react";
import "./WebsiteLoader.css";

const FULL_INTRO_MS = 6600;
const EXIT_TRANSITION_MS = 600;
const INTRO_SESSION_KEY = 'csc-loader-intro-played';

const matrixRows = Array.from({ length: 13 }, (_, i) => ({
  id: i,
  top: 7 + i * 7.2,
  direction: i % 2 === 0 ? "left" : "right",
  speed: `${5 + (i % 4) * 1.5}s`,
  delay: `${(i % 5) * -0.8}s`,
  splitDelay: `${2.55 + ((i * 3) % 5) * 0.09}s`,
  tearY: `${((i % 5) - 2) * 2}px`,
  opacity: 0.25 + (i % 4) * 0.12,
  text: Array.from({ length: 65 }, (_, j) =>
    ((i * 7 + j * 3 + j * i) % 5 < 2 ? "1" : "0")
  ).join(" "),
}));

const terminalMessages = [
  "INITIALIZING SECURITY ENVIRONMENT",
  "LOADING CYBER MODULES",
  "ESTABLISHING SECURE CONNECTION",
  "SYNCHRONIZING SYSTEMS",
  "SYSTEM READY",
];

function MatrixRain() {
  return (
    <div className="matrix-rain" aria-hidden="true">
      {matrixRows.map((row) => (
        <div
          className={`matrix-row ${row.direction}`}
          key={row.id}
          style={{
            top: `${row.top}%`,
            "--row-speed": row.speed,
            "--row-delay": row.delay,
            "--row-opacity": row.opacity,
            "--split-delay": row.splitDelay,
            "--tear-y": row.tearY,
          }}
        >
          <div className="matrix-half matrix-left">
            <span>{row.text}  {row.text}</span>
          </div>
          <div className="matrix-half matrix-right">
            <span>{row.text}  {row.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
   LOGO GEOMETRY
   Traced directly from csc-logo_png.png (640px source -> 400 viewBox),
   so every shape follows the original artwork.
------------------------------------------------------------------ */
const LIGHT_TOP = "M221.9 80.9 L213.3 78.3 L209.4 77.5 L204.8 77.5 L202.5 76.9 L194.2 76.9 L191.9 77.5 L186.6 77.7 L181.2 79.7 L176.4 81.1 L171.1 83.8 L167.2 86.4 L164.8 87.3 L160.5 90.6 L158.8 91.6 L157.2 93.1 L156.6 94.2 L150.6 99.8 L147.8 103.1 L144.4 108.6 L141.6 114.8 L140.0 120.5 L137.7 126.6 L137.5 130.0 L136.2 136.1 L136.2 144.4 L135.6 146.7 L135.6 160.0 L136.2 162.3 L135.6 168.4 L135.8 198.3 L137.3 200.6 L140.0 202.7 L143.1 204.2 L149.2 208.3 L156.2 214.2 L157.5 214.8 L158.8 215.0 L165.8 218.9 L167.3 218.8 L168.4 217.0 L168.6 208.6 L169.2 206.2 L169.2 201.1 L170.3 198.1 L169.8 195.6 L169.8 194.2 L170.5 191.9 L169.8 188.8 L169.8 183.0 L170.5 180.6 L169.8 177.5 L169.8 163.6 L170.5 161.2 L170.5 147.3 L171.1 145.0 L171.1 138.0 L171.7 135.6 L171.7 133.0 L172.3 130.8 L172.3 129.7 L173.3 126.7 L177.0 120.6 L181.9 116.4 L184.5 114.7 L189.8 113.0 L192.7 113.0 L193.6 112.7 L199.4 113.0 L203.8 113.9 L210.6 117.3 L213.0 118.9 L217.3 122.8 L219.1 125.5 L220.6 126.1 L221.9 125.9 L226.7 122.7 L230.0 119.5 L234.5 116.6 L236.1 115.9 L237.3 114.4 L241.9 110.2 L244.4 108.3 L246.7 107.0 L249.5 103.9 L249.5 102.8 L247.7 100.0 L241.9 94.1 L238.8 91.6 L236.7 89.4 L230.6 85.6 L225.5 83.1Z";
const LIGHT_BOTTOM = "M135.9 225.0 L135.6 225.8 L135.6 255.6 L136.2 258.0 L136.2 261.9 L136.9 264.2 L136.9 266.2 L137.5 268.4 L137.5 269.5 L138.3 273.3 L139.1 274.8 L140.3 279.4 L145.6 289.4 L147.2 291.7 L152.2 297.5 L152.8 298.6 L158.1 303.9 L159.2 304.5 L161.9 307.0 L166.4 309.8 L174.8 313.9 L180.3 315.9 L186.2 316.7 L191.7 318.0 L195.0 318.0 L196.6 318.4 L198.3 318.4 L199.8 318.0 L206.2 318.0 L208.6 317.3 L211.2 317.3 L215.9 316.1 L217.7 315.9 L225.0 313.3 L228.0 311.4 L231.9 310.0 L240.5 303.9 L247.0 296.9 L250.8 292.3 L253.9 286.9 L255.0 285.6 L257.0 281.2 L259.1 275.8 L259.2 274.4 L258.3 272.7 L256.2 271.6 L253.9 270.8 L250.0 268.1 L242.7 264.5 L239.4 262.5 L237.5 260.9 L224.2 255.0 L222.3 255.6 L219.5 261.9 L217.8 263.8 L216.6 266.1 L213.0 269.7 L207.2 273.8 L202.5 275.0 L198.6 275.3 L192.2 274.4 L187.7 272.7 L183.1 269.1 L180.8 266.7 L176.4 261.1 L173.8 255.2 L173.4 252.8 L171.7 248.0 L170.9 244.7 L170.0 243.3 L163.8 239.4 L158.9 236.9 L152.8 232.3 L150.5 231.6 L145.6 229.1 L142.3 226.2 L138.3 224.5 L136.6 224.5Z";
const BLUE_WEDGE = "M250.9 107.7 L247.5 109.7 L242.3 114.1 L237.2 117.3 L234.1 120.6 L231.4 122.3 L227.3 126.2 L223.9 128.6 L222.8 130.0 L222.5 131.9 L223.1 134.2 L223.1 136.9 L223.8 139.2 L223.8 142.5 L225.0 146.7 L225.0 158.1 L224.4 160.5 L224.4 163.8 L225.2 165.6 L227.3 167.0 L229.4 168.9 L235.0 171.7 L238.6 173.9 L240.5 175.6 L243.4 176.7 L252.0 181.9 L254.7 182.8 L259.5 186.1 L261.4 186.6 L262.3 185.8 L263.0 183.8 L263.0 182.3 L262.3 180.0 L262.3 136.1 L260.9 129.7 L260.0 127.7 L259.8 125.9 L258.8 122.7 L258.4 120.3 L256.4 113.6 L253.8 108.6 L252.8 107.8Z";
const BLUE_MAIN = "M174.1 156.9 L173.1 158.6 L173.1 176.2 L172.5 178.6 L172.5 186.9 L172.0 188.6 L172.3 191.2 L172.0 192.3 L172.2 195.0 L171.9 199.4 L172.5 201.7 L172.5 211.9 L172.8 212.8 L173.8 213.0 L174.2 212.5 L175.5 209.5 L178.1 204.7 L183.6 199.1 L187.3 197.0 L194.8 194.8 L198.1 194.8 L200.5 195.5 L202.5 195.6 L204.5 196.7 L207.5 197.7 L211.1 199.5 L214.2 202.0 L217.2 205.0 L223.0 216.7 L223.3 220.8 L224.8 224.7 L225.6 228.0 L225.6 241.9 L224.4 247.3 L224.5 250.2 L225.3 251.9 L230.6 254.2 L233.1 255.9 L234.8 257.7 L239.1 259.7 L241.6 260.3 L243.6 261.9 L245.6 262.8 L247.3 264.1 L251.2 265.0 L253.9 266.9 L258.4 269.1 L260.2 268.9 L260.8 268.3 L261.1 267.3 L261.1 265.5 L262.3 260.6 L262.3 256.7 L263.0 254.4 L263.0 209.8 L261.9 206.9 L256.2 203.6 L254.1 201.7 L248.3 198.8 L242.5 195.0 L240.2 193.9 L238.1 192.2 L235.8 191.4 L227.5 186.6 L223.8 183.4 L218.6 181.2 L213.8 178.4 L210.0 175.5 L206.1 173.9 L200.6 169.1 L195.6 166.4 L193.3 165.8 L189.5 163.9 L185.0 160.5 L181.1 159.2 L176.9 156.4 L175.6 156.2Z";

const CIRCUIT_TRACES = [
  ["M46.2 160.0 L72.5 191.9 L112.5 192.5 L126.2 208.8 L130.6 216.2", "#4c6b73"],
  ["M133.8 124.4 L133.1 121.2 L76.9 51.2", "#577a84"],
  ["M51.2 105.0 L53.1 105.6 L76.2 134.4 L103.1 135.0 L115.0 150.0 L120.0 154.4", "#4d7078"],
  ["M237.5 76.2 L236.2 75.0 L236.2 9.4", "#5e9098"],
  ["M364.4 223.8 L386.2 196.9", "#1f3f4b"],
  ["M157.5 68.8 L158.8 70.6 L158.8 84.4 L157.5 86.9", "#50848b"],
  ["M22.5 195.6 L36.9 212.5 L40.6 213.1", "#264652"],
  ["M144.4 296.2 L141.9 295.0 L131.9 295.6 L83.8 355.6", "#3d575c"],
  ["M171.9 77.5 L173.1 74.4 L172.5 9.4 L173.8 6.9", "#21464e"],
  ["M267.5 181.2 L273.8 173.1 L273.8 162.5 L275.0 156.2 L289.4 138.1 L293.1 135.0 L319.4 134.4 L343.1 105.6", "#52747d"],
  ["M222.5 6.9 L223.1 74.4", "#214a4e"],
  ["M253.8 13.1 L253.1 81.9 L253.8 92.5 L255.0 93.8", "#1a3b41"],
  ["M110.6 33.8 L125.0 51.9 L125.0 86.9 L126.2 87.5", "#1b393f"],
  ["M281.9 25.0 L282.5 36.2", "#18353c"],
  ["M358.1 86.9 L350.0 96.9", "#384b52"],
  ["M256.2 295.0 L262.5 295.0 L267.5 300.0 L313.1 357.5", "#3e555b"],
  ["M265.0 140.0 L265.6 136.9 L271.9 130.0 L275.6 123.8 L290.6 106.9 L290.6 105.6 L308.8 83.1 L308.8 38.8", "#4f727c"],
  ["M34.4 146.2 L35.0 145.6 L26.9 135.6 L27.5 134.4", "#2c454b"],
  ["M210.0 5.6 L210.0 31.2 L208.8 32.5", "#1f464b"],
  ["M31.9 124.4 L25.6 116.9 L25.0 114.4", "#244b55"],
  ["M60.0 64.4 L60.0 66.2 L126.9 150.0", "#52727c"],
  ["M268.1 211.9 L268.8 208.8 L271.9 206.2 L282.5 192.5 L323.1 191.9 L348.1 160.6", "#4c6c73"],
  ["M122.5 176.2 L124.4 176.2 L127.5 179.4 L131.2 186.2", "#507681"],
  ["M120.6 224.4 L111.2 213.1 L105.6 213.1", "#1a363c"],
  ["M106.9 228.8 L98.1 229.4", "#1a343c"],
  ["M358.1 105.6 L360.6 105.0 L365.0 99.4", "#284c5a"],
  ["M30.6 223.8 L8.8 196.2", "#1f3e4b"],
  ["M268.8 72.5 L268.8 20.0 L267.5 17.5", "#557f87"],
  ["M358.8 169.4 L368.1 158.8 L379.4 158.1 L386.9 148.8", "#244753"],
  ["M301.9 151.9 L291.2 151.2 L285.6 158.1", "#1c383e"],
  ["M282.5 43.1 L281.9 98.8 L262.5 122.5", "#1b3a3f"],
  ["M371.9 278.1 L301.9 278.1 L291.9 266.2 L275.0 265.6 L266.2 255.6 L265.6 251.9", "#3b565d"],
  ["M371.9 196.2 L359.4 211.9 L355.6 213.1", "#264750"],
  ["M146.9 13.1 L145.6 98.8", "#1e444a"],
  ["M120.6 170.0 L121.9 167.5 L121.2 161.9 L120.0 160.6", "#476c7d"],
  ["M338.1 64.4 L267.5 152.5 L265.6 156.9", "#507279"],
  ["M288.8 176.9 L296.9 176.2", "#18373c"],
  ["M36.2 168.8 L28.1 159.4 L15.6 158.1 L11.2 153.1 L11.2 151.2", "#234754"],
  ["M272.5 225.6 L283.8 213.1 L296.9 213.1", "#1a363e"],
  ["M131.9 249.4 L131.2 252.5 L120.6 265.6 L103.8 266.2 L93.1 278.1 L22.5 278.1", "#3a555d"],
  ["M358.8 145.6 L362.5 143.1 L368.8 135.0", "#314850"],
  ["M160.0 10.6 L158.8 15.0 L158.8 61.2", "#5b8c96"],
  ["M185.0 68.1 L185.6 5.6", "#234a4f"],
];

const CIRCUIT_NODES = [
  [131.6, 277.2, 2.4],
  [264.1, 277.2, 2.8],
  [284.5, 238.8, 2.5],
  [270.9, 239.1, 2.8],
  [124.7, 239.1, 2.8],
  [110.9, 239.1, 3.0],
  [284.9, 229.4, 2.7],
  [386.2, 229.1, 2.8],
  [270.6, 229.1, 2.9],
  [124.4, 229.0, 2.9],
  [110.8, 229.0, 2.8],
  [99.1, 179.1, 2.4],
  [311.2, 176.9, 2.2],
  [285.0, 176.6, 2.8],
  [122.5, 173.1, 2.2],
  [282.2, 162.2, 2.8],
  [121.2, 157.8, 2.2],
  [130.0, 153.1, 2.2],
  [22.8, 130.3, 4.4],
  [373.8, 128.4, 5.1],
  [356.2, 110.3, 3.8],
  [346.6, 101.6, 2.8],
  [48.8, 100.9, 3.8],
  [253.8, 98.1, 3.8],
  [125.3, 91.9, 3.1],
  [236.2, 81.2, 3.1],
  [159.4, 66.2, 2.2],
  [91.9, 45.0, 2.5],
  [210.0, 37.8, 4.1],
  [134.9, 20.6, 4.4],
];

// fingerprint ridges, ordered from the centre outwards
const FINGERPRINT = [
  "M186.2 220.0 L191.2 215.0 L196.9 213.1 L201.2 213.8 L203.8 215.0 L208.8 221.2 L211.2 230.0",
  "M195.6 202.5 L201.2 203.1 L206.2 205.6 L213.8 213.8 L218.1 225.0 L220.0 241.2",
  "M181.9 255.0 L179.4 238.8 L179.4 228.8 L180.6 221.9 L184.4 215.0 L190.6 209.4 L193.8 208.1 L201.2 208.8",
  "M177.5 248.1 L175.6 236.2 L175.6 228.8 L176.9 221.2 L181.2 211.9 L187.5 205.6 L191.2 203.8",
  "M206.9 211.9 L212.5 220.0 L215.6 232.5 L216.9 250.6",
  "M201.9 245.0 L201.2 244.4 L200.6 231.9 L198.1 229.4 L196.2 229.4 L194.4 231.2 L194.4 232.5",
  "M198.1 244.4 L197.5 234.4 L195.6 233.8",
  "M206.2 262.5 L205.6 244.4 L203.8 229.4 L199.4 224.4 L196.9 223.8 L195.0 224.4 L190.6 229.4 L192.5 263.8",
  "M194.4 233.8 L195.0 244.4",
  "M195.6 218.8 L201.2 219.4 L204.4 222.5 L207.5 228.8 L209.4 238.8 L209.4 251.9 L210.0 252.5 L209.4 260.0 L210.0 260.6",
  "M189.4 261.9 L188.8 261.2 L188.8 251.9 L186.9 237.5 L186.9 230.6 L188.1 225.0 L192.5 220.0",
  "M185.6 260.0 L185.0 248.8 L183.1 238.1 L183.8 226.2",
  "M213.8 256.9 L213.1 256.2 L212.5 238.1",
  "M202.5 263.8 L201.9 246.2",
  "M199.4 264.4 L198.8 246.2",
  "M195.6 254.4 L196.2 263.8",
];

const CHEVRONS_DOWN = [
  "M191.9 133.1 H204.4 L198.1 141.9Z",
  "M191.9 143.8 H204.4 L198.1 152.5Z",
  "M191.9 154.4 H204.4 L198.1 163.1Z",
];

const CHEVRONS_UP = [
  "M193.1 330.0 H204.4 L198.8 321.2Z",
  "M193.1 341.2 H204.4 L198.8 332.5Z",
  "M193.1 353.1 H204.4 L198.8 344.4Z",
];

function CircuitLogo() {
  return (
    <svg
      className="csc-logo"
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Cyber Security Club logo"
    >
      <defs>
        <filter id="logoGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <clipPath id="circleClip">
          <circle cx="200" cy="200" r="199" />
        </clipPath>
      </defs>

      {/* Circular circuit-board background */}
      <g className="circuit-background" clipPath="url(#circleClip)">
        <circle cx="200" cy="200" r="199" fill="#031c1f" />

        <g fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="circuit-traces">
          {CIRCUIT_TRACES.map(([d, color], i) => (
            <path key={i} d={d} stroke={color} pathLength="500" />
          ))}
        </g>

        <g fill="#2a8fa5" className="circuit-nodes">
          {CIRCUIT_NODES.map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      </g>

      {/* S symbol: four pieces, same colours and cuts as the original */}
      <g className="s-symbol" filter="url(#logoGlow)">
        <path className="logo-piece piece-one" fill="#03b2d3" d={LIGHT_TOP} />
        <path className="logo-piece piece-two" fill="#0077b8" d={BLUE_WEDGE} />
        <path className="logo-piece piece-three" fill="#0077b8" d={BLUE_MAIN} />
        <path className="logo-piece piece-four" fill="#03b2d3" d={LIGHT_BOTTOM} />
      </g>

      {/* Fingerprint inside its dark oval */}
      <g className="fingerprint">
        <ellipse cx="198" cy="235" rx="26" ry="38.5" fill="#041320" />
        <g
          fill="none"
          stroke="#7fd0e0"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fingerprint-lines"
        >
          {FINGERPRINT.map((d, i) => (
            <path
              key={i}
              d={d}
              pathLength="100"
              style={{ animationDelay: `${(4.7 + i * 0.05).toFixed(2)}s` }}
            />
          ))}
        </g>
      </g>

      {/* Chevrons above and below the mark */}
      <g className="logo-details">
        <g fill="#03b2d3">
          {CHEVRONS_DOWN.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <g fill="#1b8aa3">
          {CHEVRONS_UP.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </g>
    </svg>
  );
}

export default function WebsiteLoader({ isReady = false }) {
  const [playIntro] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [pageReady, setPageReady] = useState(() => document.readyState === 'complete');
  const [visible, setVisible] = useState(playIntro);
  const [exiting, setExiting] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const startedAt = useRef(performance.now());
  const ready = isReady || pageReady;

  useEffect(() => {
    if (!playIntro) return;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Keep the intro working when browser storage is unavailable.
    }
  }, [playIntro]);

  useEffect(() => {
    if (document.readyState === 'complete') {
      setPageReady(true);
      return undefined;
    }

    const markReady = () => setPageReady(true);
    const markFailed = (event) => {
      if (event instanceof ErrorEvent || event.type === 'unhandledrejection') markReady();
    };

    window.addEventListener('load', markReady, { once: true });
    window.addEventListener('pageshow', markReady, { once: true });
    window.addEventListener('error', markFailed, true);
    window.addEventListener('unhandledrejection', markFailed);
    return () => {
      window.removeEventListener('load', markReady);
      window.removeEventListener('pageshow', markReady);
      window.removeEventListener('error', markFailed, true);
      window.removeEventListener('unhandledrejection', markFailed);
    };
  }, []);

  // Let the complete logo and text reveal play before leaving for the site.
  useEffect(() => {
    if (!ready || !visible) return undefined;

    const remaining = Math.max(0, FULL_INTRO_MS - (performance.now() - startedAt.current));
    let removeTimer;
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      removeTimer = window.setTimeout(() => {
        setVisible(false);
        setExiting(false);
      }, EXIT_TRANSITION_MS);
    }, remaining);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [ready, visible]);

  // Cycle through terminal messages if loading takes longer.
  useEffect(() => {
    if (!visible) return;

    const timer = setInterval(() => {
      setMessageIndex((current) => (current + 1) % terminalMessages.length);
    }, 1800);

    return () => clearInterval(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`cyber-loader matrix-only ${exiting ? "loader-exit" : ""}`}>
      <MatrixRain />

      <div className="loader-vignette" />
      <div className="loader-scanline" />
      <div className="loader-glitch-layer" aria-hidden="true">
        <div className="glitch-flash glitch-flash-one" />
        <div className="glitch-flash glitch-flash-two" />
        <div className="glitch-flash glitch-flash-three" />

        <div className="glitch-scan glitch-scan-one" />
        <div className="glitch-scan glitch-scan-two" />

        <div className="glitch-noise-line" />
        <div className="glitch-horizontal-tear" />
      </div>

      <main className="loader-content">
        <div className="logo-stage">
          <div className="logo-orbit orbit-one" />
          <div className="logo-orbit orbit-two" />
          <div className="logo-aura" />

          <CircuitLogo />
          <div className="logo-glitch-overlay" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="logo-light-sweep" />
        </div>

        <div className="loader-brand">
          <div className="brand-title">
            CYBER SECURITY CLUB
          </div>

          <div className="brand-subtitle">
            EXPLORE. ANALYZE. SECURE.
          </div>
        </div>

        <div className="terminal-status">
          <span className="terminal-prompt">&gt;</span>
          <span>{terminalMessages[messageIndex]}</span>
          <span className="terminal-cursor">_</span>
        </div>

        <div className="loader-footer">
          <span>CSC // SYSTEM INITIALIZATION</span>
          <span className="connection-status">
            <i />
            CONNECTING
          </span>
        </div>
      </main>
    </div>
  );
}

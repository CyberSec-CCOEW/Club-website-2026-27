import { useEffect, useId, useRef, useState } from 'react';
import EarthSphere from './EarthSphere.jsx';
import { activeRouteAt, cities, routes, routeStartTime } from './earthNetwork.js';
import vaultImage from './assets/vault-chamber.png';

const bolts = Array.from({ length: 6 }, (_, index) => index);
const plates = Array.from({ length: 12 }, (_, index) => index);

const networkNodes = [[198, 181], [152, 212], [237, 281], [286, 355], [321, 163], [355, 171], [359, 227], [384, 337], [430, 206], [449, 259], [471, 323]];

export function OrbitInterface({ startedAt }) {
  const [activeRoute, setActiveRoute] = useState(-1);

  useEffect(() => {
    const elapsed = performance.now() - startedAt;
    setActiveRoute(activeRouteAt(elapsed));
    const timers = routes.flatMap((_, index) => {
      const remaining = routeStartTime(index) - elapsed;
      return remaining > 0 ? [window.setTimeout(() => setActiveRoute(index), remaining)] : [];
    });
    return () => timers.forEach(window.clearTimeout);
  }, [startedAt]);

  const active = routes[activeRoute];

  return <div className="vault-orbit-interface">
    <svg className="vault-orbit-backplane" viewBox="0 0 1200 700" preserveAspectRatio="none">
      <g className="vault-orbit-traces">
        <path d="M0 115h160l74 74h139l71 71M0 150h133l78 78h140l61 61M0 256h225l51 51h108M0 328h171l51 51h175M0 420h158l48-48h71M0 570h206l55-55h100l54-54M1200 115h-160l-74 74H827l-71 71M1200 150h-133l-78 78H849l-61 61M1200 256H975l-51 51H816M1200 328h-171l-51 51H803M1200 420h-158l-48-48h-71M1200 570H994l-55-55H839l-54-54" />
        <path d="M260 0v40l97 96h100M940 0v40l-97 96H743M331 700v-45l79-79h84M869 700v-45l-79-79h-84" />
      </g>
      <g className="vault-orbit-trace-dots">
        <circle cx="160" cy="115" r="3" /><circle cx="225" cy="256" r="3" />
        <circle cx="206" cy="570" r="3" /><circle cx="1040" cy="115" r="3" />
        <circle cx="975" cy="256" r="3" /><circle cx="994" cy="570" r="3" />
      </g>
      <g className="vault-orbit-coordinate-text">
        <text x="27" y="255">01 00 11 01 10</text>
        <text x="84" y="321">NET :: 0xC4</text>
        <text x="40" y="557">&lt;route /&gt;</text>
        <text x="1040" y="244">10 01 00 11 01</text>
        <text x="980" y="319">IPv4 :: IPv6</text>
        <text x="1060" y="551">[ NODE ]</text>
      </g>
    </svg>
    <div className="vault-orbit-readout vault-orbit-readout--title">
      <span>ROUTING VISUALIZATION</span>
      <strong>Global network</strong>
      <div className="vault-orbit-route" data-route={activeRoute}>
        {active && <span key={activeRoute}>{cities[active[0]].name} <b>→</b> {cities[active[1]].name}</span>}
        <div className="vault-orbit-progress">
          {routes.map((route, index) => <i key={route[1]} data-lit={index <= activeRoute} />)}
        </div>
      </div>
    </div>
    <div className="vault-orbit-readout vault-orbit-readout--legend">
      <strong>Internet routing</strong>
      <span><i /> Network node</span>
      <span><i /> Connection path</span>
    </div>
  </div>;
}

export function NetworkGlobe({ startedAt, still = false }) {
  const [surfaceReady, setSurfaceReady] = useState(false);
  const id = useId();
  const ocean = id + '-ocean';
  const land = id + '-land';
  const silhouette = id + '-silhouette';
  const horizon = id + '-horizon';

  return <div className="vault-orbit-scene">
    <svg className="vault-globe" viewBox="0 0 640 500" aria-hidden="true">
      <defs>
        <radialGradient id={ocean} cx=".38" cy=".29" r=".73">
          <stop stopColor="#204f7c" />
          <stop offset=".57" stopColor="#0b2548" />
          <stop offset=".91" stopColor="#050d25" />
          <stop offset="1" stopColor="#142e54" />
        </radialGradient>
        <linearGradient id={land} x2=".65" y2="1">
          <stop stopColor="#4288ae" />
          <stop offset="1" stopColor="#142c51" />
        </linearGradient>
        <linearGradient id={horizon} x2=".8" y2="1">
          <stop stopColor="#93e6fc" />
          <stop offset=".58" stopColor="#3d86cb" />
          <stop offset="1" stopColor="#9d82d8" />
        </linearGradient>
        <clipPath id={silhouette}><circle cx="320" cy="245" r="175" /></clipPath>
      </defs>

      <ellipse className="vault-globe-orbit vault-globe-orbit--back" cx="320" cy="245" rx="257" ry="79" transform="rotate(-17 320 245)" />
      <circle className="vault-globe-markers" cx="320" cy="245" r="204" />
      <circle className="vault-globe-markers vault-globe-markers--outer" cx="320" cy="245" r="221" />
      <circle cx="320" cy="245" r="185" fill="none" stroke="#458ac2" strokeOpacity=".17" strokeWidth="7" />
      <circle className="vault-earth-limb" cx="320" cy="245" r="175" fill={'url(#' + ocean + ')'} stroke={'url(#' + horizon + ')'} strokeWidth="2" />

      <g clipPath={'url(#' + silhouette + ')'} visibility={surfaceReady ? 'hidden' : 'visible'}>
        <path fill={'url(#' + land + ')'} stroke="#7ec9e3" strokeOpacity=".38" d="M153 126l29-19 41-7 29 14 32 4 9 16-24 16-9 18-25 6-7 22-17 10-11 23-10-4-5-18-17-9-13-20-20 12 7-22-12-12zM202 221l15 12 8 18 20 7 18-4 13 14-16 12-24-9-15-12-10-21zM235 275l22 1 25 12 27 21-5 22-19 22-10 30-16 21-10-12 5-29-12-19-6-27-13-21zM256 100l14-17 39-5 18 10-3 15-18 13-12 17-20-9zM317 178l20-15 15 4 15-11 1-18 18-10 25 4 14-21 47-11 42 18 10 28 15 22-18 22-19-8-22 9-24-12-13 13 17 15-1 23-16 15-17-7-5 16-15-5-12-14-16 0-12-17-14-16-21-2-8-13-25 1-5-11-17 2zM322 204l23 2 28 15 17 18-13 26-5 22-22 23-13-13-6-32-15-21-10-15zM384 295l8 13-7 26-7-8zM432 307l24-14 21 14 23 2 18 24-10 22-25 8-18-17-31-5-9-16z" />
        <g className="vault-globe-grid">
          <ellipse cx="320" cy="245" rx="122" ry="175" />
          <ellipse cx="320" cy="245" rx="65" ry="175" />
          <path d="M320 70v350M145 245h350M154 196q166 37 332 0M154 294q166-37 332 0M184 139q136 53 272 0M184 351q136-53 272 0" />
        </g>
        <path className="vault-globe-links" d="M152 212Q163 146 198 181Q252 91 321 163Q348 131 355 171Q416 147 430 206Q454 209 449 259Q488 260 471 323M198 181Q173 235 237 281Q259 267 286 355Q321 296 359 227Q389 249 384 337M237 281Q277 177 359 227Q399 189 449 259M321 163Q326 204 359 227M430 206Q478 225 471 323" />
        {networkNodes.map(([x, y], index) => (
          <g className="vault-globe-node" key={x} style={{ '--node': index }}>
            <circle cx={x} cy={y} r="8" />
            <circle cx={x} cy={y} r="2.5" />
          </g>
        ))}
      </g>
      <foreignObject x="143" y="68" width="354" height="354">
        <EarthSphere startedAt={startedAt} still={still} onReady={setSurfaceReady} />
      </foreignObject>
      {surfaceReady && !still && <g className="vault-globe-grid vault-globe-grid--surface" clipPath={'url(#' + silhouette + ')'}>
        <ellipse cx="320" cy="245" rx="124" ry="175" />
        <ellipse cx="320" cy="245" rx="70" ry="175" />
        <path d="M320 70v350M145 245h350M154 196q166 37 332 0M154 294q166-37 332 0M184 139q136 53 272 0M184 351q136-53 272 0" />
      </g>}
      <path className="vault-globe-orbit vault-globe-orbit--front" d="M63 245a257 79 0 0 0 514 0" transform="rotate(-17 320 245)" />
      <circle cx="137" cy="350" r="3" fill="#aeefff" />
      <circle cx="532" cy="191" r="2" fill="#a688d5" />
    </svg>
  </div>;
}

function orbitPoint(angle) {
  const horizontal = Math.cos(angle);
  const depth = -Math.sin(angle);
  return {
    x: 1.34 * horizontal + .12 * depth,
    y: -.25 * horizontal + .56 * depth,
    depth,
  };
}

export function Spacecraft({ origin, arrived, shipRef, flightRef }) {
  const layer = useRef(null);

  useEffect(() => {
    if (arrived) return;
    const craft = shipRef.current;
    const shell = layer.current;
    const planet = flightRef.current?.querySelector('.vault-earth-limb');
    if (!planet) return;
    const duration = Number.parseFloat(origin['--orbit-duration']);
    const started = performance.now();
    let frame;

    function draw(now) {
      const progress = Math.min(1, (now - started) / duration);
      const angle = Math.min(1, Math.max(0, (progress - .20) / .66)) * Math.PI * 2;
      const point = orbitPoint(angle);
      const next = orbitPoint(angle + .02);
      const bounds = planet.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      let x = centerX + point.x * bounds.width / 2;
      let y = centerY + point.y * bounds.height / 2;
      let rotation = Math.atan2(next.x - point.x, point.y - next.y) * 180 / Math.PI;
      let scale = .83 + point.depth * .24;

      if (progress < .20) {
        const enter = progress / .20;
        x = Number.parseFloat(origin['--orbit-x']) * (1 - enter) + x * enter;
        y = Number.parseFloat(origin['--orbit-y']) * (1 - enter) + y * enter;
        scale *= .28 + .72 * enter;
      } else if (progress > .86) {
        const exit = (progress - .86) / .14;
        x += (window.innerWidth / 2 - x) * exit;
        y += (window.innerHeight * .48 - y) * exit;
        rotation *= 1 - exit;
        scale += (1 - scale) * exit;
      }

      shell.dataset.behind = String(point.depth < -.08 && progress <= .86);
      shell.style.setProperty('--limb-x', centerX + 'px');
      shell.style.setProperty('--limb-y', centerY + 'px');
      shell.style.setProperty('--limb-rx', bounds.width / 2 + 'px');
      shell.style.setProperty('--limb-ry', bounds.height / 2 + 'px');
      craft.style.setProperty('--flight-x', x + 'px');
      craft.style.setProperty('--flight-y', y + 'px');
      craft.style.setProperty('--flight-transform', 'rotate(' + rotation + 'deg) scale(' + scale + ')');
      craft.style.setProperty('--flight-opacity', Math.min(1, progress * 16));
      if (progress < 1) frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [arrived, origin, shipRef, flightRef]);

  return <div className="vault-craft-layer" ref={layer} data-arrived={arrived} aria-hidden="true">
    <div className="vault-signal" ref={shipRef} style={origin} data-mode={arrived ? 'landing' : 'flight'}>
      <span className="vault-signal-trail" />
      <span className="vault-signal-core" />
    </div>
  </div>;
}
export default function VaultScene({ startedAt }) {
  const scene = useRef(null);

  useEffect(() => {
    const art = scene.current;
    const surface = art.closest('.vault-entrance');
    const chamber = art.closest('.vault-frame');
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;

    function locateLock() {
      const bounds = chamber.getBoundingClientRect();
      const door = art.getBoundingClientRect();
      const x = (door.left - bounds.left + door.width * .503) / bounds.width;
      const y = (door.top - bounds.top + door.height * .489) / bounds.height;
      chamber.style.setProperty('--vault-lock-x', x * 100 + '%');
      chamber.style.setProperty('--vault-lock-y', y * 100 + '%');
    }

    function track(event) {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { left, top, width, height } = art.getBoundingClientRect();
        art.style.setProperty('--torch-x', (event.clientX - left) / width * 100 + '%');
        art.style.setProperty('--torch-y', (event.clientY - top) / height * 100 + '%');
        art.style.setProperty('--torch-opacity', '1');
      });
    }

    function reset() {
      cancelAnimationFrame(frame);
      art.style.setProperty('--torch-opacity', '0');
    }

    surface.addEventListener('pointermove', track);
    surface.addEventListener('pointerleave', reset);
    locateLock();
    const resize = new ResizeObserver(locateLock);
    resize.observe(chamber);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      surface.removeEventListener('pointermove', track);
      surface.removeEventListener('pointerleave', reset);
    };
  }, []);

  return <div className="vault-scene" aria-hidden="true">
    <div className="vault-art" ref={scene}>
      <img className="vault-chamber" src={vaultImage} alt="" width="576" height="448" fetchPriority="high" />
      <div className="vault-portal">
        <NetworkGlobe startedAt={startedAt} />
      </div>
      <div className="vault-door">
        <img src={vaultImage} alt="" width="576" height="448" />
        <svg className="vault-mechanics" viewBox="0 0 576 448">
          <defs>
            <linearGradient id="vault-plate-metal" x2="0" y2="1">
              <stop stopColor="#759ec1" />
              <stop offset=".26" stopColor="#2a4c77" />
              <stop offset="1" stopColor="#080f25" />
            </linearGradient>
          </defs>
          <circle className="vault-latch-track" cx="290" cy="219" r="173" />
          <g className="vault-outer-rotor">
            {plates.map(index => <g key={index} transform={`rotate(${index * 30} 290 219)`}>
              <path className="vault-plate" d="M253 78Q290 66 327 78l-5 16q-32-10-64 0z" />
              <path className="vault-plate-led" d="M268 79q22-5 44 0" />
              <circle className="vault-rivet" cx="260" cy="84" r="2" />
              <circle className="vault-rivet" cx="320" cy="84" r="2" />
            </g>)}
          </g>
          <g className="vault-inner-rotor">
            <circle className="vault-alignment" cx="290" cy="219" r="106" />
            {bolts.map(index => <g key={index} transform={`rotate(${index * 60} 290 219)`}>
              <path className="vault-inner-tooth" d="M280 117h20l-5 21h-10z" />
            </g>)}
          </g>
          {bolts.map(index => <g key={index} transform={'rotate(' + index * 60 + ' 290 219)'}>
            <path className="vault-bolt" style={{ '--bolt': index }} d="M280 58h20l5 9v13h-30V67z" />
          </g>)}
          <circle className="vault-lock" cx="290" cy="219" r="37" />
          <circle className="vault-lock-pulse" cx="290" cy="219" r="45" />
        </svg>
        <div className="vault-scan" />
      </div>
      <div className="vault-torch"><img src={vaultImage} alt="" width="576" height="448" /></div>
    </div>
  </div>;
}

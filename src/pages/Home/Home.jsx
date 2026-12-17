import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Fingerprint, Newspaper, Radar, RotateCcw, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import VaultScene, { NetworkGlobe, OrbitInterface, Spacecraft } from './VaultScene.jsx';
import { lastRouteTime } from './earthNetwork.js';
import './Home.css';

const sessionKey = 'ccoe-vault-torch-entered';
const torchDuration = 4000;
const college = "MKSSS’s Cummins College of Engineering for Women";
const messages = [
  'Searching for the vault…',
  'Scanning the lock…',
  'Aligning the rings…',
  'Retracting the bolts…',
  'Access granted. Door opening…',
  'Connecting to the global network…',
];
const globeOpensAt = 3450;
const checkpoints = [0, 550, 2650, globeOpensAt, 5500, globeOpensAt + lastRouteTime + 1450];
const unlockSteps = ['Scan', 'Align', 'Release', 'Open', 'Connect'];

const modules = [
  { id: 'events', icon: Radar, title: 'Events', text: 'Meet other curious minds at club sessions and competitions.', to: '/events' },
  { id: 'workshops', icon: Terminal, title: 'Workshops', text: 'Build practical skills alongside other students.' },
  { id: 'practice', icon: Braces, title: 'Hands-on Activities', text: 'Team up for capture-the-flag (CTF) challenges and practice cybersecurity skills in labs.' },
  { id: 'blogs', icon: Newspaper, title: 'Weekly Blogs', text: 'The club publishes a new cybersecurity blog post every Wednesday.' },
];

function NetworkConsole() {
  return <div className="vault-console" aria-hidden="true">
    <NetworkGlobe startedAt={null} still />
    <svg className="vault-console-circuit" viewBox="0 0 440 440">
      <path d="M14 104H76l42 42h32M426 104h-62l-42 42h-32M15 220H115m210 0h100M14 337H82l46-46h21m277 46h-68l-46-46h-21M94 14v55l21 21v12m231-88v55l-21 21v12M146 426v-34l25-25h98l25 25v34" />
      <path d="M17 32V17h42m364 15V17h-42M17 408v15h42m364-15v15h-42" />
      <circle cx="76" cy="104" r="3" /><circle cx="364" cy="104" r="3" />
      <circle cx="82" cy="337" r="3" /><circle cx="358" cy="337" r="3" />
    </svg>
    <svg className="vault-console-shield" viewBox="0 0 144 166">
      <defs>
        <linearGradient id="vault-shield-metal" x2="1" y2="1">
          <stop stopColor="#bcf1ff" /><stop offset=".42" stopColor="#5caade" /><stop offset="1" stopColor="#292666" />
        </linearGradient>
        <linearGradient id="vault-shield-face" x2=".9" y2="1">
          <stop stopColor="#518fcb" /><stop offset=".52" stopColor="#153e72" /><stop offset="1" stopColor="#091e41" />
        </linearGradient>
      </defs>
      <path d="M72 6 133 29v46c0 39-24 66-61 84C35 141 11 114 11 75V29Z" fill="url(#vault-shield-metal)" />
      <path d="m72 14 53 21v40c0 32-20 59-53 75-33-16-53-43-53-75V35Z" fill="url(#vault-shield-face)" stroke="#a6d9fa" strokeWidth="1.5" />
      <path d="M72 15v135c33-16 53-43 53-75V35Z" fill="#72d2ff" opacity=".15" />
      <path d="M62 77V66a10 10 0 0 1 20 0v11M60 77h24a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H60a4 4 0 0 1-4-4V81a4 4 0 0 1 4-4Zm12 11v6" fill="none" stroke="#b4edff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  </div>;
}

function NetworkModules() {
  return <section className="vault-section vault-workspace container" id="vault-modules" aria-labelledby="vault-modules-title">
    <h2 id="vault-modules-title">Club activities</h2>
    <div className="vault-module-grid">
      {modules.map(({ id, icon: Icon, title, text, to }) => (
        <article className="vault-module" data-module={id} key={id}>
          <Icon className="vault-module-icon" size={22} aria-hidden="true" />
          <Icon className="vault-module-insignia" size={120} strokeWidth={.65} aria-hidden="true" />
          <div className="vault-module-copy">
            <h3>{title}</h3>
            <p>{text}</p>
            {to && <Link to={to}>Find events <ArrowUpRight size={16} aria-hidden="true" /></Link>}
          </div>
        </article>
      ))}
    </div>
  </section>;
}

function hasEntered() {
  try {
    return sessionStorage.getItem(sessionKey) === 'yes';
  } catch {
    return false;
  }
}

function shipDestination(event) {
  return {
    '--ship-target-x': event.clientX + 'px',
    '--ship-target-y': event.clientY + 12 + 'px',
  };
}

export default function Home() {
  const [stage, setStage] = useState(() => hasEntered() ? 6 : 0);
  const [orbitOrigin, setOrbitOrigin] = useState(null);
  const networkStartedAt = useRef(null);
  const active = stage > 0 && stage < 6;
  const tracking = stage !== 6 || orbitOrigin !== null;
  const entrance = useRef(null);
  const entryButton = useRef(null);
  const identity = useRef(null);
  const ship = useRef(null);
  const flight = useRef(null);
  const pointer = useRef(null);

  useEffect(() => {
    if (!tracking) return;

    function trackPointer(event) {
      if (event.pointerType === 'touch') return;
      pointer.current = shipDestination(event);
      for (const [property, value] of Object.entries(pointer.current)) {
        ship.current?.style.setProperty(property, value);
      }
    }

    window.addEventListener('pointermove', trackPointer, { passive: true });
    window.addEventListener('pointerdown', trackPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', trackPointer);
      window.removeEventListener('pointerdown', trackPointer);
    };
  }, [tracking]);

  useEffect(() => {
    if (stage !== 0) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const timer = window.setTimeout(() => {
      if (!motion.matches) setStage(1);
    }, torchDuration);
    return () => window.clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (!active) return;
    const timers = checkpoints.map((delay, index) => window.setTimeout(() => {
      if (index === 5) {
        enterNetwork(true);
        return;
      }
      if (index === 3) networkStartedAt.current = performance.now();
      if (index === 4 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const doorway = entrance.current?.querySelector('.vault-portal');
        const portal = doorway?.getBoundingClientRect();
        if (portal && portal.top < window.innerHeight && portal.bottom > 0) {
          const globeWidth = doorway.querySelector('.vault-earth-limb')?.getBoundingClientRect().width;
          const sceneScale = Math.min(Math.min(window.innerWidth * .96, 860) / 640, window.innerHeight * .97 / 500);
          setOrbitOrigin({
            ...pointer.current,
            '--orbit-x': portal.left + portal.width / 2 + 'px',
            '--orbit-y': portal.top + portal.height / 2 + 'px',
            '--orbit-radius-x': portal.width / 2 + 'px',
            '--orbit-radius-y': portal.height / 2 + 'px',
            '--orbit-scale': globeWidth ? globeWidth / (350 * sceneScale) : .5,
            '--orbit-duration': checkpoints[5] - checkpoints[4] + 'ms',
          });
        }
      }
      setStage(index + 1);
    }, delay));
    return () => timers.forEach(window.clearTimeout);
  }, [active]);

  function enterNetwork(fromOrbit = false) {
    try {
      sessionStorage.setItem(sessionKey, 'yes');
    } catch {
      // The current visit can still enter and replay when storage is disabled.
    }
    if (!fromOrbit) setOrbitOrigin(null);
    setStage(6);
    requestAnimationFrame(() => {
      identity.current?.focus({ preventScroll: true });
      identity.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  }

  function start() {
    if (stage !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) enterNetwork();
    else setStage(1);
  }

  function replay(event) {
    if (event.detail > 0) pointer.current = shipDestination(event);
    networkStartedAt.current = null;
    setOrbitOrigin(null);
    setStage(0);
    requestAnimationFrame(() => {
      entrance.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
      entryButton.current?.focus({ preventScroll: true });
    });
  }

  return <main className="page-shell vault-home">
    {stage < 6 && <section className="vault-entrance" ref={entrance} data-stage={stage} data-flying={orbitOrigin !== null}
      style={{ '--torch-duration': torchDuration + 'ms' }} aria-label="The Classified Vault">
      <div className="vault-frame">
        <div className="vault-topline">
          <span>THE CLASSIFIED VAULT</span>
          <span className="vault-online"><i /> SYSTEM ONLINE</span>
        </div>
        <VaultScene startedAt={orbitOrigin ? null : networkStartedAt.current} />
        <div className="vault-searchlight" aria-hidden="true" />
        <div className="vault-entrance-copy">
          <h2>Unlock the<br /><em>Unknown.</em></h2>
          <p className="vault-support">Enter the club’s digital headquarters.</p>
          <div className="vault-actions">
            <button ref={entryButton} className="button button--primary vault-enter" type="button" onClick={start} aria-disabled={active}>
              <Fingerprint size={21} aria-hidden="true" /> {active ? 'Unlocking vault…' : 'Unlock the Vault'} <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button className="vault-quiet" type="button" onClick={() => enterNetwork()}>Skip Intro <ArrowRight size={14} /></button>
          </div>
          <div className="vault-unlock">
            <p className="vault-message" role="status">
              <i /> {stage === 0 ? <><span className="vault-search-status">{messages[0]}</span><span className="vault-idle-status">Vault locked</span></> : messages[stage]}
            </p>
            <ol className="vault-steps" aria-label="Vault unlock steps">
              {unlockSteps.map((label, index) => (
                <li key={label} data-complete={stage > index + 1} aria-current={stage === index + 1 ? 'step' : undefined}>
                  {label}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>}

    {orbitOrigin && <div className="vault-flight" ref={flight} style={orbitOrigin} data-arrived={stage === 6}
      onAnimationEnd={event => {
        if (event.target === event.currentTarget && stage === 6) setOrbitOrigin(null);
      }}>
      <div className="vault-flight-view" aria-hidden="true">
        <NetworkGlobe startedAt={networkStartedAt.current} />
        <OrbitInterface startedAt={networkStartedAt.current} />
      </div>
      {stage === 5 && <button className="button button--secondary vault-flight-skip" type="button" onClick={() => enterNetwork()}>Skip Intro</button>}
    </div>}

    {orbitOrigin && <Spacecraft origin={orbitOrigin} arrived={stage === 6} shipRef={ship} flightRef={flight} />}
    {stage === 6 && <div className="vault-network" data-arriving={orbitOrigin !== null}>
      <section className="vault-identity vault-section container" id="network" ref={identity} tabIndex={-1}>
        <div>
          <p className="vault-label">{college}</p>
          <h1><span>The</span> Cybersecurity <strong>Club</strong></h1>
          <p className="vault-tagline">Explore ethical hacking, work through challenges, and learn with other students.</p>
          <div className="vault-actions">
            <a className="button button--primary" href="#vault-modules">Explore the network <ArrowDown size={16} aria-hidden="true" /></a>
            <button className="vault-quiet" type="button" onClick={replay}><RotateCcw size={15} aria-hidden="true" /> Replay Entrance</button>
          </div>
        </div>
        <NetworkConsole />
      </section>

      <NetworkModules />

      <section className="vault-section vault-gateway container">
        <div><h2>Find your people</h2>
          <p>We’re a student-run club turning classroom concepts into practice. We share what we learn, build safer digital habits, and make room for beginners to experiment.</p></div>
        <div className="vault-actions">
          <Button to="/about">About the club <ArrowUpRight size={17} aria-hidden="true" /></Button>
        </div>
      </section>
    </div>}
  </main>;
}

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Mail, MapPin, Users,
  Send, ChevronDown, ArrowRight, Copy, Check, TerminalSquare, X, ChevronLeft, ChevronRight,
} from 'lucide-react';
import './ContactPage.css';

/* Brand icons (newer lucide-react versions removed them) drawn as small inline SVGs */
const sv = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true };
const Linkedin = (p) => (<svg {...sv} {...p}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>);
const Instagram = (p) => (<svg {...sv} {...p}><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.9 3.93 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" /></svg>);

const WhatsApp = (p) => (<svg {...sv} {...p}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>);

/* ---------- Editable content ---------- */
const EMAIL = 'cybersecclub@cumminscollege.in';
const LINKS = {
  whatsapp: 'https://chat.whatsapp.com/BK5jWyiqFWJ3WpkMbWyiRh',
  instagram: 'https://www.instagram.com/cybersecurityclub_ccew/',
  linkedin: 'https://www.linkedin.com/company/the-cybersecurityclub-ccoew/',
};

const CONTACT_INFO = [
  { id: 'email', label: 'Email us', value: EMAIL, href: `mailto:${EMAIL}`, hint: 'We reply as soon as we can', Icon: Mail, copy: true },
  { id: 'location', label: 'Visit the club', value: 'CCOEW Campus, Pune, Maharashtra', href: 'https://maps.google.com/?q=CCOEW+Pune', hint: 'Open to all CCOEW students', Icon: MapPin },
];
const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: LINKS.linkedin, Icon: Linkedin },
  { id: 'instagram', label: 'Instagram', href: LINKS.instagram, Icon: Instagram },
  { id: 'whatsapp', label: 'WhatsApp', href: LINKS.whatsapp, Icon: WhatsApp },
];
const COMMUNITY = [
  { id: 'whatsapp', title: 'WhatsApp', text: 'Event updates and announcements, first.', cta: 'Join the WhatsApp group', href: LINKS.whatsapp, Icon: WhatsApp, perks: ['Event updates and announcements first', 'Quick answers from other members', 'Study and CTF tips shared daily'] },
  { id: 'instagram', title: 'Instagram', text: 'Photos, reels, and behind the scenes.', cta: 'Follow on Instagram', href: LINKS.instagram, Icon: Instagram, perks: ['Event photos and reels', 'Behind the scenes of the club', 'Polls and quick announcements'] },
  { id: 'linkedin', title: 'LinkedIn', text: 'Club news, wins, and opportunities.', cta: 'Follow on LinkedIn', href: LINKS.linkedin, Icon: Linkedin, perks: ['Club news and achievements', 'Network with other students', 'Spot career opportunities'] },
];
const SUBJECTS = ['General question', 'Join the club', 'Event or workshop', 'Collaboration', 'Report a security issue', 'Feedback'];
const FAQS = [
  { q: 'Who can join the Cybersecurity Club?', a: 'Any CCOEW student can join, from any year and branch. No prior security experience is needed. We run beginner tracks alongside advanced CTF teams.' },
  { q: 'How do I register for an event or workshop?', a: 'Watch the Events page for the registration button on each event, or message us here and we will add you to the list.' },
  { q: 'Can my company or club collaborate with you?', a: 'Yes. Choose "Collaboration" in the form and tell us what you have in mind.' },
  { q: 'I found a vulnerability on the club website. What should I do?', a: 'Choose "Report a security issue" in the form and describe what you found. Please do not share it publicly until we have fixed it.' },
];
const TICKER = ['ETHICAL HACKING', 'CTF CHALLENGES', 'WORKSHOPS', 'WEEKLY BLOGS', 'OPEN TO BEGINNERS', 'STUDENT-RUN'];
const TERM = ['> opening_secure_channel...', '> encrypting_message: OK', '> recipient: CCOEW_CyberClub', '> status: READY'];
const SEND_STEPS = ['Encrypt', 'Route', 'Verify', 'Transmit', 'Deliver'];

/* ---------- Validation ---------- */
const MESSAGE_MAX = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.';
  if (!v.subject) e.subject = 'Choose what your message is about.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters so we can help you.';
  if (v.message.length > MESSAGE_MAX) e.message = `Keep your message under ${MESSAGE_MAX} characters.`;
  return e;
}

/* ---------- Small interaction helpers ---------- */
// Fades/slides a block in when it scrolls into view
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-in={on} className={`ct-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

// Card with cursor spotlight + subtle 3D tilt (the CSS lives in .ct-card)
function Card({ as: Tag = 'div', className = '', tilt = true, children, ...rest }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = e.currentTarget.style;
    s.setProperty('--px', `${x * 100}%`); s.setProperty('--py', `${y * 100}%`);
    if (tilt) { s.setProperty('--rx', `${(0.5 - y) * 5}deg`); s.setProperty('--ry', `${(x - 0.5) * 7}deg`); }
  };
  const leave = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  return <Tag className={`ct-card ${className}`} onMouseMove={move} onMouseLeave={leave} {...rest}>{children}</Tag>;
}

function Terminal() {
  const [n, setN] = useState(0);
  const total = TERM.join('').length;
  useEffect(() => {
    const t = setTimeout(() => setN(n >= total ? 0 : n + 1), n >= total ? 3500 : n === 0 ? 500 : 40);
    return () => clearTimeout(t);
  }, [n, total]);
  let left = n;
  return (
    <div className="ct-mono space-y-1 text-sm text-[#8aa4c2]" aria-hidden="true">
      {TERM.map((l, i) => { const s = l.slice(0, Math.max(0, left)); left -= l.length; return <p key={l} className={i === 3 ? 'text-[#e6f6ff]' : ''}>{s || '\u00a0'}</p>; })}
      <span className="ct-cursor" />
    </div>
  );
}

/* ---------- Sections ---------- */
function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-24 pb-14 sm:px-6 lg:pt-28">
      <div className="ct-mono mb-10 flex justify-between text-[11px] tracking-widest text-[#8aa4c2]">
        <span className="flex items-center gap-2"><i className="ct-dot" /> SYSTEM ONLINE</span>
        <span>CONTACT CHANNEL // OPEN</span>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="ct-mono mb-5 text-sm tracking-[0.3em] text-[#22d3ee]">[ GET IN TOUCH ]</p>
          <h1 className="ct-display text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">
            <Scramble text="Contact" /><br /><Scramble text="Us." className="ct-gradient" />
          </h1>
          <p className="mt-6 max-w-lg text-lg text-[#8aa4c2]">
            Questions about joining, events, or working with the club? Send a message and a member will get back to you.
          </p>
          <a href="#ct-form" className="ct-btn mt-8">Send a message <ArrowRight className="ct-arrow h-4 w-4" /></a>
        </div>

        <div className="relative mx-auto grid h-[320px] w-full max-w-md place-items-center overflow-hidden sm:overflow-visible">
          <span className="ct-ring r3 h-[300px] w-[300px]" /><span className="ct-ring h-[240px] w-[240px]" /><span className="ct-ring r2 h-[190px] w-[190px]" />
          <Card tilt className="relative z-10 w-[88%] p-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5d73]" /><span className="h-3 w-3 rounded-full bg-[#ffc857]" /><span className="h-3 w-3 rounded-full bg-[#34f5b0]" />
              <span className="ct-mono ml-auto text-[10px] tracking-widest text-[#22d3ee]">SECURE</span>
            </div>
            <Terminal />
          </Card>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="ct-marquee my-6" aria-hidden="true">
      <div>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => <span key={`${k}-${i}`} className="ct-mono px-8 py-3 text-xs tracking-[0.3em] text-[#22d3ee]/80">{t} <span className="ml-8 text-[#a78bfa]">//</span></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Form() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '', website: '' }); // website = honeypot
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [step, setStep] = useState(0);
  const [ref, setRef] = useState('');

  const set = (name, value) => { setValues((v) => ({ ...v, [name]: value })); if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined })); };
  const onChange = (e) => set(e.target.name, e.target.value);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (values.website) return; // bots fill the hidden field
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending'); setStep(0);
    try {
      // TODO (backend phase): replace the fake progress below with
      // const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ name: values.name, email: values.email, subject: values.subject, message: values.message }) });
      // if (!res.ok) throw new Error('Request failed');
      for (let i = 1; i <= SEND_STEPS.length; i++) { await new Promise((r) => setTimeout(r, 450)); setStep(i); }
      setRef(`CC-${Math.random().toString(16).slice(2, 8).toUpperCase()}`);
      setStatus('success');
      setValues({ name: '', email: '', subject: '', message: '', website: '' });
    } catch { setStatus('error'); }
  };

  const field = (name) => ({ id: `ct-${name}`, name, value: values[name], onChange, className: 'ct-input', 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `ct-${name}-err` : undefined });
  const err = (name) => errors[name] && <p id={`ct-${name}-err`} className="mt-1.5 text-sm text-[#ff5d73]" role="alert">{errors[name]}</p>;

  if (status === 'success') {
    return (
      <Card tilt={false} className="flex min-h-[460px] flex-1 flex-col items-center justify-center gap-4 p-8 text-center" role="status">
        <svg className="ct-ok-ring h-20 w-20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="#34f5b0" strokeWidth="2" opacity=".6" />
          <path className="ct-check" d="M19 33l9 9 17-19" stroke="#34f5b0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="ct-mono text-xs tracking-[0.3em] text-[#34f5b0]">TRANSMISSION COMPLETE</p>
        <h2 className="ct-display text-2xl">Message sent</h2>
        <p className="max-w-sm text-[#8aa4c2]">Thanks for reaching out. A club member will reply to your email as soon as possible.</p>
        <p className="ct-mono text-xs text-[#8aa4c2]">REF // {ref}</p>
        <button type="button" onClick={() => setStatus('idle')} className="ct-btn mt-2">Send another message</button>
      </Card>
    );
  }

  return (
<<<<<<< Updated upstream:src/pages/Contact/ContactPage.jsx
    <Card as="form" tilt={false} id="ct-form" onSubmit={onSubmit} noValidate className="flex-1 p-6 sm:p-8">
=======
    <Card as="form" tilt={false} id="ct-form" onSubmit={onSubmit} noValidate className="min-w-0 flex-1 p-4 sm:p-8">
>>>>>>> Stashed changes:src/pages/Contact/Contact.jsx
      <h2 className="ct-display mb-1 text-2xl">Send a message</h2>
      <p className="mb-6 text-sm text-[#8aa4c2]">All fields are required.</p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-name" className="mb-1.5 block text-sm text-[#8aa4c2]">Full name</label>
          <input type="text" autoComplete="name" placeholder="Your name" {...field('name')} />{err('name')}
        </div>
        <div>
          <label htmlFor="ct-email" className="mb-1.5 block text-sm text-[#8aa4c2]">Email address</label>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...field('email')} />{err('email')}
        </div>
      </div>

      <div className="mt-5">
        <p id="ct-subject-label" className="mb-2 text-sm text-[#8aa4c2]">What is this about?</p>
        <div role="radiogroup" aria-labelledby="ct-subject-label" className="flex flex-wrap gap-2">
          {SUBJECTS.map((s) => (
            <button key={s} type="button" role="radio" aria-checked={values.subject === s} className="ct-chip" onClick={() => set('subject', s)}>{s}</button>
          ))}
        </div>
        {err('subject')}
      </div>

      <div className="mt-5">
        <label htmlFor="ct-message" className="mb-1.5 block text-sm text-[#8aa4c2]">Message</label>
        <textarea rows={6} placeholder="How can we help?" {...field('message')} />
        <div className="mt-1.5 flex justify-between text-sm">
          <span>{errors.message && <span id="ct-message-err" className="text-[#ff5d73]" role="alert">{errors.message}</span>}</span>
          <span className={`ct-mono text-xs ${values.message.length > MESSAGE_MAX ? 'text-[#ff5d73]' : 'text-[#5b7596]'}`}>{values.message.length}/{MESSAGE_MAX}</span>
        </div>
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="ct-website">Leave this field empty</label>
        <input id="ct-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      {status === 'error' && <p className="mt-4 rounded-lg border border-[#ff5d73]/50 bg-[#ff5d73]/10 p-3 text-sm text-[#ff5d73]" role="alert">Your message was not sent. Check your connection and try again.</p>}

      {status === 'sending' && (
        <div className="mt-5" role="status" aria-live="polite">
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">{SEND_STEPS.map((s, i) => <div key={s} className="min-w-0"><div className="ct-step" data-done={step > i}><i /></div><p className={`ct-mono mt-1 truncate text-[9px] sm:text-[10px] ${step > i ? 'text-[#22d3ee]' : 'text-[#5b7596]'}`}>{s}</p></div>)}</div>
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className="ct-btn mt-6 w-full sm:w-auto">
        {status === 'sending' ? 'Transmitting...' : <>Send message <Send className="ct-arrow h-4 w-4" /></>}
      </button>
    </Card>
  );
}

function Info() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };
  return (
    <aside className="flex min-w-0 flex-col gap-4">
      {CONTACT_INFO.map(({ id, label, value, href, hint, Icon, copy }, i) => (
        <Reveal key={id} delay={i * 90} className="flex flex-1 flex-col">
          <Card className="flex flex-1 items-center gap-4 p-5">
            <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex min-w-0 flex-1 items-center gap-4">
              <span className="ct-icon h-11 w-11"><Icon className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block text-sm text-[#8aa4c2]">{label}</span>
                <span className="block break-words font-semibold">{value}</span>
                <span className="mt-1 block text-xs text-[#5b7596]">{hint}</span>
              </span>
            </a>
            {copy && (
              <button type="button" onClick={copyEmail} className="ct-copy ct-mono flex items-center gap-1 self-start" aria-label="Copy email address">
                {copied ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
              </button>
            )}
          </Card>
        </Reveal>
      ))}
      <Reveal delay={CONTACT_INFO.length * 90} className="flex flex-1 flex-col">
        <Card tilt={false} className="flex flex-1 flex-col justify-center p-5">
          <h3 className="ct-display mb-4 text-sm">Follow the club</h3>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map(({ id, label, href, Icon }) => (
              <a key={id} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="ct-social !h-14 !w-14"><Icon className="h-6 w-6" /></a>
            ))}
          </div>
        </Card>
      </Reveal>
    </aside>
  );
}


/* ---------- Particle network: neon dots drift, link up, chase your cursor, and burst when you click ---------- */
function ParticleField() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = { x: -999, y: -999 };
    let W = 0, H = 0, raf = 0, ps = [];
    const make = (x, y, burst) => ({ x, y, v: Math.random() < 0.3, vx: (Math.random() - 0.5) * (burst ? 6 : 0.5), vy: (Math.random() - 0.5) * (burst ? 6 : 0.5), life: burst ? 60 : Infinity });
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      ps = ps.filter((p) => p.life !== Infinity).concat(Array.from({ length: Math.round(Math.min(36, (W * H) / 45000)) }, () => make(Math.random() * W, Math.random() * H)));
    };
    const frame = () => {
      ctx.clearRect(0, 0, W, H);
      ps = ps.filter((p) => p.life > 0);
      for (const p of ps) {
        const dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
        if (d < 170 && p.life === Infinity) { p.vx += dx * 0.00004 * (170 - d); p.vy += dy * 0.00004 * (170 - d); } // gentle pull towards the cursor
        p.vx *= p.life === Infinity ? 0.99 : 0.95; p.vy *= p.life === Infinity ? 0.99 : 0.95;
        p.x += p.vx; p.y += p.vy;
        if (p.life === Infinity) { if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0; } else p.life--;
        const a = p.life === Infinity ? 0.55 : p.life / 60;
        ctx.fillStyle = p.v ? `rgba(196,181,253,${a})` : `rgba(165,243,252,${a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.life === Infinity ? 1.6 : 2.2, 0, 7); ctx.fill();
        if (d < 170) { ctx.strokeStyle = p.v ? `rgba(168,85,247,${(1 - d / 170) * 0.6})` : `rgba(34,211,238,${(1 - d / 170) * 0.6})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(m.x, m.y); ctx.stroke(); }
      }
      for (let i = 0; i < ps.length; i++) for (let k = i + 1; k < ps.length; k++) {
        const d = Math.hypot(ps[i].x - ps[k].x, ps[i].y - ps[k].y);
        if (d < 110) { ctx.strokeStyle = `rgba(34,211,238,${(1 - d / 110) * 0.2})`; ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[k].x, ps[k].y); ctx.stroke(); }
      }
      raf = requestAnimationFrame(frame);
    };
    const move = (e) => { m.x = e.clientX; m.y = e.clientY; };
    const down = (e) => { for (let i = 0; i < 10; i++) ps.push(make(e.clientX, e.clientY, true)); };
    resize(); if (!still) frame();
    window.addEventListener('resize', resize); window.addEventListener('pointermove', move); window.addEventListener('pointerdown', down);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />;
}

/* ---------- Decrypt-style text: letters scramble then lock in (on load and on hover) ---------- */
const GLYPHS = '!<>-_/[]{}=+*^?#01';
function Scramble({ text, className = '' }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const run = () => {
    cancelAnimationFrame(raf.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setOut(text);
    let f = 0;
    const step = () => {
      f++;
      setOut(text.split('').map((c, i) => (c === ' ' || f > i * 3 + 8 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''));
      if (f < text.length * 3 + 10) raf.current = requestAnimationFrame(step);
    };
    step();
  };
  useEffect(() => { run(); return () => cancelAnimationFrame(raf.current); }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span className={`inline-block ${className}`} onMouseEnter={run} aria-label={text}><span aria-hidden="true">{out}</span></span>;
}

/* ---------- Mini hacker terminal: type "help" ---------- */
const COMMANDS = {
  help: () => ['Available commands:', '  email       show the club email', '  whatsapp    WhatsApp community link', '  instagram   Instagram page', '  linkedin    LinkedIn page', '  location    where to find the club', '  join        how to join the club', '  socials     all social links', '  clear       clear the screen'],
  email: () => [EMAIL],
  whatsapp: () => [LINKS.whatsapp],
  instagram: () => [LINKS.instagram],
  linkedin: () => [LINKS.linkedin],
  location: () => [CONTACT_INFO[1].value],
  join: () => ['1. Join the WhatsApp group: ' + LINKS.whatsapp, '2. Follow us on Instagram: ' + LINKS.instagram, '3. Follow us on LinkedIn: ' + LINKS.linkedin, '4. Come to the next workshop. Beginners welcome.'],
  socials: () => SOCIAL_LINKS.map((s) => `${s.label.padEnd(10)} ${s.href}`),
  sudo: () => ['Nice try. Permission denied.'],
};

function CyberTerminal() {
  const [lines, setLines] = useState(['> CCOEW CYBER TERMINAL v1.0', '> connection established... OK', 'Type "help" to see commands.', '']);
  const [input, setInput] = useState('');
  const box = useRef(null), field = useRef(null);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [lines]);
  const run = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase().split(' ')[0]; setInput('');
    if (!cmd) return;
    if (cmd === 'clear') return setLines([]);
    const out = COMMANDS[cmd] ? COMMANDS[cmd]() : [`command not found: ${cmd}. Type "help".`];
    setLines((l) => [...l, `visitor@ccoew:~$ ${cmd}`, ...out]);
  };
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Reveal>
        <div className="mb-4 flex items-center gap-3"><TerminalSquare className="h-6 w-6 text-[#22d3ee]" /><h2 className="ct-display text-2xl">Cyber terminal</h2></div>
        <Card tilt={false} className="p-0" onClick={() => field.current?.focus()}>
          <div ref={box} className="ct-mono h-[22rem] overflow-y-auto p-4 text-sm sm:p-6 sm:text-base leading-relaxed text-[#8aa4c2] sm:h-[32rem]" role="log" aria-live="polite">
            {lines.map((l, i) => <p key={i} className={`whitespace-pre-wrap break-all ${l.startsWith('visitor@') ? 'text-[#22d3ee]' : ''}`}>{l}</p>)}
          </div>
          <form onSubmit={run} className="ct-mono flex items-center gap-2 border-t border-[#22d3ee]/20 px-4 py-3 text-sm sm:px-6 sm:py-4 sm:text-base">
            <label htmlFor="ct-cmd" className="text-[#22d3ee]">visitor@ccoew:~$</label>
            <input id="ct-cmd" ref={field} value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" spellCheck="false" placeholder="type a command" className="min-w-0 flex-1 bg-transparent text-[#e6f6ff] placeholder-[#5b7596] outline-none" />
          </form>
        </Card>
      </Reveal>
    </section>
  );
}

/* ---------- Join the community: rotating 3D carousel + pop-up ---------- */
function JoinModal({ item, onClose }) {
  const box = useRef(null);
  useEffect(() => {
    const prev = document.activeElement, root = box.current;
    root.querySelector('button, a').focus();
    document.body.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') { // keep keyboard focus inside the pop-up
        const f = root.querySelectorAll('button, a'), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = ''; prev?.focus?.(); };
  }, [onClose]);
  const { Icon } = item;
  return createPortal(
    <div className="ct-page ct-modal-bg !min-h-0" onClick={onClose}>
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby="ct-modal-title" className="ct-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Close" className="ct-copy absolute right-4 top-4 !p-2"><X className="h-4 w-4" /></button>
        <span className="ct-icon mx-auto h-16 w-16"><Icon className="h-8 w-8" /></span>
        <p className="ct-mono mt-5 text-center text-xs tracking-[0.3em] text-[#22d3ee]">[ JOIN THE COMMUNITY ]</p>
        <h3 id="ct-modal-title" className="ct-display mt-2 text-center text-2xl">{item.title}</h3>
        <p className="mt-3 text-center text-[#8aa4c2]">{item.text}</p>
        <ul className="mt-5 space-y-2">
          {item.perks.map((p, i) => <li key={p} className="ct-rise flex items-center gap-3 text-sm" style={{ animationDelay: `${150 + i * 120}ms` }}><Check className="h-4 w-4 shrink-0 text-[#34f5b0]" />{p}</li>)}
        </ul>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="ct-btn">{item.cta} <ArrowRight className="ct-arrow h-4 w-4" /></a>
          <button type="button" onClick={onClose} className="ct-copy !px-5 !py-3 !text-sm">Maybe later</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

const RADIUS = 230; // how far the cards sit from the ring's centre
const SPEED = 16; // degrees per second: one full turn takes about 22 seconds

function Community() {
  const n = COMMUNITY.length, step = 360 / n;
  const ring = useRef(null);
  const ang = useRef(0), target = useRef(null), drag = useRef(null), moved = useRef(false);
  const [active, setActive] = useState(0); // card currently at the front
  const [open, setOpen] = useState(null);
  const openRef = useRef(null);
  openRef.current = open;

  useEffect(() => { // one animation loop turns the ring non-stop around its centre
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = performance.now(), shown = 0;
    const frame = (now) => {
      const dt = Math.min(now - last, 50) / 1000; last = now;
      if (target.current !== null) { // glide to a chosen card (arrows, dots, clicking a card)
        ang.current += (target.current - ang.current) * 0.12;
        if (Math.abs(target.current - ang.current) < 0.1) { ang.current = target.current; target.current = null; }
      } else if (openRef.current === null && !still && !drag.current) ang.current += SPEED * dt;
      ring.current.style.transform = `translateZ(-${RADIUS}px) rotateY(${-ang.current}deg)`;
      const front = ((Math.round(ang.current / step) % n) + n) % n;
      if (front !== shown) { shown = front; setActive(front); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [n, step]);

  const turnTo = (i) => { let d = (i * step - ang.current) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; target.current = ang.current + d; };
  const turnBy = (k) => { target.current = (Math.round((target.current ?? ang.current) / step) + k) * step; };
  const onKey = (e) => { if (e.key === 'ArrowRight') turnBy(1); if (e.key === 'ArrowLeft') turnBy(-1); };
  const onCard = (i) => { if (moved.current) { moved.current = false; return; } turnTo(i); setOpen(i); }; // click: bring the card to the front, stop the ring, open the pop-up

  return (
    <section className="mx-auto max-w-6xl overflow-x-clip px-4 py-12 sm:px-6">
      <Reveal className="mb-2 flex items-center justify-center gap-3">
        <Users className="h-6 w-6 text-[#22d3ee]" />
        <h2 className="ct-display text-2xl">Join the community</h2>
      </Reveal>
      <p className="mb-2 text-center text-[#8aa4c2]">The ring keeps spinning. Click any card to stop it and join, or drag to spin it yourself.</p>

      <div className="ct-stage" tabIndex={0} aria-label="Community platforms carousel. Use the left and right arrow keys to rotate."
           onMouseLeave={() => { drag.current = null; }} onKeyDown={onKey}
           onPointerDown={(e) => { drag.current = { x: e.clientX, a: ang.current }; moved.current = false; target.current = null; }}
           onPointerMove={(e) => { if (!drag.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 6) moved.current = true; ang.current = drag.current.a - dx * 0.4; }}
           onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
        <div ref={ring} className="ct-carousel">
          {COMMUNITY.map((c, i) => (
            <button key={c.id} type="button" className="ct-orbit-card" data-front={i === active}
                    style={{ transform: `rotateY(${i * step}deg) translateZ(${RADIUS}px)` }}
                    aria-label={`Open ${c.title} details`}
                    onClick={() => onCard(i)}>
              <span className="ct-icon h-16 w-16"><c.Icon className="h-8 w-8" /></span>
              <span className="ct-display mt-5 block text-lg">{c.title}</span>
              <span className="mt-2 block text-sm text-[#8aa4c2]">{c.text}</span>
              <span className="ct-mono mt-auto block text-xs tracking-widest text-[#22d3ee]">TAP TO JOIN</span>
            </button>
          ))}
        </div>
        <div className="ct-floor" aria-hidden="true" />
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button type="button" onClick={() => turnBy(-1)} aria-label="Previous platform" className="ct-social"><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex gap-2">
          {COMMUNITY.map((c, i) => <button key={c.id} type="button" aria-label={`Show ${c.title}`} onClick={() => turnTo(i)} className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-[#22d3ee] shadow-[0_0_10px_#22d3ee]' : 'w-2 bg-[#22d3ee]/30 hover:bg-[#22d3ee]/60'}`} />)}
        </div>
        <button type="button" onClick={() => turnBy(1)} aria-label="Next platform" className="ct-social"><ChevronRight className="h-5 w-5" /></button>
      </div>

      {open !== null && <JoinModal item={COMMUNITY[open]} onClose={() => setOpen(null)} />}
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
      <Reveal><h2 className="ct-display mb-6 text-center text-2xl">Common questions</h2></Reveal>
      <div className="flex flex-col gap-3">
        {FAQS.map(({ q, a }, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={q} delay={i * 80}>
              <Card tilt={false} className="ct-faq-item" data-open={isOpen}>
                <button type="button" className="ct-faq-btn flex w-full items-center justify-between gap-4 p-5 text-left" aria-expanded={isOpen} aria-controls={`ct-faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="font-semibold">{q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[#22d3ee] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div id={`ct-faq-${i}`} className="ct-faq-panel" data-open={isOpen}><div><p className="px-5 pb-5 text-[#8aa4c2]">{a}</p></div></div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
// Navbar and Footer come from the template teammate; wrap this page with their layout when merging.
export default function ContactPage() {
  const page = useRef(null);
  const onMove = (e) => {
    const r = page.current.getBoundingClientRect();
    page.current.style.setProperty('--ct-mx', `${e.clientX - r.left}px`);
    page.current.style.setProperty('--ct-my', `${e.clientY - r.top}px`);
  };
  return (
    <main ref={page} onMouseMove={onMove} className="ct-page">
      <div className="ct-bg" aria-hidden="true">
        <pre className="ct-code left-[4%] top-[30%] hidden md:block">{'const state = {\n  channel: 0x2a,\n  active: true\n};'}</pre>
        <pre className="ct-code right-[3%] top-[55%] hidden md:block" style={{ animationDelay: '-5s' }}>{'function ready(node) {\n  return node.active;\n}'}</pre>
        <pre className="ct-code left-[8%] top-[78%] hidden md:block" style={{ animationDelay: '-9s' }}>{'01001 10110\n10 01 00 11 01'}</pre>
      </div>
      <ParticleField />
      <Hero />
      <Marquee />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 pb-6 sm:px-6 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Reveal className="flex min-w-0 flex-col"><Form /></Reveal>
        <Info />
      </section>
      <Community />
      <CyberTerminal />
      <FAQ />
    </main>
  );
}
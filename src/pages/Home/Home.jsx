import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Newspaper, Radar, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import CscMark from '../../components/common/CscLogo.jsx';
import './Home.css';

const college = "MKSSS’s Cummins College of Engineering for Women";

const modules = [
  { id: 'events', icon: Radar, title: 'Events', text: 'Meet other curious minds at club sessions and competitions.', to: '/events' },
  { id: 'workshops', icon: Terminal, title: 'Workshops', text: 'Build practical skills alongside other students.' },
  { id: 'practice', icon: Braces, title: 'Hands-on Activities', text: 'Team up for capture-the-flag (CTF) challenges and practice cybersecurity skills in labs.' },
  { id: 'blogs', icon: Newspaper, title: 'Weekly Blogs', text: 'The club publishes a new cybersecurity blog post every Wednesday.' },
];

function ClubModules() {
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

export default function Home() {
  return <main className="page-shell vault-home">
    <div className="vault-network">
      <section className="vault-identity vault-section container" id="network">
        <div className="hero-copy">
          <p className="vault-label hero-reveal" style={{ '--d': '.05s' }}>{college}</p>
          <h1 className="hero-reveal" style={{ '--d': '.15s' }}><span>The</span> Cybersecurity <strong>Club</strong></h1>
          <p className="vault-tagline hero-reveal" style={{ '--d': '.28s' }}>Explore ethical hacking, work through challenges, and learn with other students.</p>
          <div className="vault-actions hero-reveal" style={{ '--d': '.4s' }}>
            <a className="button button--primary" href="#vault-modules">Explore the club <ArrowDown size={16} aria-hidden="true" /></a>
            <Link className="vault-quiet" to="/team">Meet the team <ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
        </div>

        {/* The intro loader flies the logo into this exact spot ([data-hero-logo]). */}
        <div className="hero-logo">
          <CscMark data-hero-logo />
        </div>
      </section>

      <ClubModules />

      <section className="vault-section vault-gateway container">
        <div><h2>Find your people</h2>
          <p>We’re a student-run club turning classroom concepts into practice. We share what we learn, build safer digital habits, and make room for beginners to experiment.</p></div>
        <div className="vault-actions">
          <Button to="/about">About the club <ArrowUpRight size={17} aria-hidden="true" /></Button>
        </div>
      </section>
    </div>
  </main>;
}
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Crosshair,
  Fingerprint,
  LockKeyhole,
  MapPin,
  Radar,
  ScanLine,
  Target,
  Terminal,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageWrapper from '../../components/layout/PageWrapper.jsx';
import Button from '../../components/common/Button.jsx';
import DiagonalImageStack from './components/DiagonalImageStack.jsx';
import { EVENTS, NEXT_EVENT } from './data/eventData.js';
import './Events.css';

const statusConfig = {
  upcoming: { label: 'Upcoming', Icon: Clock, className: 'event-status--upcoming' },
  'in-progress': { label: 'Ongoing', Icon: Activity, className: 'event-status--in-progress' },
  done: { label: 'Past', Icon: CheckCircle2, className: 'event-status--done' },
};

const eventFilters = [
  { id: 'all', label: 'All ops' },
  { id: 'in-progress', label: 'Ongoing' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'done', label: 'Past' },
];

const eventGroups = [
  { id: 'in-progress', title: 'Ongoing Events', empty: 'No ongoing events right now.' },
  { id: 'upcoming', title: 'Upcoming Events', empty: 'No upcoming events right now.' },
  { id: 'done', title: 'Past Events', empty: 'No past events yet.' },
];

const briefItems = [
  {
    icon: Crosshair,
    title: 'Mission-built scenarios',
    text: 'Every operation is scoped like a real engagement — objectives, rules of engagement, live targets and a post-op debrief.',
  },
  {
    icon: Terminal,
    title: 'Live lab infrastructure',
    text: 'Isolated ranges, preloaded toolkits and cloud-hosted targets so nobody burns a session on setup.',
  },
  {
    icon: Fingerprint,
    title: 'Forensics & intel',
    text: 'Blue-team weekends cover memory dumps, disk imaging, log correlation and open-source intelligence trails.',
  },
  {
    icon: LockKeyhole,
    title: 'Crypto & web exploitation',
    text: 'From broken ciphers to broken auth flows — challenges that escalate in difficulty week over week.',
  },
];

const ticker = [
  'RECON',
  'FORENSICS',
  'CRYPTOGRAPHY',
  'WEB EXPLOITATION',
  'OSINT',
  'MALWARE ANALYSIS',
  'PRIVILEGE ESCALATION',
  'INCIDENT RESPONSE',
];

const terminalLines = [
  { tone: 'cmd', prompt: '$', text: 'ops --list --all --clearance=lvl2' },
  { tone: 'ok', prompt: '>', text: 'tunnel established · range 10.13.37.0/24 online' },
  { tone: 'info', prompt: '>', text: '3 operations indexed · 1 upcoming · 2 completed' },
  { tone: 'warn', prompt: '>', text: 'next up: SOS — a murder mystery challenge' },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Events() {
  const [filter, setFilter] = useState('all');
  const visibleGroups =
    filter === 'all' ? eventGroups : eventGroups.filter((group) => group.id === filter);

  return (
       <PageWrapper className="events-page">
      <section className="events-hero container">
        <motion.div
          className="events-hero__copy"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.span className="eyebrow" variants={fadeUp}>
            <span className="status-dot" />
            EVENTS / OPERATIONS BOARD
          </motion.span>

          <motion.h1 variants={fadeUp}>
            
            <span className="gradient-text">EVENTS</span>
          </motion.h1>

          <motion.p variants={fadeUp}>
            A live feed of everything the club runs — CTFs, workshops, bootcamps and
            after-hours labs. Each briefing below is a chance to break something on
            purpose, then learn to defend it for real.
          </motion.p>

          <motion.div className="hero-actions" variants={fadeUp}>
            <Button href="#event-timeline">
              View timeline <ScanLine size={17} />
            </Button>
          </motion.div>

          <motion.aside className="next-event" variants={fadeUp} id="next-event">
            <span className="next-event__flag">
              <Radar size={13} /> Next event · primary target
            </span>
            <h2>{NEXT_EVENT.title}</h2>
            <div className="next-event__meta">
              <span>
                <CalendarDays size={14} />
                {NEXT_EVENT.date || 'Date to be announced'}
              </span>
              {NEXT_EVENT.location && (
                <span>
                  <MapPin size={14} />
                  {NEXT_EVENT.location}
                </span>
              )}
            </div>
            <Link className="next-event__cta" to="/contact">
              Lock in your slot <ArrowUpRight size={15} />
            </Link>
            <span className="next-event__sheen" aria-hidden="true" />
          </motion.aside>
        </motion.div>

        <DiagonalImageStack />
      </section>

      <div className="ops-ticker" aria-hidden="true">
        <div className="ops-ticker__track">
          {[...ticker, ...ticker].map((word, index) => (
            <span key={`${word}-${index}`}>
              <Zap size={12} />
              {word}
            </span>
          ))}
        </div>
      </div>

      <section className="section container event-list" id="event-timeline">
        <div className="ops-terminal ops-terminal--log">
          <div className="ops-terminal__bar">
            <span />
            <span />
            <span />
            <em>root@cybersec:~/operations</em>
          </div>
          {terminalLines.map((line, index) => (
            <p
              className={`ops-terminal__line ops-terminal__line--${line.tone}`}
              key={line.text}
              style={{ animationDelay: `${0.2 + index * 0.22}s` }}
            >
              <span className="ops-terminal__prompt">{line.prompt}</span>
              {line.text}
            </p>
          ))}
        </div>

        <div className="event-list__header">
          <div>
            <span className="eyebrow">EVENTS / TIMELINE</span>
            <h2 className="event-list__title">
              Operations <span className="gradient-text">log</span>
            </h2>
          </div>
          <span className="event-sample-note">
            <Target size={13} /> {EVENTS.length} events listed
          </span>
        </div>

        <div className="event-filters" role="group" aria-label="Filter operations by status">
          {eventFilters.map(({ id, label }) => {
            const count =
              id === 'all' ? EVENTS.length : EVENTS.filter((event) => event.status === id).length;
            return (
              <button
                key={id}
                type="button"
                className={`event-filter${filter === id ? ' is-active' : ''}`}
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
              >
                {label}
                <span className="event-filter__count">
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {visibleGroups.map((group) => {
          const groupEvents = EVENTS.filter((event) => event.status === group.id);
          return (
            <div className="event-group" key={group.id}>
              <h3 className="event-group__title">{group.title}</h3>
              {groupEvents.length === 0 ? (
                <p className="event-group__empty">{group.empty}</p>
              ) : (
                <div className="event-cards">
                  {groupEvents.map((event, index) => {
                    const status = statusConfig[event.status] || statusConfig.upcoming;
                    const StatusIcon = status.Icon;
                    return (
                      <motion.article
                        className={`glass-card event-card event-card--${event.status}`}
                        key={event.id}
                        initial={{ opacity: 0, y: 34 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.55, delay: index * 0.09, ease: 'easeOut' }}
                        whileHover={{ y: -8 }}
                      >
                        <div className="event-card__media">
                          <img src={event.image} alt={event.title} loading="lazy" />
                          <span className={`event-status ${status.className}`}>
                            <StatusIcon size={13} />
                            {status.label}
                          </span>
                          <span className="event-card__scan" aria-hidden="true" />
                        </div>
                        <div className="event-card__body">
                          <span className="event-card__type">{event.type}</span>
                          {event.date && (
                            <div className="event-date">
                              <CalendarDays size={16} />
                              <span>{event.date}</span>
                            </div>
                          )}
                          <h3>{event.title}</h3>
                          <p>{event.details}</p>
                          <div className="event-card__bottom">
                            <span>
                              {event.location && (
                                <>
                                  <MapPin size={14} />
                                  {event.location}
                                </>
                              )}
                            </span>
                            <Link to="/contact" aria-label={`More about ${event.title}`}>
                              <ArrowUpRight size={17} />
                            </Link>
                          </div>

                          {event.status !== 'done' &&
                            (event.registerUrl ? (
                            <a
                              className="event-card__register"
                              href={event.registerUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Register <ArrowUpRight size={15} />
                            </a>
                          ) : (
                            <button
                              type="button"
                              className="event-card__register"
                              disabled
                              title="Registration link coming soon"
                            >
                              Register <ArrowUpRight size={15} />
                            </button>
                            ))}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section className="section container ops-intro">
        <div className="ops-intro__head">
          <span className="eyebrow">
            <Radar size={13} /> Mission brief
          </span>
          <h2>
            Every event is a <span className="gradient-text">controlled breach</span> — and a
            lesson in defence.
          </h2>
          <p>
            The club runs on a simple rhythm: pick a target, build a range, drop the
            same scenario to every team, then tear the solutions apart together. No
            slide-only sessions, no gatekeeping — just objectives, tooling and a timer.
          </p>
        </div>

        <div className="ops-intro__grid">
          {briefItems.map(({ icon: Icon, title, text }, index) => (
            <motion.article
              className="glass-card ops-brief"
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
            >
              <span className="ops-brief__icon">
                <Icon size={22} />
              </span>
              <span className="card-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="ops-brief__line" aria-hidden="true" />
            </motion.article>
          ))}
        </div>

      </section>
    </PageWrapper>
  );
}
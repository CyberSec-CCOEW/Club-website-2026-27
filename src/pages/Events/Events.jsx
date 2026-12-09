import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageScaffold from '../PageScaffold.jsx';
import './Events.css';
const items = [{
  icon: 'terminal',
  title: 'Event category placeholder',
  text: 'Add category details here.'
}, {
  icon: 'cpu',
  title: 'Event category placeholder',
  text: 'Add category details here.'
}, {
  icon: 'fingerprint',
  title: 'Event category placeholder',
  text: 'Add category details here.'
}];
const sampleEvents = [{
  date: 'DATE',
  type: 'CATEGORY',
  title: 'Event title placeholder',
  description: 'Add a short event description here.',
  location: 'Location placeholder'
}, {
  date: 'DATE',
  type: 'CATEGORY',
  title: 'Event title placeholder',
  description: 'Add a short event description here.',
  location: 'Location placeholder'
}, {
  date: 'DATE',
  type: 'CATEGORY',
  title: 'Event title placeholder',
  description: 'Add a short event description here.',
  location: 'Location placeholder'
}];
export default function Events() {
  return <PageScaffold className="events-page" eyebrow="EVENTS / HERO" title={<>Page heading<br /><span className="gradient-text">placeholder.</span></>} description="Add a short introduction here." heroAction={{
    to: '/contact',
    label: 'Action placeholder'
  }} sectionEyebrow="SECTION LABEL" sectionTitle="Section heading placeholder" sectionDescription="Add a short section introduction here." items={items}><section className="section container event-list"><div className="event-list__header"><span className="eyebrow">EVENTS / PLACEHOLDERS</span><span className="event-sample-note">Add event details here</span></div><div className="event-cards">{sampleEvents.map((event, index) => <article className="glass-card event-card" key={index}><div className="event-date"><CalendarDays size={17} /><span>{event.date}</span></div><span className="eyebrow">{event.type}</span><h3>{event.title}</h3><p>{event.description}</p><div className="event-card__bottom"><span><MapPin size={14} />{event.location}</span><Link to="/contact" aria-label="Event action placeholder"><ArrowUpRight size={17} /></Link></div></article>)}</div></section></PageScaffold>;
}

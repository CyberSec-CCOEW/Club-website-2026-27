import { Linkedin, Mail } from 'lucide-react';
import PageScaffold from '../PageScaffold.jsx';
import './Team.css';
const items = [{
  icon: 'users',
  title: 'Group title placeholder',
  text: 'Add group details here.'
}, {
  icon: 'shield',
  title: 'Group title placeholder',
  text: 'Add group details here.'
}, {
  icon: 'terminal',
  title: 'Group title placeholder',
  text: 'Add group details here.'
}, {
  icon: 'cpu',
  title: 'Group title placeholder',
  text: 'Add group details here.'
}];
const sampleMembers = [{
  initials: '--',
  name: 'Name placeholder',
  role: 'Role placeholder',
  domain: 'Domain placeholder'
}, {
  initials: '--',
  name: 'Name placeholder',
  role: 'Role placeholder',
  domain: 'Domain placeholder'
}, {
  initials: '--',
  name: 'Name placeholder',
  role: 'Role placeholder',
  domain: 'Domain placeholder'
}, {
  initials: '--',
  name: 'Name placeholder',
  role: 'Role placeholder',
  domain: 'Domain placeholder'
}];
export default function Team() {
  return <PageScaffold className="team-page" eyebrow="TEAM / HERO" title={<>Page heading<br /><span className="gradient-text">placeholder.</span></>} description="Add a short introduction here." heroAction={{
    to: '/contact',
    label: 'Action placeholder'
  }} sectionEyebrow="SECTION LABEL" sectionTitle="Section heading placeholder" sectionDescription="Add a short section introduction here." items={items}><section className="section container team-list"><div className="team-list__header"><span className="eyebrow">PROFILE PLACEHOLDERS</span><span className="team-sample-note">Add profile details here</span></div><div className="team-grid">{sampleMembers.map((member, index) => <article className="glass-card member-card" key={index}><div className="avatar-placeholder">{member.initials}</div><span className="eyebrow">{member.role}</span><h3>{member.name}</h3><p>{member.domain}</p><div className="team-social"><a href="#contact" aria-label="Email link placeholder"><Mail size={17} /></a><a href="#profile" aria-label="Profile link placeholder"><Linkedin size={17} /></a></div></article>)}</div></section></PageScaffold>;
}

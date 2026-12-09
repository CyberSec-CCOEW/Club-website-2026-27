import { ArrowUpRight, Braces, CalendarDays, Cpu, Fingerprint, LockKeyhole, Radio, ShieldCheck, Terminal, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import Button from '../components/common/Button.jsx';
const icons = {
  shield: ShieldCheck,
  users: Users,
  calendar: CalendarDays,
  code: Braces,
  lock: LockKeyhole,
  radio: Radio,
  cpu: Cpu,
  terminal: Terminal,
  fingerprint: Fingerprint
};
export function PageHero({
  eyebrow,
  title,
  description,
  action
}) {
  return <section className="page-hero container"><div><span className="eyebrow"><span className="status-dot" />{eyebrow}</span><h1>{title}</h1><p>{description}</p>{action && <Button to={action.to}>{action.label}<ArrowUpRight size={17} /></Button>}</div><div className="hero-orbit" aria-hidden="true"><div className="orbit orbit--one" /><div className="orbit orbit--two" /><div className="orbit-core"><ShieldCheck size={42} /></div><span className="orbit-label">SYSTEM / ONLINE</span></div></section>;
}
export function InfoGrid({
  title,
  description,
  items,
  eyebrow = 'THE FRAMEWORK'
}) {
  return <section className="section container"><SectionTitle eyebrow={eyebrow} title={title} description={description} /><div className="card-grid">{items.map((item, index) => {
        const Icon = icons[item.icon] || ShieldCheck;
        return <motion.article className="glass-card" key={item.title} initial={{
          opacity: 0,
          y: 12
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.06
        }}><span className="card-icon"><Icon size={21} /></span><span className="card-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p>{item.href && <a className="text-link" href={item.href} target="_blank" rel="noreferrer">Open resource <ArrowUpRight size={15} /></a>}</motion.article>;
      })}</div></section>;
}
export default function PageScaffold({
  className,
  eyebrow,
  title,
  description,
  heroAction,
  sectionTitle,
  sectionDescription,
  sectionEyebrow,
  items,
  children
}) {
  return <PageWrapper className={className}><PageHero eyebrow={eyebrow} title={title} description={description} action={heroAction} />{children}<InfoGrid eyebrow={sectionEyebrow} title={sectionTitle} description={sectionDescription} items={items} /></PageWrapper>;
}

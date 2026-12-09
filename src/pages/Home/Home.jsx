import { ArrowDownRight, ArrowUpRight, CalendarDays, Crosshair, ShieldCheck, Signal, Terminal } from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper.jsx';
import Button from '../../components/common/Button.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import './Home.css';
const domains = [{
  icon: Crosshair,
  title: 'Domain title placeholder',
  text: 'Add a short description here.'
}, {
  icon: ShieldCheck,
  title: 'Domain title placeholder',
  text: 'Add a short description here.'
}, {
  icon: Terminal,
  title: 'Domain title placeholder',
  text: 'Add a short description here.'
}];
const placeholders = [{
  title: 'Title placeholder',
  text: 'Add content here.'
}, {
  title: 'Title placeholder',
  text: 'Add content here.'
}, {
  title: 'Title placeholder',
  text: 'Add content here.'
}];
export default function Home() {
  return <PageWrapper className="home-page"><section className="home-hero container"><div className="home-copy"><span className="eyebrow"><span className="status-dot" />HOME / HERO</span><h1>Hero heading<br /><span className="gradient-text">placeholder text.</span></h1><p>Add a short introduction here.</p><div className="hero-actions"><Button to="/about">Primary action <ArrowUpRight size={17} /></Button><Button to="/learn" variant="secondary">Secondary action <ArrowDownRight size={17} /></Button></div><div className="terminal-line"><span className="terminal-prompt">$</span> placeholder <span className="cursor">_</span></div></div><div className="home-visual"><div className="visual-ring visual-ring--outer" /><div className="visual-ring visual-ring--inner" /><div className="visual-core"><ShieldCheck size={64} /><span>VISUAL PLACEHOLDER</span></div><span className="visual-tag visual-tag--top"><Signal size={14} /> STATUS PLACEHOLDER</span><span className="visual-tag visual-tag--bottom">00 : 0000 : ---</span></div></section><section className="stats-strip container">{[1, 2, 3, 4].map(item => <div key={item}><strong>--</strong><span>Statistic placeholder</span></div>)}</section><section className="section container"><SectionTitle eyebrow="SECTION LABEL" title="Section heading placeholder" description="Add a short section introduction here." /><div className="card-grid">{domains.map(({
          icon: Icon,
          title,
          text
        }, i) => <article className="glass-card domain-card" key={i}><span className="card-icon"><Icon /></span><span className="card-index">0{i + 1}</span><h3>{title}</h3><p>{text}</p><Button to="/learn" variant="text">Text action <ArrowUpRight size={15} /></Button></article>)}</div></section><section className="section container"><SectionTitle eyebrow="UPCOMING / PLACEHOLDER" title="Section heading placeholder" description="Add event details here." /><div className="home-placeholder-grid">{placeholders.map((item, index) => <article className="glass-card home-placeholder-card" key={index}><span className="card-icon"><CalendarDays /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section><section className="section container"><SectionTitle eyebrow="HIGHLIGHTS / PLACEHOLDER" title="Section heading placeholder" description="Add highlight details here." /><div className="home-placeholder-grid">{placeholders.map((item, index) => <article className="glass-card home-placeholder-card" key={index}><span className="card-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section><section className="home-cta container"><span className="eyebrow">SECTION LABEL</span><h2>Section heading<br /><span className="gradient-text">placeholder.</span></h2><Button to="/events">Action placeholder <ArrowUpRight size={16} /></Button></section></PageWrapper>;
}

import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import PageWrapper from '../../components/layout/PageWrapper.jsx';
import SectionTitle from '../../components/common/SectionTitle.jsx';
import Button from '../../components/common/Button.jsx';
import './Contact.css';
export default function Contact() {
  const [sent, setSent] = useState(false);
  return <PageWrapper className="contact-page"><section className="page-hero container"><div><span className="eyebrow"><span className="status-dot" />CONTACT / HERO</span><h1>Page heading<br /><span className="gradient-text">placeholder.</span></h1><p>Add a short introduction here.</p></div><div className="contact-aside glass-card"><span className="card-icon"><Mail /></span><h3>Contact details placeholder</h3><p>Add contact information here.</p><a href="#contact" className="text-link">Contact link placeholder <Send size={14} /></a></div></section><section className="section container contact-layout"><div><SectionTitle eyebrow="SECTION LABEL" title="Section heading placeholder" description="Add a short section introduction here." /><div className="contact-detail"><MapPin /><div><strong>Location placeholder</strong><span>Add location details here.</span></div></div></div><form className="contact-form glass-card" onSubmit={e => {
        e.preventDefault();
        setSent(true);
      }}><label>Name placeholder<input required name="name" placeholder="Enter name" /></label><label>Email placeholder<input required name="email" type="email" placeholder="Enter email" /></label><label>Message placeholder<textarea required name="message" rows="5" placeholder="Enter message" /></label><Button type="submit">{sent ? 'Form submitted' : 'Submit placeholder'} <Send size={15} /></Button>{sent && <p className="form-note" role="status">Frontend confirmation placeholder.</p>}</form></section></PageWrapper>;
}

import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const EMAIL = 'cybersecclub@cumminscollege.in';

const NAV_LINKS = [
  ['Home', '/'],
  ['About', '/about'],
  ['Events', '/events'],
  ['Learn', '/learn'],
  ['Team', '/team'],
  ['Contact', '/contact'],
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/the-cybersecurityclub-ccoew/', Icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/cybersecurityclub_ccew/', Icon: Instagram },
  { label: 'WhatsApp', href: 'https://chat.whatsapp.com/BK5jWyiqFWJ3WpkMbWyiRh', Icon: MessageCircle },
];

const scrollToTop = () => window.scrollTo(0, 0);

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" className="brand" onClick={scrollToTop}>
            <span className="brand__mark"><Shield size={20} /></span>
            <span>CCOEW<span className="brand__sub">CYBERSECURITY CLUB</span></span>
          </Link>
          <p>A student-run cybersecurity club with workshops and CTF challenges, open to beginners.</p>
          <ul className="footer-socials">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer-column" aria-label="Footer">
          <h2 className="footer-title">Navigate</h2>
          <ul className="footer-nav">
            {NAV_LINKS.map(([label, to]) => (
              <li key={to}>
                <Link to={to} onClick={scrollToTop}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <h2 className="footer-title">Contact</h2>
          <ul className="footer-contact">
            <li>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={16} />
                <span>{EMAIL}</span>
              </a>
            </li>
            <li>
              <a href="https://maps.google.com/?q=CCOEW+Pune" target="_blank" rel="noopener noreferrer">
                <MapPin size={16} />
                <span>CCOEW Campus, Pune, Maharashtra</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} CCOEW Cybersecurity Club</span>
      </div>
    </footer>
  );
}

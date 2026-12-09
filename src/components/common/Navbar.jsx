import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, Shield, X } from 'lucide-react';
const links = [['Home', '/'], ['About', '/about'], ['Events', '/events'], ['Learn', '/learn'], ['Team', '/team'], ['Contact', '/contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="navbar container" aria-label="Main navigation"><NavLink to="/" className="brand" onClick={() => setOpen(false)}><span className="brand__mark"><Shield size={20} /></span><span>CCOEW<span className="brand__sub">CYBERSECURITY CLUB</span></span></NavLink><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><div className={`nav-links ${open ? 'nav-links--open' : ''}`}>{links.map(([label, to]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({
          isActive
        }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}>{label}</NavLink>)}</div></nav></header>;
}

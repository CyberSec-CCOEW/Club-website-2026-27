import { Navigate, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';
import About from '../pages/About/About.jsx';
import Events from '../pages/Events/Events.jsx';
import Learn from '../pages/Learn/Learn.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import Team from '../pages/Team/Team.jsx';
export default function AppRoutes() {
  return <Routes><Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/events" element={<Events />} /><Route path="/learn/*" element={<Learn />} /><Route path="/contact" element={<Contact />} /><Route path="/team" element={<Team />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>;
}

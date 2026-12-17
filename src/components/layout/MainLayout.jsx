import Navbar from '../common/Navbar.jsx';
import Footer from '../common/Footer.jsx';
import GridBackground from '../effects/GridBackground.jsx';
import ParticleBackground from '../effects/ParticleBackground.jsx';
import WebsiteLoader from '../common/WebsiteLoader.jsx';
export default function MainLayout({
  children
}) {
  return <><GridBackground /><ParticleBackground /><Navbar />{children}<Footer /><WebsiteLoader /></>;
}

import PageScaffold from '../PageScaffold.jsx';
import './About.css';
const items = [{
  icon: 'shield',
  title: 'Objective placeholder',
  text: 'Add objective details here.'
}, {
  icon: 'users',
  title: 'Objective placeholder',
  text: 'Add objective details here.'
}, {
  icon: 'lock',
  title: 'Objective placeholder',
  text: 'Add objective details here.'
}, {
  icon: 'radio',
  title: 'Objective placeholder',
  text: 'Add objective details here.'
}];
export default function About() {
  return <PageScaffold className="about-page" eyebrow="ABOUT / HERO" title={<>Page heading<br /><span className="gradient-text">placeholder.</span></>} description="Add a short introduction here." heroAction={{
    to: '/team',
    label: 'Action placeholder'
  }} sectionEyebrow="SECTION LABEL" sectionTitle="Section heading placeholder" sectionDescription="Add a short section introduction here." items={items}><section className="about-quote container"><span className="eyebrow">CONTENT LABEL</span><p>Content placeholder.</p><span className="quote-mark">SUPPORTING LABEL</span></section></PageScaffold>;
}

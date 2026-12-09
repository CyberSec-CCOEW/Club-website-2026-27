import PageScaffold from '../PageScaffold.jsx';
import './Learn.css';
const items = [{
  icon: 'terminal',
  title: 'Resource title placeholder',
  text: 'Add resource details here.'
}, {
  icon: 'code',
  title: 'Resource title placeholder',
  text: 'Add resource details here.'
}, {
  icon: 'lock',
  title: 'Resource title placeholder',
  text: 'Add resource details here.'
}, {
  icon: 'shield',
  title: 'Resource title placeholder',
  text: 'Add resource details here.'
}, {
  icon: 'fingerprint',
  title: 'Resource title placeholder',
  text: 'Add resource details here.'
}, {
  icon: 'radio',
  title: 'Resource title placeholder',
  text: 'Add resource details here.'
}];
export default function Learn() {
  return <PageScaffold className="learn-page" eyebrow="LEARN / HERO" title={<>Page heading<br /><span className="gradient-text">placeholder.</span></>} description="Add a short introduction here." heroAction={{
    to: '/events',
    label: 'Action placeholder'
  }} sectionEyebrow="SECTION LABEL" sectionTitle="Section heading placeholder" sectionDescription="Add a short section introduction here." items={items} />;
}

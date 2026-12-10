import { useCallback, useLayoutEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PageWrapper from '../../components/layout/PageWrapper.jsx';
import LetterPortalHero from './components/LetterPortalHero.jsx';
import TeamCarousel from './components/TeamCarousel.jsx';
import TeamDetailView from './components/TeamDetailView.jsx';
import './Team.css';

export default function Team() {
  // Explicit view states: 'landing' (hero + carousel) | 'carousel' (direct carousel) | 'detail'
  const [viewState, setViewState] = useState('landing');
  const [carouselStep, setCarouselStep] = useState(0);
  const [selectedMember, setSelectedMember] = useState(null);

  const handleSelectMember = useCallback((member) => {
    setSelectedMember(member);
    setViewState('detail');
  }, []);

  const handleBackToCarousel = useCallback(() => {
    setSelectedMember(null);
    setViewState('carousel');
  }, []);

  useLayoutEffect(() => {
    if (viewState === 'detail' || viewState === 'carousel') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [viewState, selectedMember]);

  return (
    <PageWrapper className="team-page">
      <AnimatePresence mode="wait">
        {viewState === 'detail' && selectedMember ? (
          <TeamDetailView
            key={`detail-${selectedMember.id}`}
            member={selectedMember}
            onBack={handleBackToCarousel}
          />
        ) : viewState === 'carousel' ? (
          <motion.div
            key="team-carousel-direct"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <TeamCarousel
              standalone
              step={carouselStep}
              onStepChange={setCarouselStep}
              onSelectMember={handleSelectMember}
            />
          </motion.div>
        ) : (
          <motion.div
            key="team-landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LetterPortalHero />
            <TeamCarousel
              step={carouselStep}
              onStepChange={setCarouselStep}
              onSelectMember={handleSelectMember}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}

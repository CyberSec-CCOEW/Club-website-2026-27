import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import HoloAbilityCard from './HoloAbilityCard.jsx';
import BiometricPortrait from './BiometricPortrait.jsx';
import OperativeCard from './OperativeCard.jsx';
import './TeamDetailView.css';

export default function TeamDetailView({ member, onBack }) {
  const hasOperatives = Array.isArray(member.operatives) && member.operatives.length > 0;

  return (
    <motion.section
      className="team-detail container"
      aria-label={`${member.department} Team Profile`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="team-detail__topbar">
        <button type="button" className="team-detail__back-btn" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back to All Teams</span>
        </button>

        <motion.div
          className="team-detail__access-badge"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          <ShieldCheck size={14} />
          <span>ACCESS GRANTED</span>
        </motion.div>
      </div>

      <header className="team-detail__header">
        <span className="eyebrow">
          <span className="status-dot" />
          PERSONNEL DATABASE
        </span>
        <h2 className="team-detail__title">{member.department}</h2>
      </header>

      <div className="team-detail__lead-grid">
        <div className="team-detail__ability-col">
          <HoloAbilityCard member={member} />
        </div>
        <div className="team-detail__portrait-col">
          <BiometricPortrait member={member} />
        </div>
      </div>

      {hasOperatives && (
        <div className="team-detail__operatives">
          <header className="team-detail__operatives-header">
            <span className="team-detail__kicker">[ ACTIVE PERSONNEL ]</span>
            <h3 className="team-detail__operatives-title">MEET THE OPERATIVES</h3>
          </header>

          <div className="team-detail__operatives-grid">
            {member.operatives.map((operative, idx) => (
              <OperativeCard
                key={operative.id}
                operative={operative}
                floatDelay={`${idx * 0.35}s`}
              />
            ))}
          </div>
        </div>
      )}
    </motion.section>
  );
}

import { useCallback, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Sparkles } from 'lucide-react';
import './HoloAbilityCard.css';

export default function HoloAbilityCard({ member }) {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion) return;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      const rotateY = (nx - 0.5) * 12;
      const rotateX = (0.5 - ny) * 10;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
        el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
        el.style.setProperty('--holo-opacity', '1');
      });
    },
    [prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
    el.style.setProperty('--holo-opacity', '0');
  }, []);

  return (
    <div className="ability-card-float">
      <div
        ref={cardRef}
        className={`ability-card ability-card--${member.accent}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="ability-card__foil" aria-hidden="true" />
        <div className="ability-card__glare" aria-hidden="true" />
        <div className="ability-card__edge-glow" aria-hidden="true" />

        <div className="ability-card__inner">
          <header className="ability-card__header">
            <span className="ability-card__id">{member.personnelId}</span>
            <span className="ability-card__dept">{member.department}</span>
          </header>

          <div className="ability-card__identity">
            <h2 className="ability-card__name">{member.name}</h2>
            <p className="ability-card__designation">{member.designation}</p>
          </div>

          <div className="ability-card__ability-box">
            <div className="ability-card__ability-label">
              <Sparkles size={13} />
              <span>SPECIAL ABILITY</span>
            </div>
            <h3 className="ability-card__ability-name">{member.ability.name}</h3>
            <p className="ability-card__ability-desc">{member.ability.description}</p>
          </div>

          <div className="ability-card__stats" aria-label="Department skill attributes">
            {member.stats.map((stat, idx) => (
              <div className="ability-stat" key={stat.label}>
                <div className="ability-stat__row">
                  <span className="ability-stat__label">{stat.label}</span>
                  <span className="ability-stat__val">{stat.value}</span>
                </div>
                <div className="ability-stat__track">
                  <motion.div
                    className="ability-stat__fill"
                    initial={prefersReducedMotion ? { width: `${stat.value}%` } : { width: '0%' }}
                    animate={{ width: `${stat.value}%` }}
                    transition={{
                      duration: 0.75,
                      delay: 0.15 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="ability-card__bio">{member.bio}</p>

          {(member.socials?.github || member.socials?.linkedin) && (
            <footer className="ability-card__socials">
              {member.socials.github && (
                <a
                  href={member.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="ability-social-link"
                  aria-label={`${member.designation} GitHub`}
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
              )}
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="ability-social-link"
                  aria-label={`${member.designation} LinkedIn`}
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              )}
            </footer>
          )}
        </div>
      </div>
    </div>
  );
}

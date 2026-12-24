import React from 'react';
import { COACHES_DATA } from './clubMedia';

const CoachesSection = () => {
  return (
    <section id="coaches" className="kfc-section">
      <div className="kfc-container">
        <div className="kfc-section-header kfc-section-header--center">
          <span className="kfc-eyebrow">Elite Coaches</span>
          <h2 className="kfc-title">
            TRAIN WITH <span className="kfc-title__accent">PROVEN MENTORS</span>
          </h2>
          <p className="kfc-subtitle">
            Certified strength specialists, physique architects, and conditioning
            coaches dedicated to guiding every rep and every milestone.
          </p>
        </div>

        <div className="kfc-coaches-grid">
          {COACHES_DATA.map((coach) => (
            <article key={coach.id} className="kfc-coach-card">
              <div className="kfc-coach-card__media">
                <span className="kfc-coach-card__exp">{coach.experience}</span>
                <img
                  src={coach.image}
                  alt={`${coach.name} - ${coach.role}`}
                  className="kfc-coach-card__img"
                  loading="lazy"
                />
              </div>

              <div className="kfc-coach-card__body">
                <span className="kfc-coach-card__role">{coach.role}</span>
                <h3 className="kfc-coach-card__name">{coach.name}</h3>
                <p className="kfc-coach-card__bio">{coach.bio}</p>
                <div className="kfc-coach-card__tags">
                  {coach.specialties.map((spec) => (
                    <span key={spec} className="kfc-pill">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;

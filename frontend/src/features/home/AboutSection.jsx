import React from 'react';
import { Dumbbell, Flame, ShieldCheck, Users } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../../utils/constants';
import { CLUB_IMAGES } from './clubMedia';

const HIGHLIGHT_ICONS = [Dumbbell, Flame, ShieldCheck, Users];

const AboutSection = () => {
  return (
    <section id="about" className="kfc-section kfc-section--charcoal">
      <div className="kfc-container">
        <div className="kfc-about__grid">
          <div className="kfc-about__visual">
            <div className="kfc-about__frame">
              <img
                src={CLUB_IMAGES.aboutClub}
                alt="KESARI FITNESS CLUB strength and cable-training floor with black and orange interior"
                className="kfc-about__img"
                loading="lazy"
              />
              <div className="kfc-about__badge">
                <strong>FIT FOR LIFE</strong>
                <span>Strength &bull; Discipline &bull; Transformation</span>
              </div>
            </div>
          </div>

          <div>
            <div className="kfc-section-header" style={{ marginBottom: '1.5rem' }}>
              <span className="kfc-eyebrow">About Us</span>
              <h2 className="kfc-title">
                BUILT FOR THOSE WHO <span className="kfc-title__accent">REFUSE AVERAGE</span>
              </h2>
            </div>

            <p className="kfc-about__copy">
              <strong>KESARI FITNESS CLUB</strong> is more than a gym—it is a
              high-performance sanctuary designed for real physical transformation.
              Combining championship-grade training zones with precision coaching
              and luxury architectural ambiance, we empower every member to push
              past limits and stay fit for life.
            </p>

            <div className="kfc-highlights-grid">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const IconComponent = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <article key={item.title} className="kfc-highlight-card">
                    <IconComponent size={22} className="kfc-highlight-card__icon" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

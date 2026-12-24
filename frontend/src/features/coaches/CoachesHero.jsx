import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Button from '../../components/common/Button';
import { BRAND } from '../../utils/constants';
import { CLUB_IMAGES } from '../home/clubMedia';

const COACHES_STATS = [
  { value: '15+', label: 'Certified Elite Coaches' },
  { value: '11+ Yrs', label: 'Head Coach Experience' },
  { value: '1-on-1', label: 'Biomechanics & Form' },
  { value: '100%', label: 'Personalized Programming' },
];

const CoachesHero = ({ onJoinClick }) => {
  const navigate = useNavigate();

  return (
    <section id="coaches-hero" className="kfc-hero">
      <div className="kfc-hero__media kfc-hero__media--coaches" aria-hidden="true">
        <img
          src={CLUB_IMAGES.coachesHero}
          alt="KESARI FITNESS CLUB coaching roster and strength athletes"
          className="kfc-hero__img kfc-hero__img--coaches"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="kfc-hero__overlay kfc-hero__overlay--coaches" />
        <div className="kfc-hero__glow" />
      </div>

      <div className="kfc-container kfc-hero__content kfc-fade-up">
        <div className="kfc-hero__main">
          <div className="kfc-hero__tag">
            <span className="kfc-hero__tag-dot" />
            {BRAND.name} &bull; COACHING ROSTER
          </div>

          <h1 className="kfc-hero__headline">
            MEET OUR
            <span>ELITE COACHES.</span>
          </h1>

          <p className="kfc-hero__supporting">
            Strength. Transformation. Precision Guidance.
          </p>
          <p className="kfc-hero__lead">
            Train directly with nationally accredited strength specialists,
            transformation strategists, and athletic conditioning mentors.
          </p>

          <div className="kfc-hero__cta-group">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onJoinClick('Quarterly')}
            >
              Book Trial Session <ArrowUpRight size={18} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/membership')}
            >
              Explore Membership <ChevronRight size={18} />
            </Button>
          </div>
        </div>

        <div className="kfc-hero__stats" aria-label="Coaching Highlights">
          {COACHES_STATS.map((stat) => (
            <div key={stat.label} className="kfc-stat-item">
              <div className="kfc-stat-item__value">{stat.value}</div>
              <div className="kfc-stat-item__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoachesHero;

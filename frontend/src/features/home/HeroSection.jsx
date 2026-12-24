import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Button from '../../components/common/Button';
import { BRAND, HERO_STATS } from '../../utils/constants';
import { CLUB_IMAGES } from './clubMedia';

const HeroSection = ({ onJoinClick }) => {
  const navigate = useNavigate();

  return (
    <section id="home" className="kfc-hero kfc-hero--home">
      <div className="kfc-hero__media" aria-hidden="true">
        <img
          src={CLUB_IMAGES.heroBg}
          alt="KESARI FITNESS CLUB luxury training floor with black and orange interior and athletes training"
          className="kfc-hero__img kfc-hero__img--home"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="kfc-hero__overlay kfc-hero__overlay--home" />
        <div className="kfc-hero__glow" />
      </div>

      <div className="kfc-container kfc-hero__content kfc-fade-up">
        <div className="kfc-hero__main">
          <div className="kfc-hero__tag">
            <span className="kfc-hero__tag-dot" />
            {BRAND.name} &bull; {BRAND.tagline}
          </div>

          <h1 className="kfc-hero__headline">
            TRAIN HARD.
            <span>STAY STRONG.</span>
          </h1>

          <p className="kfc-hero__supporting">{BRAND.heroSubheadline}</p>
          <p className="kfc-hero__lead">
            Step into an arena built for uncompromising strength, disciplined
            coaching, and measurable transformation. Engineered with pro-grade iron,
            atmospheric lighting, and elite personal trainers.
          </p>

          <div className="kfc-hero__cta-group">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onJoinClick()}
            >
              Join Now <ArrowUpRight size={18} />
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

        <div className="kfc-hero__stats" aria-label="Club Highlights">
          {HERO_STATS.map((stat) => (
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

export default HeroSection;

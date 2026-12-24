import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Button from '../../components/common/Button';
import { BRAND } from '../../utils/constants';
import { CLUB_IMAGES } from '../home/clubMedia';

const TRAINING_STATS = [
  { value: '6+', label: 'Training Disciplines' },
  { value: '45–60', label: 'Min Coached Sessions' },
  { value: '1-on-1', label: 'Personal Coaching' },
  { value: 'Mon–Sun', label: 'Structured & Open Floor' },
];

const TrainingHero = ({ onJoinClick }) => {
  const navigate = useNavigate();

  return (
    <section id="training-hero" className="kfc-hero">
      <div className="kfc-hero__media kfc-hero__media--training" aria-hidden="true">
        <img
          src={CLUB_IMAGES.trainingHero}
          alt="KESARI FITNESS CLUB coaches and athletes inside the gym"
          className="kfc-hero__img kfc-hero__img--training"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="kfc-hero__overlay kfc-hero__overlay--training" />
        <div className="kfc-hero__glow" />
      </div>

      <div className="kfc-container kfc-hero__content kfc-fade-up">
        <div className="kfc-hero__main">
          <div className="kfc-hero__tag">
            <span className="kfc-hero__tag-dot" />
            {BRAND.name} &bull; TRAINING PROGRAMS
          </div>

          <h1 className="kfc-hero__headline">
            ENGINEERED FOR
            <span>PEAK POWER.</span>
          </h1>

          <p className="kfc-hero__supporting">
            Strength. Conditioning. Precision Coaching.
          </p>
          <p className="kfc-hero__lead">
            Structured strength cycles, high-output athletic conditioning, and
            1-on-1 personal training built for measurable physical transformation.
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
              onClick={() => navigate('/coaches')}
            >
              Meet Coaches <ChevronRight size={18} />
            </Button>
          </div>
        </div>

        <div className="kfc-hero__stats" aria-label="Training Highlights">
          {TRAINING_STATS.map((stat) => (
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

export default TrainingHero;

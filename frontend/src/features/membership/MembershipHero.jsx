import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Button from '../../components/common/Button';
import { BRAND } from '../../utils/constants';
import { scrollToSection } from '../../utils/helpers';
import { CLUB_IMAGES } from '../home/clubMedia';

const MEMBERSHIP_STATS = [
  { value: '3 Tiers', label: 'Monthly • Quarterly • Yearly' },
  { value: 'Save 32%', label: 'Annual Plan Advantage' },
  { value: '2,400+', label: 'Active Club Members' },
  { value: 'Zero', label: 'Long-Term Lock-In' },
];

const MembershipHero = ({ onJoinClick }) => {
  return (
    <section id="membership-hero" className="kfc-hero">
      <div className="kfc-hero__media" aria-hidden="true">
        <img
          src={CLUB_IMAGES.membershipHero}
          alt="Athlete gripping loaded Olympic barbell with Kesari orange wrist wraps"
          className="kfc-hero__img kfc-hero__img--membership"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="kfc-hero__overlay" />
        <div className="kfc-hero__glow" />
      </div>

      <div className="kfc-container kfc-hero__content kfc-fade-up">
        <div className="kfc-hero__main">
          <div className="kfc-hero__tag">
            <span className="kfc-hero__tag-dot" />
            {BRAND.name} &bull; CLUB MEMBERSHIP
          </div>

          <h1 className="kfc-hero__headline">
            INVEST IN
            <span>YOUR STRENGTH.</span>
          </h1>

          <p className="kfc-hero__supporting">
            Flexible Plans. Zero Compromise. Real Results.
          </p>
          <p className="kfc-hero__lead">
            Choose Monthly, Quarterly, or Yearly access built around consistency,
            elite coaching guidance, and total gym floor privileges.
          </p>

          <div className="kfc-hero__cta-group">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onJoinClick('Quarterly')}
            >
              Join Now <ArrowUpRight size={18} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('membership')}
            >
              Compare Plans <ChevronDown size={18} />
            </Button>
          </div>
        </div>

        <div className="kfc-hero__stats" aria-label="Membership Highlights">
          {MEMBERSHIP_STATS.map((stat) => (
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

export default MembershipHero;

import React, { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import Button from '../../components/common/Button';
import { MEMBERSHIP_PLANS } from '../../utils/constants';

const MembershipSection = ({ onJoinClick }) => {
  const [activePlanId, setActivePlanId] = useState(null);

  return (
    <section id="membership" className="kfc-section kfc-section--charcoal">
      <div className="kfc-container">
        <div className="kfc-section-header kfc-section-header--center">
          <span className="kfc-eyebrow">Membership Plans</span>
          <h2 className="kfc-title">
            CHOOSE YOUR <span className="kfc-title__accent">COMMITMENT</span>
          </h2>
          <p className="kfc-subtitle">
            Transparent plans built around consistency. Unlock full floor access,
            pro strength zones, and guided coaching from day one.
          </p>
        </div>

        <div className="kfc-plans-grid">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isActive = activePlanId === plan.id;

            return (
              <article
                key={plan.id}
                className={`kfc-plan-card ${
                  isActive ? 'kfc-plan-card--active' : ''
                }`}
                onClick={() => setActivePlanId(plan.id)}
              >
                <span className="kfc-plan-card__subtitle">{plan.subtitle}</span>
                <h3 className="kfc-plan-card__name">{plan.name}</h3>

                <div className="kfc-plan-card__price-row">
                  <span className="kfc-plan-card__price">{plan.price}</span>
                  <span className="kfc-plan-card__period">{plan.period}</span>
                </div>

                <p className="kfc-plan-card__desc">{plan.description}</p>

                <ul className="kfc-plan-card__features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={17} className="kfc-plan-card__check" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={isActive ? 'primary' : 'outline'}
                  size="lg"
                  className="kfc-btn--full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePlanId(plan.id);
                    onJoinClick(plan.name);
                  }}
                >
                  Join Now <ArrowUpRight size={17} />
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;

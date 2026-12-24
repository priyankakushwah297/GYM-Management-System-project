import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_IMAGES } from '../home/clubMedia';

const MembershipCtaBanner = ({ onJoinClick }) => {
  return (
    <section className="kfc-join-banner" aria-label="Ready to Join Kesari Fitness Club">
      <div className="kfc-join-banner__grid">
        <div className="kfc-join-banner__media">
          <img
            src={CLUB_IMAGES.aboutClub}
            alt="KESARI FITNESS CLUB strength floor and dumbbell racks"
            className="kfc-join-banner__img"
            loading="lazy"
          />
          <div className="kfc-join-banner__media-fade" aria-hidden="true" />
        </div>

        <div className="kfc-join-banner__panel">
          <div className="kfc-join-banner__shape" aria-hidden="true" />
          <div className="kfc-join-banner__content">
            <h2 className="kfc-join-banner__title">READY TO JOIN KESARI?</h2>
            <p className="kfc-join-banner__text">
              Become a member today and take the next step towards a stronger,
              healthier you.
            </p>
            <button
              type="button"
              className="kfc-join-banner__btn"
              onClick={() => onJoinClick('Quarterly')}
            >
              JOIN NOW <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipCtaBanner;

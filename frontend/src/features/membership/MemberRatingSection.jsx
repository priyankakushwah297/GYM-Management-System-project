import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../../utils/constants';

const RATING_CATEGORIES = [
  { label: 'Gym Access & Training Zones', score: 4.9, percent: 98 },
  { label: 'Expert Coaching Support', score: 5.0, percent: 100 },
  { label: 'Recovery & Wellness Facilities', score: 4.8, percent: 96 },
  { label: 'Booking & Plan Flexibility', score: 4.9, percent: 98 },
];

const MemberRatingSection = () => {
  return (
    <section id="ratings" className="kfc-section">
      <div className="kfc-container">
        <div className="kfc-section-header kfc-section-header--center">
          <span className="kfc-eyebrow">Member Ratings</span>
          <h2 className="kfc-title">
            TRUSTED &amp; <span className="kfc-title__accent">HIGHLY RATED</span>
          </h2>
          <p className="kfc-subtitle">
            Verified member ratings across our training floor, coaching standards,
            recovery zones, and membership flexibility.
          </p>
        </div>

        <div className="kfc-rating-overview">
          {/* Overall Score Card */}
          <div className="kfc-rating-summary">
            <div className="kfc-rating-summary__badge">
              <ShieldCheck size={16} />
              <span>Verified Club Rating</span>
            </div>

            <div className="kfc-rating-summary__score-row">
              <span className="kfc-rating-summary__number">4.9</span>
              <span className="kfc-rating-summary__out-of">/ 5.0</span>
            </div>

            <div className="kfc-stars" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} size={20} fill="currentColor" />
              ))}
            </div>

            <p className="kfc-rating-summary__caption">
              Based on <strong>2,400+</strong> active KESARI FITNESS CLUB members
              across Monthly, Quarterly &amp; Yearly plans.
            </p>
          </div>

          {/* Category Breakdown Bars */}
          <div className="kfc-rating-bars">
            {RATING_CATEGORIES.map((item) => (
              <div key={item.label} className="kfc-rating-bar-row">
                <div className="kfc-rating-bar-row__head">
                  <span className="kfc-rating-bar-row__label">{item.label}</span>
                  <span className="kfc-rating-bar-row__score">
                    {item.score.toFixed(1)} <Star size={14} fill="currentColor" />
                  </span>
                </div>
                <div
                  className="kfc-rating-bar-track"
                  role="progressbar"
                  aria-valuenow={item.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.label} rating ${item.score} out of 5`}
                >
                  <div
                    className="kfc-rating-bar-fill"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="kfc-testimonials-grid" style={{ marginTop: '2rem' }}>
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className="kfc-testimonial-card">
              <div>
                <div className="kfc-testimonial-card__top">
                  <div className="kfc-stars" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <span className="kfc-metric-tag">{item.metric}</span>
                </div>

                <p className="kfc-testimonial-card__quote" style={{ marginTop: '1.15rem' }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="kfc-testimonial-card__author">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemberRatingSection;

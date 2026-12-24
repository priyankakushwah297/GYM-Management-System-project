import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../../utils/constants';

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="kfc-section">
      <div className="kfc-container">
        <div className="kfc-section-header kfc-section-header--center">
          <span className="kfc-eyebrow">Member Stories</span>
          <h2 className="kfc-title">
            REAL <span className="kfc-title__accent">TRANSFORMATIONS</span>
          </h2>
          <p className="kfc-subtitle">
            Proof forged through discipline. Hear from members who redefined
            their strength, stamina, and confidence inside KESARI FITNESS CLUB.
          </p>
        </div>

        <div className="kfc-testimonials-grid">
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

export default TestimonialsSection;

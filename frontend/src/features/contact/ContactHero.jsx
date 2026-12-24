import React from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import Button from '../../components/common/Button';
import { BRAND } from '../../utils/constants';
import { scrollToSection } from '../../utils/helpers';
import { CLUB_IMAGES } from '../home/clubMedia';

const CONTACT_STATS = [
  { value: 'Mon–Sat', label: '5:30 AM – 10:30 PM' },
  { value: 'Sunday', label: '7:00 AM – 4:00 PM' },
  { value: 'Bijapur', label: 'Gurukul Road • 586101' },
  { value: '< 2 Hrs', label: 'Concierge Response' },
];

const ContactHero = () => {
  return (
    <section id="contact-hero" className="kfc-hero">
      <div className="kfc-hero__media" aria-hidden="true">
        <img
          src={CLUB_IMAGES.contactHero}
          alt="KESARI FITNESS CLUB architectural training arena and equipment floor"
          className="kfc-hero__img kfc-hero__img--contact"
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
            {BRAND.name} &bull; BIJAPUR
          </div>

          <h1 className="kfc-hero__headline">
            VISIT KESARI
            <span>FITNESS CLUB.</span>
          </h1>

          <p className="kfc-hero__supporting">
            Book a Private Tour. Meet Our Coaches.
          </p>
          <p className="kfc-hero__lead">
            Step onto the floor at Shivam Building, Gurukul Road, Bijapur Bazaar.
            Connect with our concierge desk for memberships, trials, or 1-on-1 coaching.
          </p>

          <div className="kfc-hero__cta-group">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToSection('contact')}
            >
              Send Enquiry <ChevronDown size={18} />
            </Button>
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="kfc-btn kfc-btn--outline kfc-btn--lg"
            >
              <Phone size={17} /> Call {BRAND.phone}
            </a>
          </div>
        </div>

        <div className="kfc-hero__stats" aria-label="Club Visit Information">
          {CONTACT_STATS.map((stat) => (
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

export default ContactHero;

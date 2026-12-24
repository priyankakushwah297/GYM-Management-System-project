import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CLUB_IMAGES } from '../../features/home/clubMedia';

const KesariMethodCta = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleBookConsultation = () => {
    const enquiryEl = document.getElementById('enquiry');
    if (pathname === '/contact' && enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.location.hash !== '#enquiry') {
        navigate('/contact#enquiry', { replace: true });
      }
      return;
    }
    navigate('/contact#enquiry');
  };

  return (
    <section className="kfc-method-cta" aria-label="Book a Consultation">
      <div className="kfc-method-cta__shape" aria-hidden="true" />
      <div className="kfc-container kfc-method-cta__grid">
        <div className="kfc-method-cta__media">
          <img
            src={CLUB_IMAGES.ctaAthlete}
            alt="Muscular athlete flexing back pose at KESARI FITNESS CLUB"
            className="kfc-method-cta__img"
            loading="lazy"
          />
        </div>

        <div className="kfc-method-cta__headline-col">
          <h2 className="kfc-method-cta__title">
            READY TO EXPERIENCE
            <span>THE KESARI METHOD?</span>
          </h2>
        </div>

        <div className="kfc-method-cta__divider" aria-hidden="true" />

        <div className="kfc-method-cta__action-col">
          <p className="kfc-method-cta__text">
            Get a personalized plan and start your journey with expert guidance
            and structure.
          </p>
          <button
            type="button"
            className="kfc-join-banner__btn"
            onClick={handleBookConsultation}
          >
            BOOK A CONSULTATION <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default KesariMethodCta;

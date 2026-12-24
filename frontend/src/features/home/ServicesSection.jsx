import React, { useEffect, useRef, useState } from 'react';
import {
  Dumbbell,
  HeartPulse,
  UserCheck,
  Zap,
  Compass,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SERVICES_LIST } from '../../utils/constants';

const SERVICE_ICONS = {
  'weight-training': Dumbbell,
  'cardio-training': HeartPulse,
  'personal-training': UserCheck,
  'strength-training': Zap,
  'fitness-guidance': Compass,
};

const TOTAL = SERVICES_LIST.length;
const LOOPED_SERVICES = [...SERVICES_LIST, ...SERVICES_LIST, ...SERVICES_LIST];

const getVisibleCount = () => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 680) return 1;
  if (window.innerWidth <= 1060) return 2;
  return 3;
};

const ServicesSection = () => {
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [virtualIndex, setVirtualIndex] = useState(TOTAL);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setTransitionEnabled(true);
      setVirtualIndex((prev) => prev + 1);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTransitionEnd = () => {
    if (virtualIndex >= TOTAL * 2) {
      setTransitionEnabled(false);
      setVirtualIndex(virtualIndex - TOTAL);
    } else if (virtualIndex < TOTAL) {
      setTransitionEnabled(false);
      setVirtualIndex(virtualIndex + TOTAL);
    }
  };

  useEffect(() => {
    if (!transitionEnabled) {
      const id = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTransitionEnabled(true);
        });
      });
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, [transitionEnabled]);

  const activeIndex = ((virtualIndex % TOTAL) + TOTAL) % TOTAL;
  const offsetIndex = visibleCount === 3 ? virtualIndex - 1 : virtualIndex;

  const goToRelative = (delta) => {
    setTransitionEnabled(true);
    setVirtualIndex((prev) => prev + delta);
  };

  const goToSlide = (targetIdx) => {
    setTransitionEnabled(true);
    setVirtualIndex(TOTAL + targetIdx);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goToRelative(diff > 0 ? 1 : -1);
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section id="services" className="kfc-section">
      <div className="kfc-container">
        <div className="kfc-section-header kfc-section-header--center">
          <span className="kfc-eyebrow">Fitness Services</span>
          <h2 className="kfc-title">
            DISCIPLINES FOR <span className="kfc-title__accent">TOTAL PERFORMANCE</span>
          </h2>
          <p className="kfc-subtitle">
            Every zone at KESARI FITNESS CLUB is purpose-built to target raw
            strength, cardiovascular capacity, aesthetics, and long-term vitality.
          </p>
        </div>

        <div
          className="kfc-services-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="kfc-services-viewport">
            <div
              className="kfc-services-track"
              onTransitionEnd={handleTransitionEnd}
              style={{
                '--visible': visibleCount,
                '--offset': offsetIndex,
                transition: transitionEnabled
                  ? 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'none',
              }}
            >
              {LOOPED_SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.id] || Dumbbell;
                const isFocused = idx === virtualIndex;
                return (
                  <article
                    key={`${service.id}-${idx}`}
                    onClick={() => {
                      const delta = idx - virtualIndex;
                      if (delta !== 0) goToRelative(delta);
                    }}
                    className={`kfc-service-card ${
                      isFocused ? 'kfc-service-card--active' : 'kfc-service-card--dim'
                    }`}
                  >
                    <div>
                      <div className="kfc-service-card__top">
                        <div className="kfc-service-card__icon-box">
                          <Icon size={24} />
                        </div>
                        <span className="kfc-service-card__num">{service.number}</span>
                      </div>

                      <span className="kfc-service-card__tag">{service.tag}</span>
                      <h3 className="kfc-service-card__title">{service.title}</h3>
                      <p className="kfc-service-card__desc">{service.description}</p>
                    </div>

                    <div className="kfc-service-card__list">
                      {service.highlights.map((item) => (
                        <span key={item} className="kfc-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="kfc-services-controls">
            <button
              type="button"
              className="kfc-carousel-arrow"
              aria-label="Previous discipline"
              onClick={() => goToRelative(-1)}
            >
              <ChevronLeft size={20} />
            </button>

            <div className="kfc-carousel-dots" role="tablist" aria-label="Select discipline">
              {SERVICES_LIST.map((service, idx) => (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === idx}
                  aria-label={`Show ${service.title}`}
                  onClick={() => goToSlide(idx)}
                  className={`kfc-carousel-dot ${
                    activeIndex === idx ? 'kfc-carousel-dot--active' : ''
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              className="kfc-carousel-arrow"
              aria-label="Next discipline"
              onClick={() => goToRelative(1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

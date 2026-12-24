import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Clock, Flame, Target } from 'lucide-react';
import TrainingHero from './TrainingHero';
import { CLUB_IMAGES, GALLERY_ITEMS } from '../home/clubMedia';

const TRAINING_PROGRAMS = [
  {
    id: 'strength-power',
    title: 'Strength & Powerlifting',
    category: 'Strength',
    duration: '60 Min',
    level: 'Intermediate – Pro',
    focus: 'Squat • Bench • Deadlift',
    image: GALLERY_ITEMS[0].image,
    description:
      'Structured barbell cycles on calibrated Olympic platforms engineered to build raw maximal strength, stability, and personal records.',
  },
  {
    id: 'hypertrophy',
    title: 'Hypertrophy & Muscle Sculpt',
    category: 'Strength',
    duration: '60 Min',
    level: 'All Levels',
    focus: 'Volume • Symmetry • Control',
    image: CLUB_IMAGES.aboutClub,
    description:
      'Progressive overload splits using custom dumbbells up to 60 kg and precision plate-loaded biomechanics machines for balanced physique growth.',
  },
  {
    id: 'hiit-conditioning',
    title: 'HIIT & Turf Conditioning',
    category: 'Conditioning',
    duration: '45 Min',
    level: 'All Levels',
    focus: 'Battle Ropes • Sleds • Circuits',
    image: CLUB_IMAGES.trainingHiit,
    description:
      'High-output metabolic intervals combining battle ropes, kettlebell complexes, and athletic turf sprints to torch fat and elevate stamina.',
  },
  {
    id: 'cardio-endurance',
    title: 'Cardio & Endurance Lab',
    category: 'Conditioning',
    duration: '45 Min',
    level: 'All Levels',
    focus: 'Zone-2 • Sprint Intervals',
    image: GALLERY_ITEMS[1].image,
    description:
      'Curved non-motorized treadmills, Concept2 rowers, and telemetry-guided endurance blocks designed for peak cardiovascular capacity.',
  },
  {
    id: 'personal-coaching',
    title: '1-on-1 Personal Training',
    category: 'Coaching',
    duration: '60 Min',
    level: 'Custom Tailored',
    focus: 'Form • Nutrition • Accountability',
    image: GALLERY_ITEMS[3].image,
    description:
      'Dedicated private sessions with certified Kesari coaches covering biomechanics feedback, custom weekly programming, and macro tracking.',
  },
  {
    id: 'functional-calisthenics',
    title: 'Functional & Core Mastery',
    category: 'Coaching',
    duration: '50 Min',
    level: 'Beginner – Advanced',
    focus: 'Mobility • Core • Bodyweight',
    image: GALLERY_ITEMS[4].image,
    description:
      'Rig-based pull-ups, gymnastic strength, joint mobility, and core stabilization built to keep your body resilient and fit for life.',
  },
];

const WEEKLY_SCHEDULE = [
  { day: 'Mon / Wed / Fri', morning: '6:00 AM – Strength & Barbell Club', evening: '6:30 PM – Hypertrophy & Power Split' },
  { day: 'Tue / Thu', morning: '6:30 AM – HIIT & Turf Conditioning', evening: '7:00 PM – Functional & Core Mastery' },
  { day: 'Saturday', morning: '7:30 AM – Team Endurance Challenge', evening: '5:00 PM – Open Lifting & Mobility' },
  { day: 'Daily', morning: '5:30 AM – 10:30 PM Open Floor', evening: '1-on-1 Personal Training by Appointment' },
];

const CATEGORIES = ['All', 'Strength', 'Conditioning', 'Coaching'];
const REVEAL_DIRECTIONS = ['left', 'up', 'right'];

const TrainingPage = ({ onJoinClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedScheduleDay, setSelectedScheduleDay] = useState(null);
  const gridRef = useRef(null);

  const filteredPrograms = useMemo(() => {
    if (activeCategory === 'All') return TRAINING_PROGRAMS;
    return TRAINING_PROGRAMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return undefined;

    const cards = Array.from(gridEl.querySelectorAll('.kfc-training-reveal'));
    cards.forEach((card) => card.classList.remove('is-visible'));

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      cards.forEach((card) => card.classList.add('is-visible'));
      return undefined;
    }

    const usePerCardObserver = window.innerWidth <= 1060;

    if (usePerCardObserver) {
      const cardObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              cardObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );

      cards.forEach((card) => cardObserver.observe(card));
      return () => cardObserver.disconnect();
    }

    const gridObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cards.forEach((card) => card.classList.add('is-visible'));
            gridObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    gridObserver.observe(gridEl);
    return () => gridObserver.disconnect();
  }, [filteredPrograms]);

  return (
    <>
      <TrainingHero onJoinClick={onJoinClick} />

      {/* Programs Grid */}
      <section className="kfc-section kfc-section--charcoal">
        <div className="kfc-container">
          <div className="kfc-gallery__header-row">
            <div className="kfc-section-header">
              <span className="kfc-eyebrow">Training Disciplines</span>
              <h2 className="kfc-title">
                CHOOSE YOUR <span className="kfc-title__accent">TRAINING TRACK</span>
              </h2>
            </div>

            <div className="kfc-gallery__filters" role="tablist" aria-label="Training Category Filter">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`kfc-filter-btn ${
                    activeCategory === category ? 'kfc-filter-btn--active' : ''
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div ref={gridRef} className="kfc-training-grid">
            {filteredPrograms.map((program, idx) => {
              const direction = REVEAL_DIRECTIONS[idx % 3];
              return (
                <div
                  key={program.id}
                  className={`kfc-training-reveal kfc-training-reveal--${direction}`}
                  style={{ '--stagger-delay': `${idx * 110}ms` }}
                >
                  <article className="kfc-training-card">
                    <div className="kfc-training-card__media">
                      <span className="kfc-training-card__cat">{program.category}</span>
                      <img src={program.image} alt={program.title} loading="lazy" />
                    </div>

                    <div className="kfc-training-card__body">
                      <div className="kfc-training-card__meta">
                        <span>
                          <Clock size={14} /> {program.duration}
                        </span>
                        <span>
                          <Flame size={14} /> {program.level}
                        </span>
                      </div>

                      <h3 className="kfc-training-card__title">{program.title}</h3>
                      <p className="kfc-training-card__desc">{program.description}</p>

                      <div className="kfc-training-card__footer">
                        <span className="kfc-training-card__focus">
                          <Target size={14} /> {program.focus}
                        </span>
                        <button
                          type="button"
                          className="kfc-training-card__cta"
                          onClick={() => onJoinClick('Quarterly')}
                        >
                          Book Session <ArrowUpRight size={15} />
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="kfc-section">
        <div className="kfc-container">
          <div className="kfc-section-header kfc-section-header--center">
            <span className="kfc-eyebrow">Weekly Timetable</span>
            <h2 className="kfc-title">
              STRUCTURED <span className="kfc-title__accent">TRAINING SCHEDULE</span>
            </h2>
            <p className="kfc-subtitle">
              Morning and evening coached blocks alongside full open-floor access
              every day of the week.
            </p>
          </div>

          <div className="kfc-schedule-grid">
            {WEEKLY_SCHEDULE.map((slot) => {
              const isSelected = selectedScheduleDay === slot.day;
              return (
                <button
                  key={slot.day}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedScheduleDay(slot.day)}
                  className={`kfc-schedule-card ${
                    isSelected ? 'kfc-schedule-card--active' : ''
                  }`}
                >
                  <span className="kfc-schedule-card__day">{slot.day}</span>
                  <div className="kfc-schedule-card__row">
                    <strong>Morning</strong>
                    <span>{slot.morning}</span>
                  </div>
                  <div className="kfc-schedule-card__row">
                    <strong>Evening</strong>
                    <span>{slot.evening}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default TrainingPage;

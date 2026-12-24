import heroBg from '../../assets/images/hero-bg.webp';
import aboutClub from '../../assets/images/about-club.webp';
import membershipHero from '../../assets/images/membership-hero.webp';
import contactHero from '../../assets/images/contact-hero.webp';
import trainingHero from '../../assets/images/training-hero.webp';
import coachesHero from '../../assets/images/coaches-hero.webp';
import trainingHiit from '../../assets/images/training-hiit.webp';
import ctaAthlete from '../../assets/images/cta-athlete.webp';
import coach1Img from '../../assets/images/coach-1.webp';
import coach2Img from '../../assets/images/coach-2.webp';
import coach3Img from '../../assets/images/coach-3.webp';
import gallery1 from '../../assets/images/gallery-1.webp';
import gallery2 from '../../assets/images/gallery-2.webp';
import gallery3 from '../../assets/images/gallery-3.webp';
import gallery4 from '../../assets/images/gallery-4.webp';
import gallery5 from '../../assets/images/gallery-5.webp';
import gallery6 from '../../assets/images/gallery-6.webp';

export const CLUB_IMAGES = {
  heroBg,
  aboutClub,
  membershipHero,
  contactHero,
  trainingHero,
  coachesHero,
  trainingHiit,
  ctaAthlete,
};

export const COACHES_DATA = [
  {
    id: 'vikram-rathore',
    name: 'Vikramaditya Rathore',
    role: 'Head Strength & Conditioning Coach',
    experience: '11+ Years Exp',
    image: coach1Img,
    bio: 'Former national powerlifting medalist specializing in compound strength progression, hypertrophy programming, and athletic power output.',
    specialties: ['Powerlifting', 'Hypertrophy', 'CSCS Certified'],
  },
  {
    id: 'ananya-verma',
    name: 'Ananya Verma',
    role: 'Personal Training & Transformation Lead',
    experience: '8+ Years Exp',
    image: coach2Img,
    bio: 'Dedicated body recomposition specialist helping clients build lean muscle, sustainable nutrition habits, and bulletproof core stability.',
    specialties: ['Body Recomposition', '1-on-1 Coaching', 'Precision Nutrition'],
  },
  {
    id: 'kabir-singhania',
    name: 'Kabir Singhania',
    role: 'Functional Conditioning & Physique Coach',
    experience: '9+ Years Exp',
    image: coach3Img,
    bio: 'High-intensity conditioning strategist blending metabolic turf drills, battle ropes, and contest-prep aesthetics for peak physical performance.',
    specialties: ['HIIT Conditioning', 'Athletic Aesthetics', 'Mobility'],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Olympic Deadlift & Barbell Zone',
    category: 'Strength',
    image: gallery1,
    objectPosition: 'center 62%',
  },
  {
    id: 2,
    title: 'Performance Cardio Studio',
    category: 'Cardio',
    image: gallery2,
    objectPosition: 'center center',
  },
  {
    id: 3,
    title: 'Core, Mat & Bag Conditioning',
    category: 'Conditioning',
    image: gallery3,
    objectPosition: 'center 62%',
  },
  {
    id: 4,
    title: 'Heavy Squat & Power Racks',
    category: 'Strength',
    image: gallery4,
    objectPosition: 'center 35%',
  },
  {
    id: 5,
    title: 'Calisthenics & Pull-Up Rig',
    category: 'Conditioning',
    image: gallery5,
    objectPosition: 'center top',
  },
  {
    id: 6,
    title: 'Power Tower & Boxing Bag Zone',
    category: 'Conditioning',
    image: gallery6,
    objectPosition: 'center center',
  },
];

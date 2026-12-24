export const BRAND = {
  name: 'KESARI FITNESS CLUB',
  tagline: 'FIT FOR LIFE',
  heroHeadline: 'TRAIN HARD. STAY STRONG.',
  heroSubheadline: 'Transform Your Body. Transform Your Life.',
  phone: '08460522983',
  email: 'concierge@kesarifitness.com',
  address: 'Shivam Building, Beside Hanamshetti Tyres, Gurukul Road, Bijapur Bazaar, Bijapur-Karnataka-586101, Karnataka',
  hours: 'Mon – Sat: 5:30 AM – 10:30 PM | Sun: 7:00 AM – 4:00 PM',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/', id: 'home' },
  { label: 'Training', path: '/training', id: 'training' },
  { label: 'Coaches', path: '/coaches', id: 'coaches' },
  { label: 'Membership', path: '/membership', id: 'membership' },
  { label: 'Contact', path: '/contact', id: 'contact' },
];

export const HERO_STATS = [
  { value: '18,000+', label: 'Sq. Ft. Training Arena' },
  { value: '24/7', label: 'Climate-Controlled Access' },
  { value: '15+', label: 'Certified Elite Coaches' },
  { value: '2,400+', label: 'Active Club Members' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Olympic-Grade Equipment',
    description:
      'Calibrated competition plates, precision biomechanics machines, and custom turf lanes built for serious progression.',
  },
  {
    title: 'Science-Backed Coaching',
    description:
      'Every program blends progressive overload, metabolic conditioning, and recovery tracking tailored to your physiology.',
  },
  {
    title: 'Discipline Meets Luxury',
    description:
      'Architectural dark-stone interiors, acoustic sound design, recovery lounges, and zero-compromise hygiene standards.',
  },
  {
    title: 'Results-Driven Community',
    description:
      'Train alongside focused athletes, executives, and everyday performers united by consistency and grit.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    subtitle: 'Flexible Access',
    price: '₹3,499',
    period: '/ month',
    description:
      'Ideal for individuals starting their strength journey or seeking short-term flexible training access.',
    recommended: false,
    features: [
      'Full Gym Floor & Cardio Zone Access',
      'Olympic Weightlifting Platforms',
      'Initial Body Composition Assessment',
      'Locker Room & Steam Access',
      'General Floor Trainer Guidance',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    subtitle: 'Most Popular • Save 18%',
    price: '₹8,499',
    period: '/ 3 months',
    description:
      'Designed for visible 90-day body transformation with structured training splits and coach check-ins.',
    recommended: true,
    badge: 'RECOMMENDED',
    features: [
      'Everything in Monthly Membership',
      '2 Dedicated Personal Training Sessions',
      'Custom Workout & Nutrition Blueprint',
      'Monthly InBody Progress Tracking',
      'Priority Functional & Strength Zone Booking',
      'Guest Pass (2 Visits / Month)',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    subtitle: 'Elite Annual • Save 32%',
    price: '₹28,499',
    period: '/ year',
    description:
      'Our flagship commitment for lifelong strength, maximum savings, and VIP club privileges year-round.',
    recommended: false,
    features: [
      'Unlimited All-Access Club Privileges',
      '6 Personal Training & Form Audits',
      'Quarterly Metabolic & Physique Review',
      'Dedicated Locker & Recovery Lounge',
      'Complimentary Kesari Welcome Kit',
      'Unlimited Freeze Window (Up to 30 Days)',
    ],
  },
];

export const SERVICES_LIST = [
  {
    id: 'weight-training',
    number: '01',
    title: 'Weight Training',
    tag: 'Hypertrophy & Sculpt',
    description:
      'Precision free weights, custom dumbbells up to 60 kg, and plate-loaded isolation machines engineered for balanced muscle growth.',
    highlights: ['Calibrated Olympic Plates', 'Plate-Loaded Bio-Machines', 'Structured Split Plans'],
  },
  {
    id: 'cardio-training',
    number: '02',
    title: 'Cardio Training',
    tag: 'Endurance & Conditioning',
    description:
      'Motorized & curved sprint treadmills, Concept2 rowers, and assault bikes inside an atmospheric performance zone.',
    highlights: ['HIIT & Zone-2 Conditioning', 'Heart-Rate Telemetry', 'Metabolic Circuits'],
  },
  {
    id: 'personal-training',
    number: '03',
    title: 'Personal Training',
    tag: '1-on-1 Mastery',
    description:
      'Dedicated coaching tailored to your biomechanics, schedule, and transformation targets with real-time rep and nutrition accountability.',
    highlights: ['1-on-1 Form Correction', 'Tailored Weekly Programming', 'Habit & Macro Coaching'],
  },
  {
    id: 'strength-training',
    number: '04',
    title: 'Strength Training',
    tag: 'Power & Performance',
    description:
      'Competition power racks, deadlift platforms, kettlebells, and progressive overload cycles built to shatter personal records.',
    highlights: ['Squat, Bench & Deadlift Focus', 'Explosive Turf Conditioning', 'PR Progression Tracking'],
  },
  {
    id: 'fitness-guidance',
    number: '05',
    title: 'Fitness Guidance',
    tag: 'Lifestyle & Recovery',
    description:
      'Sustainable nutrition education, mobility routines, posture correction, and holistic guidance so you stay fit for life.',
    highlights: ['Body Composition Audits', 'Mobility & Injury Prevention', 'Sustainable Meal Frameworks'],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rohan Malhotra',
    role: 'Quarterly Member • Lost 14 kg',
    quote:
      'KESARI completely changed how I approach training. The dark, focused atmosphere and coach accountability helped me drop 14 kg in four months while gaining real strength.',
    rating: 5,
    metric: '-14 KG IN 16 WEEKS',
  },
  {
    id: 2,
    name: 'Neha Deshmukh',
    role: 'Yearly Member • Strength Athlete',
    quote:
      'Every piece of equipment feels world-class, and the coaches actually care about biomechanics and safe progression. Stepping inside feels like entering a pro athlete facility.',
    rating: 5,
    metric: '+45 KG DEADLIFT PR',
  },
  {
    id: 3,
    name: 'Siddharth Joshi',
    role: 'Personal Training Client',
    quote:
      'Between long workdays, I needed structure without guesswork. My Kesari coach built a 45-minute strength protocol that rebuilt my posture, stamina, and confidence.',
    rating: 5,
    metric: '100% CONSISTENCY',
  },
];

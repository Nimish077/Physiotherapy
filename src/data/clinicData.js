export const CLINIC_INFO = {
  name: 'PhysioCare',
  tagline: 'Physiotherapy & Rehabilitation Centre',
  fullName: 'PhysioCare Physiotherapy & Rehabilitation Centre',
  phone: '+91 98204 51234',
  phoneHref: 'tel:+919820451234',
  emergencyPhone: '+91 22 4890 1122',
  email: 'care@physiocarecentre.in',
  emailHref: 'mailto:care@physiocarecentre.in',
  addressLine1: 'Suite 204, Wellness Plaza, Link Road',
  addressLine2: 'Andheri West, Mumbai, Maharashtra 400053',
  fullAddress: 'Suite 204, Wellness Plaza, Link Road, Andheri West, Mumbai, Maharashtra 400053',
  mapUrl: 'https://maps.google.com/?q=Andheri+West+Mumbai+Maharashtra',
  hours: [
    { day: 'Mon – Fri', time: '7:30 AM – 8:30 PM' },
    { day: 'Saturday', time: '8:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '9:30 AM – 1:30 PM (By Appointment)' },
  ],
  socials: [
    { name: 'Instagram', href: 'https://instagram.com', handle: '@physiocare.rehab' },
    { name: 'LinkedIn', href: 'https://linkedin.com', handle: 'PhysioCare Centre' },
    { name: 'Facebook', href: 'https://facebook.com', handle: '/physiocarecentre' },
    { name: 'YouTube', href: 'https://youtube.com', handle: 'PhysioCare Mobility' },
  ],
};

export const HERO_METRICS = [
  { value: 14, suffix: '+', label: 'Years of Clinical Excellence' },
  { value: 12500, suffix: '+', label: 'Patients Restored to Mobility' },
  { value: 98, suffix: '%', label: 'Recovery Satisfaction Rate' },
  { value: 18, suffix: '', label: 'Certified Specialists & Therapists' },
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'orthopedic', label: 'Orthopedic & Spine' },
  { id: 'sports', label: 'Sports Rehab' },
  { id: 'specialized', label: 'Neuro & Specialized' },
];

export const SERVICES = [
  {
    id: 'manual-therapy',
    category: 'orthopedic',
    icon: 'Hand',
    title: 'Orthopedic Manual Therapy',
    shortDesc:
      'Targeted joint mobilization, myofascial release, and soft-tissue work to relieve chronic stiffness and restore natural alignment.',
    fullDesc:
      'Our fellowship-trained therapists perform hands-on joint mobilization, Mulligan & Maitland techniques, and deep myofascial release to reduce pain signals, lengthen tight structures, and improve range of motion from the very first phase of care.',
    duration: '45 – 60 min',
    conditions: ['Lower back & neck pain', 'Frozen shoulder', 'Sciatica & disc bulge', 'Joint stiffness'],
    highlight: 'Most Requested',
  },
  {
    id: 'sports-rehab',
    category: 'sports',
    icon: 'Activity',
    title: 'Sports Injury Rehabilitation',
    shortDesc:
      'Return-to-play conditioning, biomechanical gait assessment, and ligament recovery tailored for runners, lifters, and athletes.',
    fullDesc:
      'Built around sport-specific load progression, our sports rehab track blends force-plate asymmetry testing, eccentric strength training, agility drills, and kinesio taping so athletes come back faster, stronger, and less prone to re-injury.',
    duration: '60 min',
    conditions: ['ACL / meniscus recovery', 'Rotator cuff tears', 'Runner’s knee', 'Ankle sprains'],
    highlight: 'Performance Track',
  },
  {
    id: 'post-surgical',
    category: 'orthopedic',
    icon: 'ShieldCheck',
    title: 'Post-Surgical Recovery',
    shortDesc:
      'Surgeon-aligned rehabilitation protocols following joint replacement, spinal fusion, or ligament reconstruction.',
    fullDesc:
      'We coordinate directly with your orthopedic surgeon to guide swelling control, safe scar mobilization, progressive weight-bearing, and functional independence at every recovery milestone.',
    duration: '50 min',
    conditions: ['Total knee / hip replacement', 'Spinal surgery', 'Shoulder arthroscopy', 'Fracture rehab'],
    highlight: null,
  },
  {
    id: 'neuro-rehab',
    category: 'specialized',
    icon: 'Brain',
    title: 'Neurological Rehabilitation',
    shortDesc:
      'Compassionate neuroplasticity-based therapy to rebuild balance, coordination, gait confidence, and everyday independence.',
    fullDesc:
      'Our neuro-rehab suite supports stroke survivors and individuals managing Parkinson’s, balance disorders, or peripheral neuropathy using task-specific retraining, dual-task balance platforms, and assisted gait bars.',
    duration: '60 min',
    conditions: ['Stroke recovery', 'Parkinson’s mobility', 'Vertigo & vestibular rehab', 'Balance disorders'],
    highlight: null,
  },
  {
    id: 'dry-needling',
    category: 'sports',
    icon: 'Crosshair',
    title: 'Dry Needling & Electrotherapy',
    shortDesc:
      'Precision trigger-point release paired with therapeutic ultrasound, IFT, and laser therapy to accelerate tissue healing.',
    fullDesc:
      'When stubborn muscular knots or acute inflammation slow progress, we combine sterile myofascial dry needling with modern Class IV laser therapy, TENS, and shockwave modalities to calm pain rapidly.',
    duration: '30 – 45 min',
    conditions: ['Chronic trigger points', 'Plantar fasciitis', 'Tennis elbow', 'Acute muscle spasm'],
    highlight: null,
  },
  {
    id: 'geriatric-women',
    category: 'specialized',
    icon: 'HeartHandshake',
    title: 'Geriatric & Women’s Health',
    shortDesc:
      'Gentle strength training, fall-prevention programs, ergonomic coaching, and prenatal/postnatal pelvic floor care.',
    fullDesc:
      'Dedicated one-on-one sessions designed for lifelong movement—supporting bone density, arthritis comfort, safe home mobility, pregnancy back relief, and confident postpartum core recovery.',
    duration: '45 min',
    conditions: ['Osteoarthritis', 'Fall prevention', 'Prenatal back pain', 'Postpartum core rehab'],
    highlight: 'Gentle Care',
  },
];

export const TREATMENT_APPROACHES = [
  {
    id: 'assessment',
    step: '01',
    title: 'Root-Cause Assessment',
    subtitle: 'We treat the source, never just the symptom.',
    description:
      'Every patient begins with a thorough 50-minute diagnostic session covering postural analysis, orthopedic special tests, joint movement mapping, and daily lifestyle mechanics.',
    image: '/images/treatment-manual.jpg',
    imageAlt: 'Physiotherapist performing precise manual shoulder and cervical assessment',
    points: [
      'Full biomechanical & movement screen',
      'Clear explanation of findings with visual anatomy guides',
      'Measurable baseline pain & range-of-motion scores',
    ],
    durationLabel: 'Visit 1 • 50 Minutes',
  },
  {
    id: 'manual-modalities',
    step: '02',
    title: 'Precision Manual Care',
    subtitle: 'Hands-on relief backed by clinical technology.',
    description:
      'We blend skilled manual mobilization, myofascial release, and targeted modalities like dry needling or Class IV laser therapy to calm pain and open up stiff joints quickly.',
    image: '/images/hero-physio.jpg',
    imageAlt: 'Compassionate physiotherapist guiding patient through upper-body mobility stretch',
    points: [
      'Individualized Maitland & Mulligan mobilization',
      'Evidence-led electrotherapy, shockwave & laser adjuncts',
      'Zero rushed multi-patient conveyor belts—1-on-1 focus',
    ],
    durationLabel: 'Phase 1 • Calm & Restore',
  },
  {
    id: 'strength-return',
    step: '03',
    title: 'Active Strength & Rehab',
    subtitle: 'Build durable resilience so pain stays gone.',
    description:
      'Passive relief is only half the journey. Our progressive exercise therapy strengthens stabilizer muscles, retrains neuromuscular control, and prepares you for work, travel, or sport.',
    image: '/images/treatment-sports.jpg',
    imageAlt: 'Sports physiotherapist coaching resistance band knee rehabilitation',
    points: [
      'Progressive load-based strength & Pilates reformer sessions',
      'Interactive home exercise program with video cues',
      'Return-to-sport agility & ergonomic desk coaching',
    ],
    durationLabel: 'Phase 2 & 3 • Thrive Long-Term',
  },
];

export const SPECIALIZATIONS = [
  'Spine & Disc Care',
  'Sports Medicine',
  'ACL & Knee Rehab',
  'Shoulder Mechanics',
  'Vestibular & Vertigo',
  'Stroke Neuro-Rehab',
  'Ergonomic Posture',
  'Pelvic Floor Health',
  'Pediatric Mobility',
  'Geriatric Balance',
];

export const TEAM_MEMBERS = [
  {
    id: 'dr-hannah-cole',
    name: 'Dr. Hannah Cole',
    role: 'Founder & Lead Physiotherapist',
    credentials: 'MPT (Orthopedics), DPT, COMT',
    experience: '14+ Years Experience',
    specialty: 'Spine, Shoulder & Manual Therapy',
    image: '/images/doctor-hannah.jpg',
    bio: 'Certified in Orthopedic Manual Therapy (COMT) with over a decade resolving complex cervical, lumbar, and post-surgical cases through compassionate, science-driven care.',
    languages: ['English', 'Hindi'],
    availability: 'Mon – Sat • Morning & Evening',
  },
  {
    id: 'dr-rohan-mehta',
    name: 'Dr. Rohan Mehta',
    role: 'Head of Sports Rehabilitation',
    credentials: 'MPT (Sports), CSCS, Dry Needling',
    experience: '10+ Years Experience',
    specialty: 'ACL Rehab, Running Gait & Performance',
    image: '/images/doctor-rohan.jpg',
    bio: 'Former team physiotherapist for national track and badminton athletes. Specializes in ACL reconstruction recovery, tendon loading, and injury-proof biomechanics.',
    languages: ['English', 'Hindi', 'Gujarati'],
    availability: 'Mon – Fri • Full Day',
  },
  {
    id: 'dr-elena-brooks',
    name: 'Dr. Elena Brooks',
    role: 'Neuro & Geriatric Rehab Lead',
    credentials: 'DPT, Neuro-Developmental Certified',
    experience: '12+ Years Experience',
    specialty: 'Stroke Recovery, Vertigo & Balance',
    image: '/images/doctor-elena.jpg',
    bio: 'Brings international clinical experience in neuroplasticity rehabilitation, vestibular vertigo therapy, and active healthy-aging programs for older adults.',
    languages: ['English', 'French'],
    availability: 'Tue – Sun • Flexible Slots',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Siddharth Nair',
    role: 'Marathon Runner • ACL Rehab',
    rating: 5,
    treatment: 'Sports Rehabilitation',
    quote:
      'After my ACL surgery, I was terrified I would never run comfortably again. Dr. Rohan mapped out every single week of rehab with patience and precision. Eight months later, I crossed my first 10K pain-free.',
    outcome: 'Returned to running in 8 months',
  },
  {
    id: 't2',
    name: 'Meera Kulkarni',
    role: 'Product Designer • Cervical & Desk Pain',
    rating: 5,
    treatment: 'Orthopedic Manual Therapy',
    quote:
      'Two years of daily neck stiffness and tension headaches completely lifted within six sessions with Dr. Hannah. What stood out most was how clearly she explained the root cause and gave me practical desk resets.',
    outcome: 'Pain-free in 6 targeted sessions',
  },
  {
    id: 't3',
    name: 'Rajeshwar Rao',
    role: 'Retired Architect • Stroke Recovery',
    rating: 5,
    treatment: 'Neurological Rehabilitation',
    quote:
      'The warmth and structure at PhysioCare changed everything for our family. Dr. Elena celebrated every small step—from standing independently to walking around the park without support again.',
    outcome: 'Regained independent walking',
  },
  {
    id: 't4',
    name: 'Priya Deshmukh',
    role: 'New Mother • Postpartum Care',
    rating: 5,
    treatment: 'Women’s Health Rehab',
    quote:
      'The clinic feels calm, spotless, and genuinely welcoming—never cold or rushed. My lower back pain after pregnancy disappeared, and I feel stronger carrying my toddler than ever before.',
    outcome: 'Full core & lumbar recovery',
  },
];

export const FACILITIES = [
  {
    id: 'rehab-gym',
    title: 'Active Rehabilitation Studio',
    desc: 'Sunlit open-floor gym equipped with Pilates reformers, parallel gait bars, cable pulleys, balance platforms, and functional turf.',
    specs: ['Clinical Pilates Reformer', 'Dual-Axis Balance Lab', 'Progressive Resistance Zone'],
    image: '/images/facility-equipment.jpg',
    featured: true,
  },
  {
    id: 'private-suites',
    title: 'Private Treatment Suites',
    desc: 'Sound-insulated, ergonomic rooms with motorized hi-lo treatment plinths ensuring complete dignity, comfort, and 1-on-1 focus.',
    specs: ['6 Private Suites', 'Motorized Plinths', 'HEPA Air Filtration'],
    image: '/images/about-clinic.jpg',
    featured: false,
  },
  {
    id: 'modality-lab',
    title: 'Advanced Electro & Laser Lab',
    desc: 'Hospital-grade Class IV therapeutic laser, radial shockwave therapy, digital ultrasound, and interferential current systems.',
    specs: ['Class IV Laser', 'Shockwave Therapy', 'Digital Cryo-Compression'],
    image: '/images/treatment-manual.jpg',
    featured: false,
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'UserCheck',
    title: '1-on-1 Unrushed Sessions',
    desc: 'Every 45–60 minute visit is spent directly with your assigned physiotherapist—never passed between assistants.',
  },
  {
    icon: 'Microscope',
    title: 'Evidence-Based Protocols',
    desc: 'Treatment plans grounded in current orthopedic, sports medicine, and neuroscience research with tracked milestones.',
  },
  {
    icon: 'Sparkles',
    title: 'Modern Calm Facilities',
    desc: 'Bright, sanitized private suites and a fully equipped rehabilitation gym designed to feel restorative, not clinical.',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Personalized Home Plans',
    desc: 'Clear guided exercise routines tailored to your schedule and equipment so progress continues between visits.',
  },
  {
    icon: 'CalendarClock',
    title: 'Flexible Morning & Evening Slots',
    desc: 'Extended weekday and weekend hours so working professionals, students, and families can recover conveniently.',
  },
  {
    icon: 'HeartPulse',
    title: 'Transparent Care & Pricing',
    desc: 'Upfront recovery timelines and honest recommendations with zero unnecessary session packages.',
  },
];

export const CLINIC_MILESTONES = [
  {
    year: '2012',
    title: 'PhysioCare Founded',
    desc: 'Opened with two private suites and a singular focus on attentive, manual-therapy-first orthopedic care.',
  },
  {
    year: '2016',
    title: 'Sports Performance Lab Added',
    desc: 'Expanded into a 3,200 sq. ft. facility featuring gait analysis, strength conditioning, and post-ACL return-to-sport tracks.',
  },
  {
    year: '2021',
    title: 'Neuro & Geriatric Wing',
    desc: 'Introduced specialized vestibular testing, parallel gait training, and dedicated women’s health suites.',
  },
  {
    year: '2026',
    title: '12,500+ Recovery Stories',
    desc: 'Recognized as a leading multidisciplinary rehabilitation centre trusted by surgeons, athletes, and families.',
  },
];

export const FAQS = [
  {
    q: 'Do I need a doctor’s referral to book a physiotherapy session?',
    a: 'No referral is required. You can book an initial assessment directly with our team. If you have recent X-rays, MRI reports, or post-surgical discharge notes, please bring them along.',
  },
  {
    q: 'What happens during my first appointment?',
    a: 'Your first 50-minute visit includes a detailed conversation about your symptoms and goals, a thorough physical movement and strength screen, clear explanation of the root cause, initial hands-on relief, and a personalized recovery roadmap.',
  },
  {
    q: 'How many sessions will I need?',
    a: 'Recovery timelines vary by condition and duration of pain. Acute strains often respond noticeably within 3–5 sessions, while chronic spine issues or post-surgical rehabilitation follow structured multi-week phases reviewed every few visits.',
  },
  {
    q: 'What should I wear to my session?',
    a: 'Wear comfortable, loose-fitting athletic clothing that lets you move easily and allows access to the area being assessed (for example, shorts for knee/hip issues or a sleeveless/flexible top for shoulder care).',
  },
  {
    q: 'Do you support post-surgery home visits or tele-rehab follow-ups?',
    a: 'Yes. For early-stage post-operative patients or seniors with limited mobility, we offer scheduled home physiotherapy check-ins and virtual form-check follow-ups upon request.',
  },
];

export const TIME_SLOTS = [
  '08:00 AM',
  '09:30 AM',
  '11:00 AM',
  '02:00 PM',
  '04:30 PM',
  '06:00 PM',
  '07:15 PM',
];

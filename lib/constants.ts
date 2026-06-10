export const SITE_CONFIG = {
  name: 'Nischitha Pro Badminton Academy',
  shortName: 'NPBA',
  tagline: 'Elite Badminton Coaching For Future Champions',
  description: 'Professional badminton coaching programs for kids, adults, corporate batches, and competitive state-level players.',
  phone: '+91 9986259332',
  email: 'NithishKumarNBPA@gmail.com',
  instagram: 'Nischitha Pro Badminton Academy',
  whatsapp: '919986259332',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PROGRAMS = [
  {
    title: 'Beginner Coaching',
    description: 'Perfect for newcomers to learn fundamentals — grip, stance, footwork, and basic strokes with expert guidance.',
    level: 'beginner' as const,
    icon: '🏸',
  },
  {
    title: 'Intermediate Training',
    description: 'Enhance your game with advanced techniques — net play, deception, court coverage, and tactical awareness.',
    level: 'intermediate' as const,
    icon: '🎯',
  },
  {
    title: 'Advanced Tournament Prep',
    description: 'Intensive preparation for district, state, and national-level tournaments with personalized coaching.',
    level: 'advanced' as const,
    icon: '🏆',
  },
  {
    title: 'Kids Coaching',
    description: 'Fun and engaging coaching for children aged 6-14. Building coordination, discipline, and love for the sport.',
    level: 'beginner' as const,
    icon: '⭐',
  },
  {
    title: 'Adult Batches',
    description: 'Flexible timing for working professionals. Stay fit, learn proper technique, and enjoy competitive play.',
    level: 'intermediate' as const,
    icon: '💪',
  },
  {
    title: 'Corporate Weekend Batches',
    description: 'Weekend-only batches for corporate teams. Build teamwork through badminton with professional coaching.',
    level: 'beginner' as const,
    icon: '🤝',
  },
  {
    title: 'Summer Camps',
    description: 'Intensive summer coaching programs with skill assessments, tournaments, and holistic development.',
    level: 'beginner' as const,
    icon: '☀️',
  },
  {
    title: 'High Performance Training',
    description: 'Elite training program with strength & conditioning, video analysis, and mental training for competitive players.',
    level: 'advanced' as const,
    icon: '🔥',
  },
] as const;

export const FACILITIES = [
  {
    title: 'Professional Courts',
    description: 'International-standard badminton courts with premium flooring and optimal lighting.',
    icon: 'court',
  },
  {
    title: 'Strength & Conditioning',
    description: 'Dedicated fitness area with equipment for athletic performance enhancement.',
    icon: 'fitness',
  },
  {
    title: 'Agility Training',
    description: 'Specialized agility training setups for footwork, speed, and reaction time improvement.',
    icon: 'agility',
  },
  {
    title: 'Rehab & Recovery',
    description: 'Professional rehabilitation clinic for injury prevention and sports recovery.',
    icon: 'rehab',
  },
  {
    title: 'Elite Coaching Systems',
    description: 'Video analysis, performance tracking, and data-driven coaching methodology.',
    icon: 'coaching',
  },
  {
    title: 'Pro Equipment',
    description: 'Access to premium rackets, shuttles, and training aids from top brands.',
    icon: 'equipment',
  },
] as const;

export const LOCATIONS = [
  {
    name: 'Karnataka State Hockey Association (KSHA)',
    address: 'KSHA Stadium, Bengaluru, Karnataka',
    features: ['4 Professional Courts', 'Changing Rooms', 'Parking Available', 'Drinking Water'],
    mapUrl: 'https://maps.google.com/?q=KSHA+Stadium+Bengaluru',
  },
  {
    name: 'Malleshwaram Association',
    address: 'Malleshwaram, Bengaluru, Karnataka',
    features: ['2 Courts', 'Well Ventilated', 'Central Location', 'Easy Access'],
    mapUrl: 'https://maps.google.com/?q=Malleshwaram+Association+Bengaluru',
  },
  {
    name: 'Azone Sports',
    address: 'Hyderabad, Telangana',
    features: ['Premium Courts', 'Pro Shop', 'Locker Rooms', 'Cafeteria'],
    mapUrl: 'https://www.google.com/search?q=azone+sports+hyderabad',
  },
] as const;

export const VIDEO_CATEGORIES = [
  'Footwork',
  'Smash',
  'Defense',
  'Match Strategy',
  'Fitness',
  'Beginner',
  'Advanced',
] as const;

export const FOUNDER = {
  name: 'G.M. Nischitha',
  title: 'Founder & Head Coach',
  achievements: [
    'Former International Badminton Player',
    'Ekalavya Awardee',
    '28 Years Coaching Experience',
    'Coached Indian Junior State Teams',
    'Elite Badminton Mentor',
  ],
  bio: 'A former international badminton player and Ekalavya Awardee, G.M. Nischitha brings 28 years of coaching expertise to NPBA. Having coached Indian Junior state teams, she is dedicated to nurturing the next generation of badminton champions through structured, world-class training programs.',
} as const;

export const LEADERSHIP = {
  name: 'Manjunath G.',
  title: 'Sports Administrator & Leader',
  quote: 'Always Honest, Dedicated & Transparent',
  summary: 'Experienced sports administrator and active contributor to badminton and sports development across multiple organizations and associations.',
  achievements: [
    'Active member of The Malleshwaram Association for 24+ years',
    'President — Canara Union Charitable Trust',
    'Chairman / Secretary / Vice-President / President at Sadashivanagar Club',
    'Secretary — Bangalore North District Badminton Association (BNDBA)',
    'Served at Lions Club International in multiple leadership roles',
    'Management Committee Member at Peenya Gymkhana',
    'Active Member — Peenya Industries Association',
    'Secretary General — Para Badminton Association of India',
    'Hon. Treasurer — Federation of All Alumni Association of India (FAAAI)',
  ],
} as const;

export const DEMO_VIDEOS: Array<{
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail_url: string;
  video_provider: 'youtube' | 'cloudflare';
  video_id: string;
  video_url: string;
  duration: number;
  created_at: string;
  views: number;
  level: 'beginner' | 'intermediate' | 'advanced';
}> = [
  {
    id: '1',
    title: 'Basic Footwork Patterns',
    description: 'Learn the 6 corner footwork pattern essential for court coverage.',
    category: 'Footwork',
    thumbnail_url: '/thumbnails/footwork.jpg',
    video_provider: 'youtube',
    video_id: '1',
    video_url: 'https://www.youtube.com/watch?v=1',
    duration: 720,
    created_at: '2025-01-15',
    views: 245,
    level: 'beginner',
  },
  {
    id: '2',
    title: 'Power Smash Technique',
    description: 'Master the jump smash with proper form and maximum power.',
    category: 'Smash',
    thumbnail_url: '/thumbnails/smash.jpg',
    video_provider: 'youtube',
    video_id: '2',
    video_url: 'https://www.youtube.com/watch?v=2',
    duration: 540,
    created_at: '2025-02-01',
    views: 189,
    level: 'intermediate',
  },
  {
    id: '3',
    title: 'Defensive Wall Drill',
    description: 'Build an impenetrable defense with reflex training drills.',
    category: 'Defense',
    thumbnail_url: '/thumbnails/defense.jpg',
    video_provider: 'youtube',
    video_id: '3',
    video_url: 'https://www.youtube.com/watch?v=3',
    duration: 600,
    created_at: '2025-02-14',
    views: 312,
    level: 'intermediate',
  },
  {
    id: '4',
    title: 'Singles Match Strategy',
    description: 'Advanced tactical approach to winning singles matches.',
    category: 'Match Strategy',
    thumbnail_url: '/thumbnails/strategy.jpg',
    video_provider: 'youtube',
    video_id: '4',
    video_url: 'https://www.youtube.com/watch?v=4',
    duration: 900,
    created_at: '2025-03-01',
    views: 156,
    level: 'advanced',
  },
  {
    id: '5',
    title: 'Court Agility Training',
    description: 'High-intensity interval training for on-court agility.',
    category: 'Fitness',
    thumbnail_url: '/thumbnails/fitness.jpg',
    video_provider: 'youtube',
    video_id: '5',
    video_url: 'https://www.youtube.com/watch?v=5',
    duration: 480,
    created_at: '2025-03-15',
    views: 421,
    level: 'beginner',
  },
  {
    id: '6',
    title: 'Grip Technique Masterclass',
    description: 'Proper forehand and backhand grip techniques for beginners.',
    category: 'Beginner',
    thumbnail_url: '/thumbnails/grip.jpg',
    video_provider: 'youtube',
    video_id: '6',
    video_url: 'https://www.youtube.com/watch?v=6',
    duration: 360,
    created_at: '2025-04-01',
    views: 534,
    level: 'beginner',
  },
  {
    id: '7',
    title: 'Advanced Deception Shots',
    description: 'Master deceptive shots to outmaneuver opponents.',
    category: 'Advanced',
    thumbnail_url: '/thumbnails/deception.jpg',
    video_provider: 'youtube',
    video_id: '7',
    video_url: 'https://www.youtube.com/watch?v=7',
    duration: 660,
    created_at: '2025-04-15',
    views: 278,
    level: 'advanced',
  },
  {
    id: '8',
    title: 'Net Kill Mastery',
    description: 'Dominate the front court with precise net kills.',
    category: 'Advanced',
    thumbnail_url: '/thumbnails/netkill.jpg',
    video_provider: 'youtube',
    video_id: '8',
    video_url: 'https://www.youtube.com/watch?v=8',
    duration: 420,
    created_at: '2025-05-01',
    views: 198,
    level: 'advanced',
  },
];

export const DEMO_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'Summer Camp 2025 Registrations Open',
    content: 'Register now for our intensive Summer Camp starting April 1st. Limited seats available!',
    type: 'training',
    created_at: '2025-05-10',
    is_active: true,
  },
  {
    id: '2',
    title: 'Academy Closed — Republic Day',
    content: 'The academy will remain closed on January 26th for Republic Day celebrations.',
    type: 'holiday',
    created_at: '2025-05-08',
    is_active: true,
  },
  {
    id: '3',
    title: 'State-Level Tournament Selection',
    content: 'Selection trials for state-level tournament team on Feb 15th at KSHA courts.',
    type: 'tournament',
    created_at: '2025-05-05',
    is_active: true,
  },
  {
    id: '4',
    title: 'Schedule Change — Morning Batch',
    content: 'Morning batch timing changed to 6:00 AM from next week due to weather conditions.',
    type: 'schedule',
    created_at: '2025-05-01',
    is_active: true,
  },
];

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'holiday' | 'tournament' | 'training' | 'schedule';
  created_at: string;
  is_active: boolean;
}

export interface SocialLink {
  handle: string;
  url: string;
}

export interface HeroMediaConfig {
  videoUrl: string;
  posterUrl: string;
  posterLabel: string;
}

export interface PhotoSlot {
  id: string;
  index: number;
  title: string;
  caption: string;
  section: 'profile' | 'quote' | 'disciplines' | 'experience' | 'lookbook';
  aspect: 'portrait' | 'landscape' | 'square';
  src: string;
}

export interface TikTokSlideItem {
  id: string;
  title: string;
  caption: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  tiktokUrl: string;
}

export interface SiteConfig {
  hero: HeroMediaConfig;
  instagram: SocialLink;
  tiktok: SocialLink;
  youtube: SocialLink;
  email: string;
  phone: string;
  videos: {
    tiktok: string;
    youtube: string;
    instagram: string;
  };
  photos: PhotoSlot[];
  tiktokSlides: TikTokSlideItem[];
}

export type ExperienceCategory =
  | 'all'
  | 'Commercial'
  | 'Stage'
  | 'Teaching'
  | 'Competition'
  | 'Collaboration';

export interface ExperienceItem {
  id: string;
  category: Exclude<ExperienceCategory, 'all'>;
  label: string;
  title: string;
}

export interface DisciplineItem {
  title: string;
  description: string;
  photoIndex: number;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface VideoChannel {
  name: string;
  key: keyof SiteConfig['videos'];
  activeLabel: string;
}

export type PackageId = 'tiktok' | 'instagram' | 'both';

export interface SocialStat {
  id: 'tiktok' | 'instagram';
  platform: string;
  followers: string;
}

export interface ContentPackage {
  id: PackageId;
  name: string;
  price: string;
  currency: string;
  platforms: ('tiktok' | 'instagram')[];
  highlight?: string;
  featured?: boolean;
  features: string[];
}

export const RATE_CARD_POSTER_URL =
  '/assets/aistudio/IMG_20261225_174236_358_565fdaa9.jpg';

export const SOCIAL_STATS: SocialStat[] = [
  { id: 'tiktok', platform: 'TikTok', followers: '290 Followers' },
  { id: 'instagram', platform: 'Instagram', followers: '33.2K Followers' },
];

export const CONTENT_PACKAGES: ContentPackage[] = [
  {
    id: 'tiktok',
    name: 'TikTok Video',
    price: '80,000',
    currency: 'ETB',
    platforms: ['tiktok'],
    features: ['1 Creative Video', 'High-Quality Content', 'On-Time Delivery'],
  },
  {
    id: 'instagram',
    name: 'Instagram Video',
    price: '50,000',
    currency: 'ETB',
    platforms: ['instagram'],
    features: ['1 Creative Post/Reel', 'Trendy & Engaging', 'On-Time Delivery'],
  },
  {
    id: 'both',
    name: 'Both Platforms',
    price: '100,000',
    currency: 'ETB',
    platforms: ['tiktok', 'instagram'],
    highlight: 'Best Value · Save 30,000 ETB',
    featured: true,
    features: ['1 TikTok + 1 Instagram', 'Maximum Reach', 'On-Time Delivery'],
  },
];

/* Edit these values to populate live video URLs, 15 portfolio photos, TikTok slide clips, and booking details. */
export const SITE: SiteConfig = {
  hero: {
    videoUrl: '',
    posterUrl: '/11.JPG',
    posterLabel: 'Brook BK — Studio Dance Background',
  },
  instagram: { handle: '', url: '' },
  tiktok: { handle: '', url: '' },
  youtube: { handle: '', url: '' },
  email: '',
  phone: '',
  videos: {
    tiktok: '',
    youtube: '',
    instagram: '',
  },
  photos: [
    // Profile (2)
    {
      id: 'photo-01',
      index: 1,
      title: 'Royal Heritage Portrait',
      caption: 'Traditional gold-embroidered Ethiopian kaba and presence.',
      section: 'profile',
      aspect: 'portrait',
      src: '/1.jpg',
    },
    {
      id: 'photo-02',
      index: 2,
      title: 'Tailored Gala Portrait',
      caption: 'Gold-lapel tuxedo — formal event and hosting presence.',
      section: 'profile',
      aspect: 'portrait',
      src: '/6.jpg',
    },
    // Quote (1)
    {
      id: 'photo-03',
      index: 3,
      title: 'City Night Portrait',
      caption: 'Emotion, identity and poise after hours.',
      section: 'quote',
      aspect: 'portrait',
      src: '/8.PNG',
    },
    // Disciplines (4)
    {
      id: 'photo-04',
      index: 4,
      title: 'Stage & Live Performance',
      caption: 'Michael Jackson choreography on stage with live crowd energy.',
      section: 'disciplines',
      aspect: 'landscape',
      src: '/3.jpg',
    },
    {
      id: 'photo-05',
      index: 5,
      title: 'Theatrical Choreography',
      caption: 'Character, costume and expressive movement storytelling.',
      section: 'disciplines',
      aspect: 'landscape',
      src: '/2.jpg',
    },
    {
      id: 'photo-06',
      index: 6,
      title: 'Digital Content & Awards',
      caption: 'TikTok Creative Awards Ethiopia 2024 red carpet.',
      section: 'disciplines',
      aspect: 'landscape',
      src: '/4.PNG',
    },
    {
      id: 'photo-07',
      index: 7,
      title: 'Workshops & Community',
      caption: 'Leading studio sessions surrounded by dancers in motion.',
      section: 'disciplines',
      aspect: 'landscape',
      src: '/10.JPG',
    },
    // Experience (4)
    {
      id: 'photo-08',
      index: 8,
      title: 'Character Stage Showcase',
      caption: 'Story-driven stage choreography in performance.',
      section: 'experience',
      aspect: 'portrait',
      src: '/13.jpg',
    },
    {
      id: 'photo-09',
      index: 9,
      title: 'Outdoor Street Movement',
      caption: 'Footwork, athleticism and open-air freestyle energy.',
      section: 'experience',
      aspect: 'portrait',
      src: '/5.JPG',
    },
    {
      id: 'photo-10',
      index: 10,
      title: 'Editorial Fashion Pose',
      caption: 'Movement meets styling in architectural contrast.',
      section: 'experience',
      aspect: 'portrait',
      src: '/12.JPG',
    },
    {
      id: 'photo-11',
      index: 11,
      title: 'Cultural Woven Identity',
      caption: 'Bold texture, color and Ethiopian artistic expression.',
      section: 'experience',
      aspect: 'portrait',
      src: '/9.JPG',
    },
    // Lookbook / Visual Gallery (4)
    {
      id: 'photo-12',
      index: 12,
      title: 'Center-Floor Groove',
      caption: 'Studio energy and live freestyle circle.',
      section: 'lookbook',
      aspect: 'portrait',
      src: '/11.JPG',
    },
    {
      id: 'photo-13',
      index: 13,
      title: 'Motion Blur Session',
      caption: 'Stillness at the center of a moving room.',
      section: 'lookbook',
      aspect: 'portrait',
      src: '/10.JPG',
    },
    {
      id: 'photo-14',
      index: 14,
      title: 'Stage Silhouette & Hat',
      caption: 'Precision lines and sharp musical phrasing.',
      section: 'lookbook',
      aspect: 'portrait',
      src: '/3.jpg',
    },
    {
      id: 'photo-15',
      index: 15,
      title: 'After-Hours Editorial',
      caption: 'Personal style and character off stage.',
      section: 'lookbook',
      aspect: 'portrait',
      src: '/8.PNG',
    },
  ],
  tiktokSlides: [
    {
      id: 'tt-01',
      title: 'Afro-Fusion Freestyle',
      caption: 'Outdoor footwork & groove study',
      duration: '0:28',
      thumbnailUrl: '/5.JPG',
      videoUrl: '',
      tiktokUrl: '',
    },
    {
      id: 'tt-02',
      title: 'Stage Choreography Clip',
      caption: 'Michael Jackson tribute highlight',
      duration: '0:34',
      thumbnailUrl: '/3.jpg',
      videoUrl: '',
      tiktokUrl: '',
    },
    {
      id: 'tt-03',
      title: 'Workshop Class Vibe',
      caption: 'Studio group sequence & energy',
      duration: '0:42',
      thumbnailUrl: '/11.JPG',
      videoUrl: '',
      tiktokUrl: '',
    },
    {
      id: 'tt-04',
      title: 'Character & Stage Story',
      caption: 'Theatrical performance clip',
      duration: '0:24',
      thumbnailUrl: '/13.jpg',
      videoUrl: '',
      tiktokUrl: '',
    },
    {
      id: 'tt-05',
      title: 'Creative Awards Reel',
      caption: 'TikTok Creative Awards Ethiopia',
      duration: '0:31',
      thumbnailUrl: '/4.PNG',
      videoUrl: '',
      tiktokUrl: '',
    },
  ],
};

export const TAPE_WORDS = [
  'Dancer',
  'Choreographer',
  'Performer',
  'Entertainer',
  'Content creator',
] as const;

export const DISCIPLINES: DisciplineItem[] = [
  {
    title: 'Dance & performance',
    description:
      'Stage performance, dance presentation, movement expression and live entertainment.',
    photoIndex: 3,
  },
  {
    title: 'Choreography',
    description:
      'Creating and shaping movement for performances, music and visual concepts.',
    photoIndex: 4,
  },
  {
    title: 'Content creation',
    description:
      'Dance-led social content, short-form video performance and creative storytelling.',
    photoIndex: 5,
  },
  {
    title: 'Workshops',
    description:
      'Sharing movement and dance with learners, including experience teaching children.',
    photoIndex: 6,
  },
];

export const EXPERIENCE_FILTERS: { id: ExperienceCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Commercial', label: 'Commercial' },
  { id: 'Stage', label: 'Stage' },
  { id: 'Teaching', label: 'Teaching' },
  { id: 'Competition', label: 'Competition' },
  { id: 'Collaboration', label: 'Collaborations' },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'sanchez-chips',
    category: 'Commercial',
    label: 'Commercial',
    title: 'Featured in a TV commercial for Sanchez Chips',
  },
  {
    id: 'kedus-giyorgis',
    category: 'Commercial',
    label: 'Commercial',
    title: 'Featured in promotional imagery for Diamond Kedus Giyorgis beer',
  },
  {
    id: 'mj-stage',
    category: 'Stage',
    label: 'Stage',
    title: 'Performed Michael Jackson choreography on stage',
  },
  {
    id: 'park-street-dance',
    category: 'Stage',
    label: 'Stage',
    title: 'Guest performer at a street-dance performance in a park',
  },
  {
    id: 'dance-battles',
    category: 'Stage',
    label: 'Stage',
    title: 'Dance battles, with earlier footage on YouTube',
  },
  {
    id: 'tv-competition',
    category: 'Competition',
    label: 'Competition',
    title: 'Second place with his team in a televised dance competition',
  },
  {
    id: 'children-class',
    category: 'Teaching',
    label: 'Teaching',
    title: 'Taught a dance class for children',
  },
  {
    id: 'korean-instructor',
    category: 'Teaching',
    label: 'Development',
    title: 'Contemporary dance session with a Korean instructor',
  },
  {
    id: 'tomi-fashion',
    category: 'Collaboration',
    label: 'Fashion',
    title: 'Fashion and styling relationship with Tomi Fashion',
  },
  {
    id: 'desperados',
    category: 'Collaboration',
    label: 'Creative',
    title: 'Creative collaboration with Desperados (not a sponsorship)',
  },
];

export const VIDEO_CHANNELS: VideoChannel[] = [
  { name: 'TikTok', key: 'tiktok', activeLabel: 'View the video' },
  { name: 'YouTube', key: 'youtube', activeLabel: 'View the video' },
  { name: 'Instagram', key: 'instagram', activeLabel: 'View the reel' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Live performance',
    description:
      'Events, festivals, stages, showcases and entertainment productions.',
  },
  {
    title: 'Choreography',
    description:
      'Movement creation for artists, music videos, stage pieces and branded content.',
  },
  {
    title: 'Dance workshops',
    description:
      'Dance sessions for groups, communities and young learners.',
  },
  {
    title: 'Brand collaborations',
    description:
      'Dance-led campaigns, promotional videos and event activations.',
  },
  {
    title: 'Digital content',
    description:
      'TikTok, Instagram and cross-platform creative content.',
  },
];

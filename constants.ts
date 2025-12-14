import { Program, Trainer, Testimonial } from './types';

export const PROGRAMS: Program[] = [
  {
    id: '1',
    title: 'Titan Strength',
    category: 'Strength',
    difficulty: 'Advanced',
    description: 'Build raw power and muscle mass with our signature compound lifting program.',
    duration: '60 min',
    intensity: 'High',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Hiit Burn',
    category: 'Cardio',
    difficulty: 'All Levels',
    description: 'High-intensity interval training designed to shred fat and boost endurance.',
    duration: '45 min',
    intensity: 'Extreme',
    image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Zen Flow',
    category: 'Yoga',
    difficulty: 'Beginner',
    description: 'Restore mobility and find balance with our power yoga sessions.',
    duration: '50 min',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Iron Cross',
    category: 'CrossFit',
    difficulty: 'Advanced',
    description: 'Functional fitness at its finest. Prepare for the unknown.',
    duration: '60 min',
    intensity: 'Extreme',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '5',
    title: 'Mobility Master',
    category: 'Mobility',
    difficulty: 'All Levels',
    description: 'Unlock your joints and prevent injury with targeted mobility work.',
    duration: '30 min',
    intensity: 'Low',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: '6',
    title: 'Elite 1-on-1',
    category: 'Personal Training',
    difficulty: 'All Levels',
    description: 'Customized programming tailored specifically to your genetic goals.',
    duration: 'Varies',
    intensity: 'Medium',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop',
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: 't1',
    name: 'Alex "The Rock" Mercer',
    role: 'Head Strength Coach',
    bio: 'Former powerlifting champion with 15 years of experience building elite athletes.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 't2',
    name: 'Sarah Jenkins',
    role: 'Lead Yoga & Mobility',
    bio: 'Certified Yogi bringing balance to the chaos of heavy lifting.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 't3',
    name: 'Marcus Thorne',
    role: 'HIIT Specialist',
    bio: 'Ex-military physical training instructor. He will make you sweat.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'tm1',
    name: 'James Doe',
    role: 'Member since 2021',
    quote: "IronPulse changed my life. The atmosphere is unmatched.",
    transformation: "-20 lbs fat",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
  },
  {
    id: 'tm2',
    name: 'Elena Rodriguez',
    role: 'Athlete',
    quote: "The trainers here actually care about your form and progress. Premium experience.",
    transformation: "+10 lbs muscle",
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
  },
  {
    id: 'tm3',
    name: 'Michael Chang',
    role: 'Member',
    quote: "Cleanest gym I've ever been to. The equipment is top tier.",
    transformation: "Marathon Ready",
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
  },
];

export const STATS = [
  { label: 'Active Members', value: '2.5k+' },
  { label: 'Elite Trainers', value: '15+' },
  { label: 'Daily Classes', value: '40+' },
  { label: 'Years Strong', value: '10' },
];
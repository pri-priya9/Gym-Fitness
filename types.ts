export interface Program {
  id: string;
  title: string;
  category: 'Strength' | 'Cardio' | 'Yoga' | 'CrossFit' | 'Personal Training' | 'Mobility';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  description: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High' | 'Extreme';
  image: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  transformation?: string; // e.g., "-15lbs"
  image: string;
}

export type NavItem = {
  label: string;
  path: string;
};
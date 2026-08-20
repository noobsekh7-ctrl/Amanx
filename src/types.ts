export interface Project {
  id: string;
  title: string;
  category: 'fullstack' | 'automation' | 'ai' | 'api';
  tagline: string;
  description: string;
  detailedDescription?: string;
  metrics?: string[];
  thumbnail: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  iconName: string;
  level: string;
  category: 'build' | 'automate';
  description: string;
}

export interface ResumeItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'experience' | 'education' | 'certification';
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarText: string;
  content: string;
  rating: number;
  highlight: string;
}

export interface QuickFact {
  label: string;
  value: string;
  detail: string;
  iconName: string;
}

import type { L } from '@/lib/i18n';

export interface Project {
  slug: string;
  title: string;
  description: L;
  longDescription: L;
  category: 'Full Stack' | 'Backend' | 'Frontend' | 'Mobile' | 'Cloud';
  image: string;
  badge?: L;
  technologies: string[];
  highlights: L<string[]>;
  accent: [string, string];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface SkillGroup {
  title: L;
  icon: string;
  items: string[];
}

export interface TimelineItem {
  period: L;
  title: L;
  text: L;
  tags?: string[];
}

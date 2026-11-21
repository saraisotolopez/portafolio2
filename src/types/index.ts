export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Full Stack' | 'Backend' | 'Frontend' | 'Mobile' | 'Cloud';
  image: string;
  badge?: string;
  technologies: string[];
  highlights: string[];
  accent: [string, string];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
}

export interface Metadata {
  title: string;
  description: string;
  keywords?: string[];
  author?: string;
  ogImage?: string;
}
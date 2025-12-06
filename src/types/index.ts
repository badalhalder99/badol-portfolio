export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  cgpa?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  date?: string;
  image?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools';
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  about: string;
  profileImage: string;
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  skills: Skill[];
  blogs: Blog[];
  contact: ContactInfo;
}

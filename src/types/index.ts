export interface Project {
  id: string;
  title: string;
  description?: string;
  detailedDescription?: string;
  technologies?: string[];
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: string;
  solutions?: string[];
  challenges?: string[];
  keyFeatures?: string[];
  results: string[];
  stats: { label: string; value: string }[];
}

export interface Experience {
  id: string;
  role?: string;
  company?: string;
  duration?: string;
  description?: string;
  technologies?: string[];
  companyUrl?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  imgUrl: string;
  altText: string;
  hireUrl: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  description?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  avatar: string;
  resume?: string;
  socialLinks?: SocialLink[];
}

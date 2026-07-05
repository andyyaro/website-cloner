export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  image: string;
}

export interface Project {
  name: string;
  description: string;
  tag: string;
  image: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
  caption: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  price: string;
  period: string;
  badge: string;
  subtitle: string;
  description: string;
  cta: string;
  featured: boolean;
}

export interface BlogPost {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

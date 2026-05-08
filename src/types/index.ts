export type NavItem = {
  label: string;
  href: string;
};

export type Feature = {
  icon: string;
  title: string;
  description: string;
};

export type PricingTier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
};

export type Stat = {
  value: string;
  label: string;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  content: string;
};

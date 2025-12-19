export enum BusinessCategory {
  FASHION = 'Fashion',
  FOOD = 'Food & Beverage',
  TECHNOLOGY = 'Technology',
  EDUCATION = 'Education',
  HEALTH = 'Health & Wellness',
  LOCAL_BRAND = 'Local Brand',
  REAL_ESTATE = 'Real Estate',
  SERVICES = 'Professional Services'
}

export enum Platform {
  FACEBOOK = 'Facebook',
  INSTAGRAM = 'Instagram',
  GOOGLE_ADS = 'Google Ads',
  YOUTUBE = 'YouTube',
  WHATSAPP = 'WhatsApp',
  LINKEDIN = 'LinkedIn',
  TWITTER = 'X (Twitter)'
}

export enum Tone {
  PROFESSIONAL = 'Professional',
  FRIENDLY = 'Friendly',
  EMOTIONAL = 'Emotional',
  FUNNY = 'Funny',
  LUXURY = 'Luxury',
  URGENT = 'Urgent'
}

export enum Language {
  ENGLISH = 'English',
  URDU = 'Urdu'
}

export interface AdRequest {
  productName: string;
  category: BusinessCategory;
  targetAudience: string;
  platform: Platform;
  tone: Tone;
  language: Language;
}

export interface GeneratedAd {
  headline: string;
  body: string;
  cta: string;
  hashtags?: string[];
}
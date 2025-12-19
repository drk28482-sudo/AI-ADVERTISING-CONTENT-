import { BusinessCategory, Platform, Tone, Language, AdRequest } from './types';

export const DEFAULT_FORM_VALUES: AdRequest = {
  productName: 'EcoSpark Water Bottle',
  category: BusinessCategory.HEALTH,
  targetAudience: 'Fitness enthusiasts aged 20-35 who care about sustainability',
  platform: Platform.INSTAGRAM,
  tone: Tone.FRIENDLY,
  language: Language.ENGLISH
};

export const CATEGORIES = Object.values(BusinessCategory);
export const PLATFORMS = Object.values(Platform);
export const TONES = Object.values(Tone);
export const LANGUAGES = Object.values(Language);
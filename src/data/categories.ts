import type { CategoryId } from '../types';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  cardBg: string;
  accentDark: string;
}

export const CATEGORIES: Record<CategoryId, CategoryMeta> = {
  personal: {
    id: 'personal',
    label: 'Personal Development',
    shortLabel: 'Personal',
    cardBg: '#85D1A0',
    accentDark: '#3E8F5F'
  },
  home: {
    id: 'home',
    label: 'Home',
    shortLabel: 'Home',
    cardBg: '#A1C2AF',
    accentDark: '#527963'
  },
  development: {
    id: 'development',
    label: 'Development',
    shortLabel: 'Dev',
    cardBg: '#F4C49B',
    accentDark: '#B77844'
  },
  wellness: {
    id: 'wellness',
    label: 'Wellness',
    shortLabel: 'Wellness',
    cardBg: '#77C0A8',
    accentDark: '#397F68'
  }
};

export const CATEGORY_LIST: CategoryMeta[] = [
  CATEGORIES.personal,
  CATEGORIES.home,
  CATEGORIES.development,
  CATEGORIES.wellness
];

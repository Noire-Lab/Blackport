// import { LOCALE } from '@/types';

export const LOCALE = {
  EN: 'en',
  UK: 'uk',
} as const;
export const locales = [LOCALE.EN, LOCALE.UK] as const;
export const NEXT_LOCALE = 'NEXT_LOCALE' as const;
export const defaultLocale = LOCALE.EN;

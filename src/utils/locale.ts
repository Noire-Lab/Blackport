import { defaultLocale, locales, NEXT_LOCALE } from '@/const';
import { Locale } from '@/types';
import { cookies as nextCookies, headers as nextHeaders } from 'next/headers';

export function isSupportedLocale(
  locale: string | undefined | null,
): locale is Locale {
  'use client';
  if (typeof locale !== 'string') return false;
  return locales.includes(locale as Locale);
}

export const getLocale = async (
  receivedLocale?: Locale,
  requestLocale?: Locale,
) => {
  'use server';
  const cookies = await nextCookies();
  const headers = await nextHeaders();
  const acceptLanguageRaw = headers.get('accept-language');

  const acceptLanguage = acceptLanguageRaw
    ?.split(',')
    .map((lang) => lang.split(';')[0].trim().split('-')[0].toLowerCase())
    .find((lang) => isSupportedLocale(lang)) as Locale | undefined;

  const cookiesLocale = cookies.get(NEXT_LOCALE)?.value;
  const validCookiesLocale = isSupportedLocale(cookiesLocale)
    ? cookiesLocale
    : undefined;

  const candidate = (receivedLocale ||
    validCookiesLocale ||
    acceptLanguage ||
    requestLocale ||
    defaultLocale) as Locale;

  return isSupportedLocale(candidate) ? candidate : defaultLocale;
};

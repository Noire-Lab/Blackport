'use client';

import { NEXT_LOCALE } from '@/const';
import { Locale } from '@/types';
import { setCookie } from 'cookies-next';
// import { useRouter } from 'next/navigation';

export const useLocaleChange = () => {
  //  const router = useRouter()
  const change = (locale: Locale) => {
    setCookie(NEXT_LOCALE, locale);
    window.location.reload();
    // router.refresh()
  };

  return { change };
};

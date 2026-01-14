import { Locale } from '@/types';
import { getLocale } from '@/utils/locale';
import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(
  async ({ requestLocale, locale: receivedLocale }) => {
    const awaitedRequestLocale = (await requestLocale) as Locale;
    const locale = await getLocale(
      receivedLocale as Locale,
      awaitedRequestLocale,
    );

    return {
      locale,
      messages: (await import(`../../locales/${locale}.json`)).default,
    };
  },
);

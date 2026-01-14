import { Header } from '@/app/components/header';
import { getLocale } from '@/utils/locale';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Fragment } from 'react';
import { Footer } from './components/footer';
import { IntersectionObserverWrapper } from './components/observe';
import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const messages = await getMessages();

  return {
    title: messages.description,
    description: messages.description,
    keywords: [messages.title, messages.description],
  };
}

export default async function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
  }>,
) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="font-gotham antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <Fragment>{props.children}</Fragment>
          <Footer />
          <IntersectionObserverWrapper />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

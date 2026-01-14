'use client';
import React, { FC, useLayoutEffect, useState } from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useLocaleChange } from '@/hooks/locale.change';
import { Logo } from '@/app/components/logo';
import { Button } from './button';
import { useThemeStore } from '@/store';
import { LOCALE } from '@/const';

export const Header = () => {
  const { change } = useLocaleChange();
  const t = useTranslations();
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setOpen((o) => !o);
    document.documentElement.classList.toggle('overflow-hidden');
    const openIcon = document.getElementById('menu-open-icon');
    const closedIcon = document.getElementById('menu-closed-icon');

    if (openIcon) {
      openIcon.classList.toggle('hidden');
      openIcon.classList.toggle('opacity-0');
      openIcon.classList.toggle('opacity-100');
    }
    if (closedIcon) {
      closedIcon.classList.toggle('hidden');
      closedIcon.classList.toggle('opacity-100');
      closedIcon.classList.toggle('opacity-0');
    }
  };

  return (
    <div className="sticky top-0 z-[9999] bg-background1">
      <header className="z-[9999] mx-auto grid w-full max-w-[1264px] grid-cols-3 items-center justify-between px-4 py-3 max-lg:h-[80px] max-sm:flex">
        <button
          id="menu-button"
          type="button"
          onClick={handleToggle}
          className="cursor-pointer lg:hidden"
        >
          <svg
            id="menu-closed-icon"
            className="shrink-0 transition-all duration-500"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15 4.5H1V3.5H15V4.5Z"
              fill="currentcolor"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15 8.5H1V7.5H15V8.5Z"
              fill="currentcolor"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M15 12.5H1V11.5H15V12.5Z"
              fill="currentcolor"
            />
          </svg>
          <svg
            id="menu-open-icon"
            className="hidden shrink-0 transition-all duration-500"
            width="16"
            height="17"
            viewBox="0 0 16 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.2211 14.6374L2.32208 3.54249L3.10059 2.75L13.9996 13.8449L13.2211 14.6374Z"
              fill="currentcolor"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.5 8.5H8V8H8.5V8.5Z"
              fill="currentcolor"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M13.6775 3.65514L2.7785 14.75L2 13.9575L12.899 2.86265L13.6775 3.65514Z"
              fill="currentcolor"
            />
          </svg>
        </button>

        <div className="flex items-center gap-4 text-[14px] max-lg:hidden">
          <Link
            replace
            href="/"
            onClick={() => change(LOCALE.EN)}
            className={clsx(
              'cursor-pointer text-foreground',
              locale !== LOCALE.EN && 'text-foreground-muted',
            )}
          >
            English
          </Link>
          <div className="h-[18px] w-[2px] shrink-0 bg-foreground-muted"></div>
          <Link
            replace
            href="/"
            onClick={() => change(LOCALE.UK)}
            className={clsx(
              'cursor-pointer text-foreground',
              locale !== LOCALE.UK && 'text-foreground-muted',
            )}
          >
            Українська
          </Link>
        </div>

        <Logo className="shrink-0 place-self-center max-lg:h-[37px] max-lg:w-[110px]" />

        <div className="flex h-full items-center gap-x-3 place-self-end">
          <div className="flex gap-x-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18.3332 14.1002V16.6002C18.3341 16.8322 18.2866 17.062 18.1936 17.2746C18.1006 17.4873 17.9643 17.6782 17.7933 17.835C17.6222 17.9919 17.4203 18.1114 17.2005 18.1858C16.9806 18.2601 16.7477 18.2877 16.5165 18.2668C13.9522 17.9882 11.489 17.1119 9.32486 15.7085C7.31139 14.429 5.60431 12.722 4.32486 10.7085C2.91651 8.5345 2.04007 6.05932 1.76653 3.4835C1.7457 3.25305 1.77309 3.0208 1.84695 2.80152C1.9208 2.58224 2.03951 2.38074 2.1955 2.20985C2.3515 2.03896 2.54137 1.90242 2.75302 1.80893C2.96468 1.71544 3.19348 1.66705 3.42486 1.66683H5.92486C6.32928 1.66285 6.72136 1.80606 7.028 2.06977C7.33464 2.33348 7.53493 2.6997 7.59153 3.10016C7.69705 3.90022 7.89274 4.68577 8.17486 5.44183C8.28698 5.7401 8.31125 6.06426 8.24478 6.3759C8.17832 6.68753 8.02392 6.97359 7.79986 7.20016L6.74153 8.2585C7.92783 10.3448 9.65524 12.0722 11.7415 13.2585L12.7999 12.2002C13.0264 11.9761 13.3125 11.8217 13.6241 11.7552C13.9358 11.6888 14.2599 11.713 14.5582 11.8252C15.3143 12.1073 16.0998 12.303 16.8999 12.4085C17.3047 12.4656 17.6744 12.6695 17.9386 12.9814C18.2029 13.2933 18.3433 13.6915 18.3332 14.1002Z"
                stroke="#CC262B"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <Link
              href="tel:+38(067) 777-77-77"
              className="font-gotham text-[14px] tracking-[2%] text-red2"
            >
              +38(067) 777-77-77
            </Link>
          </div>
          <ThemeSwitcher className="max-lg:hidden" />
        </div>
      </header>

      <nav className="min-h-[50px] px-4 max-lg:hidden">
        <ul className="flex items-center justify-center gap-12 py-3 text-[14px] font-light tracking-[2%] text-foreground">
          <li>
            <Link href="#home">{t('nav.home')}</Link>
          </li>
          <li>
            <Link href="#services">{t('nav.services')}</Link>
          </li>
          <li>
            <Link href="#about">{t('nav.about')}</Link>
          </li>
          <li>
            <Link href="#reviews">{t('nav.reviews')}</Link>
          </li>
          <li>
            <Link href="#contacts">{t('nav.contacts')}</Link>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="fixed inset-0 top-20 z-[9999] flex h-[calc(100dvh-80px)] w-screen flex-col gap-10 bg-background2 px-4 py-20 dark:bg-[linear-gradient(180deg,#101010_0%,#2b2b2b_100%)]">
          <ul className="flex flex-col items-center justify-center gap-5 font-light tracking-[2%]">
            <li className="h-[35px]">
              <Link href="#home" onClick={handleToggle}>
                {t('nav.home')}
              </Link>
            </li>
            <li className="h-[35px]">
              <Link href="#services" onClick={handleToggle}>
                {t('nav.services')}
              </Link>
            </li>
            <li className="h-[35px]">
              <Link href="#about" onClick={handleToggle}>
                {t('nav.about')}
              </Link>
            </li>
            <li className="h-[35px]">
              <Link href="#reviews" onClick={handleToggle}>
                {t('nav.reviews')}
              </Link>
            </li>
            <li className="h-[35px]">
              <Link href="#contacts" onClick={handleToggle}>
                {t('nav.contacts')}
              </Link>
            </li>
          </ul>

          <Button
            href="#contacts"
            className="mx-auto max-lg:text-[14px]"
            onClick={handleToggle}
          >
            {t('orderCall')}
          </Button>

          <div className="flex items-center justify-center gap-4 text-[14px] font-light tracking-[2%]">
            <Link
              replace
              href="/"
              onClick={() => change(LOCALE.EN)}
              className={clsx(
                'text-foreground',
                locale !== LOCALE.EN && 'text-foreground-muted',
              )}
            >
              English
            </Link>
            <div className="h-[18px] w-[2px] shrink-0 bg-foreground-muted"></div>
            <Link
              replace
              href="/"
              onClick={() => change(LOCALE.UK)}
              className={clsx(
                'cursor-pointer text-foreground',
                locale !== LOCALE.UK && 'text-foreground-muted',
              )}
            >
              Українська
            </Link>
          </div>

          <ThemeSwitcher />
        </div>
      )}
    </div>
  );
};

const ThemeSwitcher: FC<{ className?: string }> = ({ className }) => {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  useLayoutEffect(() => {
    const storedTheme = localStorage.getItem('theme') as
      | 'dark'
      | 'light'
      | null;
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;

    setTheme(storedTheme || (prefersDark ? 'dark' : 'light'));
  }, []);

  useLayoutEffect(() => {
    if (theme) {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      localStorage.setItem('theme', theme);
    }
  }, [theme]);

  return (
    <div
      className={clsx(
        'mx-auto flex h-[38px] w-[82px] items-center justify-center gap-[12px]',
        className,
      )}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        onClick={() => setTheme('dark')}
        className={clsx(
          'cursor-pointer',
          theme === 'dark' && 'text-foreground',
          theme === 'light' && 'text-[#AAAAAA]',
        )}
      >
        <path
          d="M11.0007 20.1666C16.0634 20.1666 20.1673 16.0627 20.1673 10.9999C20.1673 10.5755 19.5312 10.5049 19.3121 10.8688C18.8448 11.6428 18.2075 12.3003 17.4485 12.7915C16.6895 13.2827 15.8286 13.5948 14.9312 13.704C14.0337 13.8132 13.1231 13.7168 12.2684 13.422C11.4138 13.1272 10.6374 12.6418 9.99808 12.0025C9.35879 11.3632 8.87336 10.5868 8.57856 9.73212C8.28377 8.87744 8.18734 7.96688 8.29657 7.06941C8.40581 6.17193 8.71785 5.31109 9.20906 4.55207C9.70026 3.79306 10.3578 3.15578 11.1317 2.6885C11.4957 2.4685 11.4251 1.83325 11.0007 1.83325C5.9379 1.83325 1.83398 5.93717 1.83398 10.9999C1.83398 16.0627 5.9379 20.1666 11.0007 20.1666Z"
          fill="currentColor"
        />
      </svg>

      <svg
        className={clsx(
          theme === 'dark' && 'text-[#5D5D5D]',
          theme === 'light' && 'text-[#AAAAAA]',
        )}
        width="1"
        height="22"
        viewBox="0 0 1 22"
        fill="none"
      >
        <rect x="0.5" width="1" height="22" fill="currentcolor" />
      </svg>

      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        onClick={() => setTheme('light')}
        className={clsx(
          'cursor-pointer',
          theme === 'light' && 'text-foreground',
          theme === 'dark' && 'text-[#5D5D5D]',
        )}
      >
        <g clipPath="url(#clip0_414_2922)">
          <path
            d="M17 11C17 12.5913 16.3679 14.1174 15.2426 15.2426C14.1174 16.3679 12.5913 17 11 17C9.4087 17 7.88258 16.3679 6.75736 15.2426C5.63214 14.1174 5 12.5913 5 11C5 9.4087 5.63214 7.88258 6.75736 6.75736C7.88258 5.63214 9.4087 5 11 5C12.5913 5 14.1174 5.63214 15.2426 6.75736C16.3679 7.88258 17 9.4087 17 11Z"
            fill="currentColor"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11 0.25C11.1989 0.25 11.3897 0.329018 11.5303 0.46967C11.671 0.610322 11.75 0.801088 11.75 1V2C11.75 2.19891 11.671 2.38968 11.5303 2.53033C11.3897 2.67098 11.1989 2.75 11 2.75C10.8011 2.75 10.6103 2.67098 10.4697 2.53033C10.329 2.38968 10.25 2.19891 10.25 2V1C10.25 0.801088 10.329 0.610322 10.4697 0.46967C10.6103 0.329018 10.8011 0.25 11 0.25ZM3.399 3.399C3.53963 3.25855 3.73025 3.17966 3.929 3.17966C4.12775 3.17966 4.31837 3.25855 4.459 3.399L4.852 3.791C4.98869 3.93239 5.06437 4.1218 5.06276 4.31845C5.06114 4.5151 4.98235 4.70325 4.84336 4.84237C4.70437 4.98149 4.5163 5.06046 4.31965 5.06226C4.123 5.06406 3.93352 4.98855 3.792 4.852L3.399 4.459C3.25855 4.31837 3.17966 4.12775 3.17966 3.929C3.17966 3.73025 3.25855 3.53963 3.399 3.399ZM18.601 3.399C18.7414 3.53963 18.8203 3.73025 18.8203 3.929C18.8203 4.12775 18.7414 4.31837 18.601 4.459L18.208 4.852C18.0658 4.98448 17.8778 5.0566 17.6835 5.05317C17.4892 5.04975 17.3038 4.97104 17.1664 4.83362C17.029 4.69621 16.9503 4.51082 16.9468 4.31652C16.9434 4.12222 17.0155 3.93417 17.148 3.792L17.541 3.399C17.6816 3.25855 17.8722 3.17966 18.071 3.17966C18.2698 3.17966 18.4604 3.25855 18.601 3.399ZM0.25 11C0.25 10.8011 0.329018 10.6103 0.46967 10.4697C0.610322 10.329 0.801088 10.25 1 10.25H2C2.19891 10.25 2.38968 10.329 2.53033 10.4697C2.67098 10.6103 2.75 10.8011 2.75 11C2.75 11.1989 2.67098 11.3897 2.53033 11.5303C2.38968 11.671 2.19891 11.75 2 11.75H1C0.801088 11.75 0.610322 11.671 0.46967 11.5303C0.329018 11.3897 0.25 11.1989 0.25 11ZM19.25 11C19.25 10.8011 19.329 10.6103 19.4697 10.4697C19.6103 10.329 19.8011 10.25 20 10.25H21C21.1989 10.25 21.3897 10.329 21.5303 10.4697C21.671 10.6103 21.75 10.8011 21.75 11C21.75 11.1989 21.671 11.3897 21.5303 11.5303C21.3897 11.671 21.1989 11.75 21 11.75H20C19.8011 11.75 19.6103 11.671 19.4697 11.5303C19.329 11.3897 19.25 11.1989 19.25 11ZM17.148 17.148C17.2886 17.0076 17.4792 16.9287 17.678 16.9287C17.8768 16.9287 18.0674 17.0076 18.208 17.148L18.601 17.541C18.6747 17.6097 18.7338 17.6925 18.7748 17.7845C18.8158 17.8765 18.8378 17.9758 18.8396 18.0765C18.8414 18.1772 18.8228 18.2772 18.7851 18.3706C18.7474 18.464 18.6913 18.5488 18.62 18.62C18.5488 18.6913 18.464 18.7474 18.3706 18.7851C18.2772 18.8228 18.1772 18.8414 18.0765 18.8396C17.9758 18.8378 17.8765 18.8158 17.7845 18.7748C17.6925 18.7338 17.6097 18.6747 17.541 18.601L17.148 18.208C17.0076 18.0674 16.9287 17.8768 16.9287 17.678C16.9287 17.4792 17.0076 17.2886 17.148 17.148ZM4.852 17.148C4.99245 17.2886 5.07134 17.4792 5.07134 17.678C5.07134 17.8768 4.99245 18.0674 4.852 18.208L4.459 18.601C4.39034 18.6747 4.30754 18.7338 4.21554 18.7748C4.12354 18.8158 4.02423 18.8378 3.92352 18.8396C3.82282 18.8414 3.72279 18.8228 3.6294 18.7851C3.53601 18.7474 3.45118 18.6913 3.37996 18.62C3.30874 18.5488 3.2526 18.464 3.21488 18.3706C3.17716 18.2772 3.15863 18.1772 3.16041 18.0765C3.16219 17.9758 3.18423 17.8765 3.22522 17.7845C3.26621 17.6925 3.32531 17.6097 3.399 17.541L3.791 17.148C3.86065 17.0783 3.94335 17.023 4.03438 16.9853C4.1254 16.9476 4.22297 16.9282 4.3215 16.9282C4.42003 16.9282 4.5176 16.9476 4.60862 16.9853C4.69965 17.023 4.78235 17.0783 4.852 17.148ZM11 19.25C11.1989 19.25 11.3897 19.329 11.5303 19.4697C11.671 19.6103 11.75 19.8011 11.75 20V21C11.75 21.1989 11.671 21.3897 11.5303 21.5303C11.3897 21.671 11.1989 21.75 11 21.75C10.8011 21.75 10.6103 21.671 10.4697 21.5303C10.329 21.3897 10.25 21.1989 10.25 21V20C10.25 19.8011 10.329 19.6103 10.4697 19.4697C10.6103 19.329 10.8011 19.25 11 19.25Z"
            fill="currentColor"
          />
        </g>
        <defs>
          <clipPath id="clip0_414_2922">
            <rect width="22" height="22" fill="currentColor" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
};

'use client';
import React, { useEffect, useMemo, useRef } from 'react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatedText } from './animated-text';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export const ServicesSection = () => {
  const t = useTranslations();
  const locale = useLocale();

  const src = useMemo(
    () => [
      {
        image: '/images/pic_1.webp',
        title: <AnimatedText text={t('services.groupedCargo.title')} />,
        paragraph: t('services.groupedCargo.description'),
      },
      {
        image: '/images/pic_2.webp',
        title: <AnimatedText text={t('services.storage.title')} />,
        paragraph: t('services.storage.description'),
      },
      {
        image: '/images/pic_3.webp',
        title: <AnimatedText text={t('services.roadTransport.title')} />,
        paragraph: t('services.roadTransport.description'),
      },
      {
        image: '/images/pic_4.webp',
        title: <AnimatedText text={t('services.seaRailAir.title')} />,
        paragraph: t('services.seaRailAir.description'),
      },
      {
        image: '/images/pic_5.webp',
        title: <AnimatedText text={t('services.customs.title')} />,
        paragraph: t('services.customs.description'),
      },
      {
        image: '/images/pic_6.webp',
        title: <AnimatedText text={t('services.consulting.title')} />,
        paragraph: t('services.consulting.description'),
      },
    ],
    [locale],
  );

  const sectionsRef = useRef([]);

  useEffect(() => {
    const getRatio = (el: any) =>
      window.innerHeight / (window.innerHeight + el.offsetHeight);

    sectionsRef.current.forEach((section: any, i) => {
      const bg = section.querySelector('.bg');

      gsap.fromTo(
        bg,
        {
          backgroundPosition: () =>
            i ? `50% ${-window.innerHeight * getRatio(section)}px` : '50% 0px',
        },
        {
          backgroundPosition: () =>
            `50% ${window.innerHeight * (1 - getRatio(section))}px`,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: () => (i ? 'top bottom' : 'top top'),
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="max-sm:hidden">
      {src.map((item, index) => (
        <section
          key={index}
          ref={(el) => ((sectionsRef.current[index] as any) = el) as any}
          className={clsx(
            'relative flex h-screen items-center justify-center overflow-hidden',
            index % 2 !== 0 && 'justify-end',
          )}
        >
          <div
            className="bg absolute top-0 left-0 z-[-1] h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
          ></div>
          <div
            className={clsx(
              'z-10 mx-auto flex h-full w-full max-w-[1264px] flex-col justify-end px-4 max-sm:min-h-[500px] max-sm:py-6 sm:justify-center',
              index % 2 !== 0 && 'items-end',
            )}
          >
            <div
              className={clsx(
                'flex flex-col gap-y-4 text-background3 max-sm:gap-2 max-sm:text-white',
                index % 2 !== 0 && 'items-end text-right',
              )}
            >
              <h3
                className={clsx(
                  'max-w-[390px] font-cormorant text-[40px] leading-[32px] font-semibold tracking-[2%] max-sm:text-[32px] max-sm:leading-[24px]',
                )}
              >
                {item.title}
              </h3>
              <div
                className={clsx(
                  'max-w-[480px] text-[20px] leading-[120%] font-light tracking-[2%]',
                )}
              >
                <AnimatedText variant="secondary" text={item.paragraph} />
              </div>
              <Link
                href="#contacts"
                className="flex h-[48px] items-center gap-2"
              >
                <span className="tracking-[2%]">{t('connectButton')}</span>
                <img
                  className="max-sm:hidden"
                  src="/svg/arrow.svg"
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  alt="arrow"
                />
                <img
                  className="sm:hidden"
                  src="/svg/arrow.white.svg"
                  width={24}
                  height={24}
                  loading="lazy"
                  decoding="async"
                  alt="arrow"
                />
              </Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

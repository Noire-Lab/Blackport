'use client';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import Link from 'next/link';
import { FC, useLayoutEffect, useRef } from 'react';
import { AnimatedText } from './animated-text';

gsap.registerPlugin(ScrollTrigger);

export const ServiceItem: FC<{
  title: React.ReactNode;
  paragraph: React.ReactNode;
  button: string;
  image: string;
  classNameAlign?: string;
  className?: string;
  classNameTextBlock: string;
}> = ({
  title,
  paragraph,
  button,
  image,
  className,
  classNameAlign,
  classNameTextBlock,
}) => {
  const bgRefLarge = useRef<HTMLDivElement>(null);
  const bgRefMobile = useRef<HTMLDivElement>(null);

  const parts = image.split('.webp');
  const newStr = `${parts[0]}.mobile.png${parts[1] || ''}`;
  const largeIMG = `${parts[0]}.large.webp${parts[1] || ''}`;

  useLayoutEffect(() => {
    if (!bgRefMobile.current) return;

    const animation = gsap.fromTo(
      bgRefMobile.current,
      { y: 50 },
      {
        y: -50, // Изменено направление для более естественного параллакса
        ease: 'none',
        scrollTrigger: {
          trigger: bgRefMobile.current,
          scrub: 0.5, // Уменьшите значение для более плавного эффекта
          start: 'top bottom',
          end: 'bottom top',
          markers: false, // Убедитесь, что маркеры отключены в продакшене
        },
      },
    );

    return () => {
      animation.kill(); // Очистка анимации при размонтировании
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <li
      className={clsx(
        'relative z-0 h-[1080px] min-w-full items-center justify-center overflow-hidden max-sm:h-[500px] min-[2560px]:h-[1080px]',
        className,
      )}
    >
      <div
        className={clsx(
          'z-10 mx-auto flex h-full w-full max-w-[1264px] flex-col justify-end px-4 max-sm:min-h-[500px] max-sm:py-6 sm:justify-center',
          classNameAlign,
        )}
      >
        <div
          className={clsx(
            'flex flex-col gap-y-4 text-background3 max-sm:gap-2 max-sm:text-white',
            classNameAlign,
            classNameTextBlock,
          )}
        >
          <h3
            className={clsx(
              'max-w-[270px] font-cormorant text-[40px] leading-[32px] font-semibold tracking-[2%] max-sm:text-[32px] max-sm:leading-[24px]',
              classNameAlign,
            )}
          >
            {title}
          </h3>
          <div
            className={clsx(
              'text-[20px] leading-[120%] font-light tracking-[2%]',
              classNameAlign,
            )}
          >
            <AnimatedText variant="secondary" text={paragraph} />
          </div>
          <Link href="#contacts" className="flex h-[48px] items-center gap-2">
            <span className="tracking-[2%]">{button}</span>
            <Image
              className="max-sm:hidden"
              src="/svg/arrow.svg"
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
              alt="arrow"
            />
            <Image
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

      <div
        className="absolute inset-0 -z-10 hidden overflow-visible sm:block"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <img
          src={largeIMG}
          className="min-h-full w-full object-cover"
          loading="eager"
        />
      </div>

      <div
        ref={bgRefMobile}
        className="absolute top-1/2 -z-10 min-h-full min-w-full -translate-y-1/2 will-change-transform sm:hidden"
      >
        <Image
          src={newStr}
          className="min-h-[500px] object-cover max-sm:w-full"
          width={360}
          height={500}
          loading="eager"
          decoding="async"
          alt="background"
        />
      </div>
    </li>
  );
};

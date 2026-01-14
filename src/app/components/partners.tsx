'use client';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Partners = () => {
  const logoRefs = useRef<HTMLLIElement[]>([]);

  useEffect(() => {
    logoRefs.current.forEach((el, index) => {
      if (!el) return;

      gsap.fromTo(
        el,
        { y: '100%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
          },
          delay: index * 0.2,
        }
      );
    });
  }, []);

  const partners = [
    { image: '/images/limo.webp', alt: 'Limo' },
    { image: '/images/lukas.webp', alt: 'Lukas' },
    { image: '/images/rich.webp', alt: 'Rich' },
    { image: '/images/sandora.webp', alt: 'Sandora' },
    { image: '/images/barilla.webp', alt: 'Barilla' },
    {
      image: '/images/dyson.webp',
      darkImage: '/images/dyson.dark.webp',
      alt: 'Dyson',
    },
  ];

  return (
    <ul className="flex flex-wrap items-center justify-center gap-10 max-sm:gap-4">
      {partners.map((partner, index) => (
        <li
          key={index}
          ref={(el) => {
            if (el) logoRefs.current[index] = el;
          }}
        >
          {partner.darkImage ? (
            <>
              <img
                src={partner.image}
                className="min-w-[80px] overflow-visible object-contain dark:hidden"
                width={100}
                height={50}
                loading="lazy"
                decoding="async"
                alt={partner.alt}
              />
              <img
                src={partner.darkImage}
                className="min-w-[80px] overflow-visible object-contain not-dark:hidden"
                width={100}
                height={50}
                loading="lazy"
                decoding="async"
                alt={partner.alt}
              />
            </>
          ) : (
            <img
              src={partner.image}
              className="min-w-[80px] overflow-visible object-contain"
              width={100}
              height={50}
              loading="lazy"
              decoding="async"
              alt={partner.alt}
            />
          )}
        </li>
      ))}
    </ul>
  );
};

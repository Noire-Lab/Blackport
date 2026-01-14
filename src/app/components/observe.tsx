'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { Observer, ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, Observer);


export const useIntersectionObserver = () => {
  useEffect(() => {
    const options: IntersectionObserverInit = {
      threshold: 0.2,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target as HTMLElement;

        if (target.classList.contains('box')) {
          gsap.to(target, {
            duration: 1.5,
            ease: 'power2.out',
            y: 0,
            opacity: 1,
          });
        } else {
          target.classList.add('open');
        }

        observer.unobserve(target);
      });
    }, options);

    const elements = document.querySelectorAll<HTMLElement>(
      '.animated-appear, .animated-appear-left, .animated-appear-right, .box',
    );

    elements.forEach((el) => {
      if (el.classList.contains('box')) {
        gsap.set(el, {
          y: 100,
          opacity: 0,
        });
      }
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    gsap.utils.toArray('.animFromBottom').forEach((img: any) => {
      gsap.fromTo(
        img,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        },
      );
    });
  }, []);
};

export const useRemoveHash = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const removeHash = () => {
      if (window.location.hash) {
        window.scrollTo(0, 0);
        history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search,
        );
      }
    };

    removeHash();
    window.addEventListener('hashchange', removeHash);

    return () => window.removeEventListener('hashchange', removeHash);
  }, []);
};

export const IntersectionObserverWrapper = () => {
  useIntersectionObserver();
  useRemoveHash();

  return null;
};

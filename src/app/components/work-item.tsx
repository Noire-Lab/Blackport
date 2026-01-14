'use client'
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { FC, useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export const WorkItem: FC<{
  number: React.ReactNode;
  paragraph: React.ReactNode;
  title: React.ReactNode;
  className: string;
  index: number;
}> = ({ number, paragraph, title, className, index }) => {
  const numberRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (numberRef.current && contentRef.current) {
      const timeline = gsap.timeline({
        delay: index * 0.1,
        scrollTrigger: {
          trigger: numberRef.current,
          start: 'top 95%',
        },
      });

      timeline
        .fromTo(
          numberRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.2,
            ease: 'power2.out',
          }
        )
        .fromTo(
          contentRef.current,
          { opacity: 0, x: -5 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power2.out',
          },
        );
    }
  }, [index]);

  return (
    <li
      className={clsx(
        'flex gap-x-4 px-3 py-2 md:mr-[32px] md:min-h-[110px]',
        className,
      )}
    >
      <div ref={numberRef} className="max-md:opacity-0"> 
        {number}
      </div>

      <div ref={contentRef} className="max-md:opacity-0 flex flex-col gap-2">
        <h3 className="font-cormorant text-[24px] leading-[24px] font-medium tracking-[2%]">
          {title}
        </h3>
        <div className="leading-[110%] font-light tracking-[2%]">{paragraph}</div>
      </div>
      <div className="ml-auto h-full w-[2px] shrink-0 bg-foreground-muted3 dark:bg-background4"></div>
    </li>
  );
};
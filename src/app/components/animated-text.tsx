'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, ReactNode, isValidElement } from 'react';

gsap.registerPlugin(ScrollTrigger);

type AnimatedTextProps = {
  text: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
  stagger?: number;
};

export const AnimatedText = ({
  text,
  className,
  variant = 'primary',
  stagger,
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const letters = textRef.current.querySelectorAll('.letter');

      if (variant === 'primary') {
        gsap.set(letters, { y: '100%', opacity: 0 });

        ScrollTrigger.create({
          trigger: textRef.current,
          start: 'top 95%',
          onEnter: () => {
            gsap.to(letters, {
              y: '0%',
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
              stagger: stagger ?? 0.05,
              clearProps: 'transform',
            });
          },
          once: true,
        });
      }

      if (variant === 'secondary') {
        gsap.set(letters, { opacity: 0 });

        ScrollTrigger.create({
          trigger: textRef.current,
          start: 'top 95%',
          onEnter: () => {
            gsap.to(letters, {
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
              stagger: stagger ?? 0.03,
              clearProps: 'transform',
            });
          },
          once: true,
        });
      }

      if (variant === 'tertiary') {
        gsap.set(letters, { scale: 0.8, opacity: 0 });

        ScrollTrigger.create({
          trigger: textRef.current,
          start: 'top 95%',
          onEnter: () => {
            gsap.to(letters, {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: 'back.out(1.7)',
              stagger: 0.04,
              clearProps: 'transform',
            });
          },
          once: true,
        });
      }
    }
  }, [variant]);

  const renderWords = (content: ReactNode): ReactNode[] => {
    if (typeof content === 'string') {
      return content.split(' ').map((word, i) => (
        <span
          key={i}
          className="letter inline-block"
          style={{ display: 'inline-block' }}
        >
          {word + ' '}
        </span>
      ));
    }

    if (Array.isArray(content)) {
      return content.flatMap((node, i) => renderWords(node));
    }

    if (isValidElement(content)) {
      return [
        <span
          key="node"
          className="letter inline-block"
          style={{ display: 'inline-block' }}
        >
          {content}
        </span>,
      ];
    }

    return [];
  };

  return (
    <div
      ref={textRef}
      className={`inline-block overflow-hidden whitespace-pre-wrap ${className || ''}`}
    >
      {renderWords(text)}
    </div>
  );
};

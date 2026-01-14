import clsx from 'clsx';
import { FC } from 'react';

export const AdvantagesItem: FC<{
  title: React.ReactNode;
  paragraph: React.ReactNode;
  line?: boolean;
  className?: string;
}> = ({ title, paragraph, line = true, className }) => {
  return (
    <div
      className={clsx(
        'flex gap-[20px] max-sm:flex-col lg:max-h-[142px]',
        className,
      )}
    >
      <li className="flex min-w-[324px] flex-col gap-2">
        <h3 className="font-cormorant text-[24px] leading-[100%] font-semibold tracking-[2%] max-sm:leading-[24px]">
          {title}
        </h3>
        <p className="leading-[100%] font-light tracking-[2%]">{paragraph}</p>
      </li>

      {line && (
        <>
          <div className="min-h-full w-[2px] shrink-0 bg-foreground-muted4 max-sm:hidden dark:bg-background4"></div>

          <div className="min-h-[2px] min-w-full shrink-0 bg-foreground-muted4 sm:hidden dark:bg-background4"></div>
        </>
      )}
    </div>
  );
};

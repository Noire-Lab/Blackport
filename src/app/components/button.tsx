import Link from 'next/link';
import clsx from 'clsx';
import React, { CSSProperties, FC, PropsWithChildren } from 'react';

type CurrentElement = React.DetailedHTMLProps<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  HTMLAnchorElement
>;

export const Button: FC<
  PropsWithChildren<{
    href: CurrentElement['href'];
    className?: CurrentElement['className'];
    classNameSVG?: string;
    onClick?: CurrentElement['onClick'];
  }>
> = ({
  children,
  className,
  onClick,
  href,
  classNameSVG
}) => {
  return (
    <Link
      href={href ?? ''}
      className={clsx(
        'flex h-[48px] w-max cursor-pointer items-center gap-2 px-6 py-3 hover:opacity-75 duration-150',
        className,
      )}
      onClick={onClick}
    >
      <span className="tracking-[2%] text-foreground font-normal">{children}</span>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={classNameSVG}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.6166 6.7393C13.7388 6.6375 13.8964 6.58841 14.0549 6.60281C14.2133 6.61721 14.3595 6.69393 14.4614 6.8161L18.461 11.6161C18.5136 11.6763 18.5537 11.7465 18.5789 11.8224C18.6041 11.8983 18.6138 11.9786 18.6075 12.0583C18.6012 12.1381 18.5791 12.2158 18.5423 12.2868C18.5055 12.3579 18.4549 12.4209 18.3935 12.4721C18.332 12.5233 18.2609 12.5617 18.1844 12.5851C18.1079 12.6084 18.0275 12.6162 17.9479 12.608C17.8683 12.5998 17.7912 12.5758 17.721 12.5373C17.6508 12.4989 17.5891 12.4468 17.5394 12.3841L13.5398 7.5841C13.438 7.46187 13.3889 7.30422 13.4033 7.1458C13.4177 6.98738 13.4944 6.84117 13.6166 6.7393Z"
          fill="currentcolor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.6166 17.2608C13.4944 17.1589 13.4177 17.0127 13.4033 16.8543C13.3889 16.6959 13.438 16.5382 13.5398 16.416L17.5394 11.616C17.5891 11.5533 17.6508 11.5012 17.721 11.4628C17.7912 11.4243 17.8683 11.4003 17.9479 11.3921C18.0275 11.3839 18.1079 11.3917 18.1844 11.415C18.2609 11.4384 18.332 11.4768 18.3935 11.528C18.4549 11.5792 18.5055 11.6422 18.5423 11.7133C18.5791 11.7843 18.6012 11.862 18.6075 11.9418C18.6138 12.0215 18.6041 12.1017 18.5789 12.1777C18.5537 12.2536 18.5136 12.3238 18.461 12.384L14.4614 17.184C14.3595 17.3061 14.2133 17.3829 14.0549 17.3973C13.8964 17.4117 13.7388 17.3626 13.6166 17.2608Z"
          fill="currentcolor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 11.9999C18 12.159 17.9368 12.3116 17.8243 12.4242C17.7117 12.5367 17.5591 12.5999 17.4 12.5999L6 12.5999C5.84087 12.5999 5.68826 12.5367 5.57574 12.4242C5.46321 12.3116 5.4 12.159 5.4 11.9999C5.4 11.8408 5.46321 11.6882 5.57574 11.5756C5.68826 11.4631 5.84087 11.3999 6 11.3999L17.4 11.3999C17.5591 11.3999 17.7117 11.4631 17.8243 11.5756C17.9368 11.6882 18 11.8408 18 11.9999Z"
          fill="currentcolor"
        />
      </svg>
    </Link>
  );
};

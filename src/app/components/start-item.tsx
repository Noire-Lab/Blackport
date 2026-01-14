import React, { FC } from 'react';

export const StartItem: FC<{ title: React.ReactNode }> = ({ title }) => {
  return (
    <li className="flex max-w-[300px] items-center gap-4">
      <svg
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className='shrink-0 lg:w-[32px] lg:h-[32px]'
      >
        <path
          d="M14.133 20.6773L22.661 12.1493L21.7183 11.2053L14.133 18.7893L10.333 14.9893L9.38901 15.9333L14.133 20.6773ZM5.33301 26.6666V5.33325H26.6663V26.6666H5.33301ZM6.66634 25.3333H25.333V6.66659H6.66634V25.3333Z"
          fill="currentcolor"
        />
      </svg>
      <div className="max-sm:text-[14px] tracking-[2%] leading-[100%]">{title}</div>
    </li>
  );
};

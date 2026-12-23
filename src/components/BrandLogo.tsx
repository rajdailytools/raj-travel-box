import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'compact';
  onDark?: boolean;
  className?: string;
}

export function BrandLogo({ variant = 'full', onDark = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={variant === 'compact' ? 32 : 36}
        height={variant === 'compact' ? 32 : 36}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="rtb-globe-grad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="52%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#0369A1" />
          </linearGradient>
          <linearGradient id="rtb-lime-swoosh" x1="8" y1="42" x2="58" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#84CC16" />
            <stop offset="55%" stopColor="#A3E635" />
            <stop offset="100%" stopColor="#D9F99D" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill="url(#rtb-globe-grad)" stroke={onDark ? 'rgba(255,255,255,0.65)' : '#FFFFFF'} strokeWidth="3" />
        {/* Globe grid lines */}
        <ellipse cx="32" cy="32" rx="12" ry="22" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
        <path d="M10 32H54" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
        <path d="M14 21C22 24 42 24 50 21" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
        <path d="M14 43C22 40 42 40 50 43" stroke="rgba(255,255,255,0.45)" strokeWidth="1.8" />
        {/* Fresh lime flight swoosh */}
        <path
          d="M11 40C20 50 42 48 53 23"
          stroke="url(#rtb-lime-swoosh)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Crisp white & lime airplane */}
        <path
          d="M49 14L31 24L24 21L21 23L27 28L23 34L26 35L32 30L42 36L45 34L39 26L52 17C53 16 52 13 49 14Z"
          fill="#FFFFFF"
        />
      </svg>

      {variant === 'full' && (
        <span className="text-[17px] sm:text-[21px] font-extrabold tracking-tight leading-none">
          <span className={onDark ? 'text-white' : 'text-[#0369A1] dark:text-white'}>Raj</span>
          <span className={onDark ? 'text-[#A3E635]' : 'text-[#0284C7] dark:text-[#67E8F9]'}>Travel</span>
          <span className={onDark ? 'text-[#BEF264]' : 'text-[#65A30D] dark:text-[#A3E635]'}>Box</span>
        </span>
      )}
    </span>
  );
}

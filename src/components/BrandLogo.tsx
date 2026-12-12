import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'compact';
  className?: string;
}

export function BrandLogo({ variant = 'full', className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={variant === 'compact' ? 34 : 36}
        height={variant === 'compact' ? 34 : 36}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0"
      >
        <defs>
          <linearGradient id="rtb-logo-ocean" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B7285" />
            <stop offset="100%" stopColor="#14A3A8" />
          </linearGradient>
          <linearGradient id="rtb-logo-sunset" x1="36" y1="10" x2="54" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5C96A" />
            <stop offset="100%" stopColor="#F28C45" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#rtb-logo-ocean)" />
        {/* Modern Globe */}
        <circle cx="29" cy="35" r="16.5" stroke="#FFFFFF" strokeWidth="2.3" strokeOpacity="0.94" />
        <ellipse cx="29" cy="35" rx="8.2" ry="16.5" stroke="#FFFFFF" strokeWidth="1.9" strokeOpacity="0.65" />
        <path d="M13 35H45" stroke="#FFFFFF" strokeWidth="1.9" strokeOpacity="0.65" />
        <path d="M15.5 26.8C20.8 28.8 37.2 28.8 42.5 26.8" stroke="#FFFFFF" strokeWidth="1.7" strokeOpacity="0.55" />
        <path d="M15.5 43.2C20.8 41.2 37.2 41.2 42.5 43.2" stroke="#FFFFFF" strokeWidth="1.7" strokeOpacity="0.55" />
        {/* Flight Route Arc */}
        <path
          d="M14 20.5C20.5 13 30 11.2 37 13.8"
          stroke="#F5C96A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="2.5 3.2"
        />
        {/* Subtle Plane Arrowhead on Route */}
        <path d="M24 14.3L28.5 13.2L25.8 17.1L25.4 15.1L24 14.3Z" fill="#F5C96A" />
        {/* Stylish Location Pin */}
        <path
          d="M44.5 11.5C40.1 11.5 36.5 15.1 36.5 19.5C36.5 25 44.5 32.5 44.5 32.5C44.5 32.5 52.5 25 52.5 19.5C52.5 15.1 48.9 11.5 44.5 11.5Z"
          fill="url(#rtb-logo-sunset)"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <circle cx="44.5" cy="19.5" r="2.8" fill="#0B1924" />
      </svg>

      {variant === 'full' && (
        <span className="text-base sm:text-[19px] font-extrabold tracking-tight leading-none">
          <span className="text-[#172C3A] dark:text-white">Raj</span>
          <span className="bg-gradient-to-r from-[#0B7285] to-[#14A3A8] dark:from-[#29C2C6] dark:to-[#5EEAD4] bg-clip-text text-transparent">
            Travel
          </span>
          <span className="text-[#172C3A] dark:text-white">Box</span>
        </span>
      )}
    </span>
  );
}

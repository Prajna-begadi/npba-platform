'use client';

import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 40 }: LogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }}>
      {!imgFailed ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/logo.png"
          alt="NPBA Logo"
          className="w-full h-full object-contain relative z-10"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <>
          {/* Background radial glow */}
          <div className="absolute inset-0 bg-red-600/20 blur-md rounded-full" />
          
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full relative z-10 filter drop-shadow-[0_2px_8px_rgba(220,38,38,0.5)]"
          >
            {/* Outer Ring */}
            <circle cx="50" cy="50" r="45" stroke="url(#logo-gold-grad)" strokeWidth="3" strokeDasharray="6 3" className="animate-[spin_40s_linear_infinite]" />
            <circle cx="50" cy="50" r="40" stroke="url(#logo-crimson-grad)" strokeWidth="1.5" opacity="0.6" />
            
            {/* Rackets Cross */}
            {/* Racket 1 (Left to Right) */}
            <path
              d="M25 75 L42 58"
              stroke="url(#logo-gold-grad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse
              cx="52"
              cy="48"
              rx="10"
              ry="14"
              transform="rotate(45 52 48)"
              stroke="url(#logo-gold-grad)"
              strokeWidth="2.5"
            />
            {/* Racket 2 (Right to Left) */}
            <path
              d="M75 75 L58 58"
              stroke="url(#logo-gold-grad)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse
              cx="48"
              cy="48"
              rx="10"
              ry="14"
              transform="rotate(-45 48 48)"
              stroke="url(#logo-gold-grad)"
              strokeWidth="2.5"
            />

            {/* Shuttlecock - Center Front */}
            <g transform="translate(0, -3)">
              {/* Feathers */}
              <path
                d="M42 45 L40 28 C40 25, 43 25, 45 28 L47 45"
                fill="url(#logo-feather-grad)"
                opacity="0.95"
              />
              <path
                d="M50 45 L50 25 C48 22, 52 22, 52 25 L50 45"
                fill="url(#logo-feather-grad)"
                opacity="0.95"
              />
              <path
                d="M58 45 L60 28 C60 25, 57 25, 55 28 L53 45"
                fill="url(#logo-feather-grad)"
                opacity="0.95"
              />
              {/* Shuttle Base */}
              <path
                d="M44 45 C44 42, 56 42, 56 45 L53 52 C51 55, 49 55, 47 52 Z"
                fill="url(#logo-base-grad)"
                stroke="url(#logo-gold-grad)"
                strokeWidth="1"
              />
              {/* Base Stripe */}
              <path d="M45 48 H55" stroke="#dc2626" strokeWidth="1.5" />
            </g>
            
            {/* Gradients */}
            <defs>
              <linearGradient id="logo-crimson-grad" x1="0" y1="0" x2="100" y2="100">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#991b1b" />
              </linearGradient>
              <linearGradient id="logo-gold-grad" x1="0" y1="0" x2="100" y2="100">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="logo-feather-grad" x1="0" y1="0" x2="0" y2="100">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="logo-base-grad" x1="0" y1="0" x2="0" y2="100">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
          </svg>
        </>
      )}
    </div>
  );
}

import React from 'react';

interface KamaLogoProps {
  variant?: 'full' | 'icon' | 'footer';
  className?: string;
  iconSize?: number;
}

export default function KamaLogo({ variant = 'full', className = '', iconSize = 48 }: KamaLogoProps) {
  // Brand Colors:
  // Navy: #0B2545 (or text-white inside dark mode)
  // Gold/Orange: #F58220 (or text-gold in tailwind)
  // Grey: #7F8C8D
  
  const iconMarkup = (
    <svg
      width={iconSize}
      height={iconSize * 0.85}
      viewBox="0 0 160 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      {/* Skyscraper 1 (Left - Grey) */}
      <path d="M55 42H67V85H55V42Z" fill="#7F8C8D" />
      <path d="M58 46H64V52H58V46Z" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M58 56H64V62H58V56Z" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M58 66H64V72H58V66Z" fill="#FFFFFF" fillOpacity="0.2" />
      
      <path d="M43 51H53V85H43V51Z" fill="#95A5A6" />
      <path d="M46 55H50V60H46V55Z" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M46 63H50V68H46V63Z" fill="#FFFFFF" fillOpacity="0.2" />
      <path d="M46 71H50V76H46V71Z" fill="#FFFFFF" fillOpacity="0.2" />

      {/* Skyscraper 2 (Center - Deep Navy) */}
      <path d="M68 20H89V88H68V20Z" fill="#0B2545" className="dark:fill-white" />
      {/* Center line slice for building details */}
      <rect x="73" y="26" width="4" height="54" fill="#134074" className="dark:fill-navy-dark" />
      <rect x="80" y="26" width="4" height="54" fill="#134074" className="dark:fill-navy-dark" />

      {/* Skyscraper 3 (Right - Gold/Orange) */}
      <path d="M91 32H108V85H91V32Z" fill="#F58220" />
      {/* Angled Roof Top for the Orange Building */}
      <path d="M91 32L108 40V32H91Z" fill="#D66B15" />
      <rect x="96" y="44" width="6" height="30" fill="#FFFFFF" fillOpacity="0.3" />

      {/* Pitch Roof & Chimney Outline */}
      {/* Chimney */}
      <rect x="110" y="70" width="8" height="20" fill="#0B2545" className="dark:fill-gold" />
      
      {/* Main Pitched Roof */}
      <path d="M15 95L80 58L145 95H135L80 64L25 95H15Z" fill="#0B2545" className="dark:fill-gold" />
      <path d="M18 97L80 62L142 97H137L80 65L23 97H18Z" fill="#7F8C8D" />

      {/* 4-Pane Window */}
      <rect x="74" y="80" width="12" height="12" fill="#0B2545" className="dark:fill-gold" />
      <rect x="75" y="81" width="4.5" height="4.5" fill="#FFFFFF" className="dark:fill-navy" />
      <rect x="80.5" y="81" width="4.5" height="4.5" fill="#FFFFFF" className="dark:fill-navy" />
      <rect x="75" y="86.5" width="4.5" height="4.5" fill="#FFFFFF" className="dark:fill-navy" />
      <rect x="80.5" y="86.5" width="4.5" height="4.5" fill="#FFFFFF" className="dark:fill-navy" />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`flex items-center justify-center ${className}`} id="kama-logo-icon">
        {iconMarkup}
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-3 text-left ${className}`} id="kama-logo-root">
      {iconMarkup}
      
      {variant === 'full' && (
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-[1px] bg-gold/50"></span>
            <span className="font-poppins text-2xl font-black tracking-widest text-white">
              KAMA
            </span>
            <span className="w-4 h-[1px] bg-gold/50"></span>
          </div>
          <span className="block text-[8px] font-bold uppercase tracking-[0.23em] text-gray-300 mt-1 font-poppins">
            BUILDERS (PVT) LTD
          </span>
          <span className="block text-[6px] uppercase tracking-[0.11em] text-gold mt-1 font-inter border-t border-white/10 pt-1">
            Strong Foundations, Better Futures
          </span>
        </div>
      )}

      {variant === 'footer' && (
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-center gap-1">
            <span className="font-poppins text-xl font-black tracking-widest text-white">
              KAMA
            </span>
          </div>
          <span className="block text-[8px] font-bold uppercase tracking-[0.18em] text-gold mt-1 font-poppins">
            BUILDERS (PVT) LTD
          </span>
          <p className="text-[9px] text-gray-400 mt-1 font-inter">
            Strong Foundations, Better Futures
          </p>
        </div>
      )}
    </div>
  );
}

import React from 'react';

export default function Logo({ variant = 'light', compact = false }) {
  const src = compact
    ? '/images/mobilebuzz-icon.svg'
    : variant === 'dark'
      ? '/images/mobilebuzz-logo-dark.svg'
      : '/images/mobilebuzz-logo.svg';
  return <a className={`brand-logo ${compact ? 'brand-logo--compact' : ''}`} href="/" aria-label="MobileBuzz home">
    <img src={src} alt="MobileBuzz — Doorstep Mobile Repair" />
  </a>;
}

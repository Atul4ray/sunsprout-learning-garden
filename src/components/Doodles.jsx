import React from 'react';

export function SunFlowerLogo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {/* Soft sky badge */}
      <circle cx="32" cy="32" r="29" fill="#FEF9C3" stroke="#FDE047" strokeWidth="2.5" />
      {/* Warm rising sun rays */}
      <g stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="12" />
        <line x1="16" y1="14" x2="19" y2="17" />
        <line x1="48" y1="14" x2="45" y2="17" />
        <line x1="10" y1="28" x2="14" y2="28" />
        <line x1="50" y1="28" x2="54" y2="28" />
      </g>
      {/* Golden sun */}
      <circle cx="32" cy="29" r="12" fill="#FACC15" />
      {/* Rolling green garden hill */}
      <path d="M9 44c6-8 40-8 46 0a24 24 0 0 1-46 0Z" fill="#65A30D" />
      {/* Growing sprout stem */}
      <path d="M32 45V29" stroke="#3F6212" strokeWidth="3" strokeLinecap="round" />
      {/* Left & right sprout leaves */}
      <path
        d="M32 35c-7 0-12-4-12-10 6 0 12 4 12 10Z"
        fill="#84CC16"
        stroke="#3F6212"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 32c7 0 12-4 12-10-6 0-12 4-12 10Z"
        fill="#4ADE80"
        stroke="#166534"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RainbowDoodle({ className = '' }) {
  return (
    <svg className={className} width="92" height="58" viewBox="0 0 92 58" fill="none" aria-hidden="true">
      <path d="M12 48a34 34 0 0 1 68 0" stroke="#FB7185" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M18 48a28 28 0 0 1 56 0" stroke="#FBBF24" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M24 48a22 22 0 0 1 44 0" stroke="#4ADE80" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M30 48a16 16 0 0 1 32 0" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="14" cy="48" r="7" fill="#FFFFFF" />
      <circle cx="21" cy="46" r="6" fill="#FFFFFF" />
      <circle cx="71" cy="46" r="6" fill="#FFFFFF" />
      <circle cx="78" cy="48" r="7" fill="#FFFFFF" />
    </svg>
  );
}

export function SmilingSunDoodle({ className = '', size = 44 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <g stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round">
        <line x1="28" y1="3" x2="28" y2="9" />
        <line x1="28" y1="47" x2="28" y2="53" />
        <line x1="3" y1="28" x2="9" y2="28" />
        <line x1="47" y1="28" x2="53" y2="28" />
        <line x1="10" y1="10" x2="15" y2="15" />
        <line x1="41" y1="41" x2="46" y2="46" />
        <line x1="46" y1="10" x2="41" y2="15" />
        <line x1="15" y1="41" x2="10" y2="46" />
      </g>
      <circle cx="28" cy="28" r="13" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
      <circle cx="23.5" cy="25.5" r="1.8" fill="#1E293B" />
      <circle cx="32.5" cy="25.5" r="1.8" fill="#1E293B" />
      <path d="M23 31c2 2.8 8 2.8 10 0" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PaperPlaneDoodle({ className = '' }) {
  return (
    <svg className={className} width="54" height="36" viewBox="0 0 54 36" fill="none" aria-hidden="true">
      <path d="M2 24c8-2 12 6 20 2" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M24 18L50 6L38 30L31 22L24 18Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M50 6L31 22" stroke="#94A3B8" strokeWidth="1.5" />
    </svg>
  );
}

export function ButterflyDoodle({ className = '', color = '#EC4899' }) {
  return (
    <svg className={className} width="34" height="28" viewBox="0 0 34 28" fill="none" aria-hidden="true">
      <ellipse cx="10" cy="11" rx="7" ry="6" fill={color} opacity="0.85" />
      <ellipse cx="24" cy="11" rx="7" ry="6" fill={color} opacity="0.85" />
      <ellipse cx="11" cy="19" rx="5" ry="4.5" fill={color} opacity="0.65" />
      <ellipse cx="23" cy="19" rx="5" ry="4.5" fill={color} opacity="0.65" />
      <rect x="15.5" y="7" width="3" height="15" rx="1.5" fill="#475569" />
    </svg>
  );
}

export function FlowersDoodle({ className = '' }) {
  return (
    <svg className={className} width="64" height="48" viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <path d="M20 46V24" stroke="#65A30D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 46V18" stroke="#65A30D" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="20" cy="18" r="4" fill="#FDE047" />
      <circle cx="20" cy="11" r="4" fill="#FB7185" />
      <circle cx="26" cy="16" r="4" fill="#FB7185" />
      <circle cx="14" cy="16" r="4" fill="#FB7185" />
      <circle cx="20" cy="23" r="4" fill="#FB7185" />
      <circle cx="20" cy="17" r="3.5" fill="#FDE047" />
      <circle cx="44" cy="10" r="4" fill="#F472B6" />
      <circle cx="50" cy="15" r="4" fill="#F472B6" />
      <circle cx="38" cy="15" r="4" fill="#F472B6" />
      <circle cx="44" cy="21" r="4" fill="#F472B6" />
      <circle cx="44" cy="15" r="3.5" fill="#FDE047" />
    </svg>
  );
}

export function TeddyBearDoodle({ className = '' }) {
  return (
    <svg className={className} width="72" height="80" viewBox="0 0 72 80" fill="none" aria-hidden="true">
      <circle cx="19" cy="18" r="8" fill="#C28E5C" />
      <circle cx="53" cy="18" r="8" fill="#C28E5C" />
      <circle cx="19" cy="18" r="4" fill="#E6B88A" />
      <circle cx="53" cy="18" r="4" fill="#E6B88A" />
      <ellipse cx="36" cy="54" rx="20" ry="21" fill="#C28E5C" />
      <ellipse cx="36" cy="56" rx="12" ry="13" fill="#E6B88A" />
      <circle cx="36" cy="28" r="17" fill="#D4A373" />
      <ellipse cx="36" cy="32" rx="7.5" ry="6" fill="#F3D5B5" />
      <ellipse cx="36" cy="30" rx="3" ry="2.2" fill="#4A2C18" />
      <circle cx="29" cy="24" r="2.2" fill="#1E293B" />
      <circle cx="43" cy="24" r="2.2" fill="#1E293B" />
      <circle cx="17" cy="64" r="8" fill="#D4A373" />
      <circle cx="55" cy="64" r="8" fill="#D4A373" />
    </svg>
  );
}

export function ToyTrainDoodle({ className = '' }) {
  return (
    <svg className={className} width="110" height="58" viewBox="0 0 110 58" fill="none" aria-hidden="true">
      {/* Locomotive */}
      <rect x="8" y="18" width="38" height="24" rx="5" fill="#3B82F6" />
      <rect x="26" y="10" width="20" height="16" rx="4" fill="#EF4444" />
      <rect x="13" y="8" width="7" height="10" rx="2" fill="#FBBF24" />
      <circle cx="17" cy="45" r="6" fill="#1E293B" />
      <circle cx="37" cy="45" r="6" fill="#1E293B" />
      {/* Wagon */}
      <rect x="52" y="24" width="24" height="18" rx="4" fill="#FBBF24" />
      <circle cx="58" cy="45" r="5" fill="#1E293B" />
      <circle cx="70" cy="45" r="5" fill="#1E293B" />
      {/* Second Wagon */}
      <rect x="81" y="24" width="22" height="18" rx="4" fill="#EC4899" />
      <circle cx="86" cy="45" r="5" fill="#1E293B" />
      <circle cx="98" cy="45" r="5" fill="#1E293B" />
    </svg>
  );
}


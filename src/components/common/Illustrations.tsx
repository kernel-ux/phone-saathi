import React from 'react';

export const SeniorLearningIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 420 320"
    className={`w-full h-auto ${className}`}
    role="img"
    aria-label="Illustration of a smiling older Indian person comfortably holding and learning on a smartphone"
  >
    <defs>
      <linearGradient id="warmBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E6F4F1" />
        <stop offset="100%" stopColor="#FEF5E2" />
      </linearGradient>
    </defs>

    {/* Warm soft backdrop */}
    <rect x="12" y="16" width="396" height="288" rx="28" fill="url(#warmBg)" stroke="#CBD5E1" strokeWidth="2" />

    {/* Decorative gentle leaf / window shapes */}
    <circle cx="348" cy="70" r="28" fill="#FDE68A" opacity="0.85" />
    <path d="M40 264c26-34 52-42 74-20 12 12 12 36 0 48H40z" fill="#A7F3D0" opacity="0.65" />

    {/* Cozy armchair */}
    <rect x="52" y="176" width="160" height="114" rx="24" fill="#D97706" opacity="0.22" />
    <rect x="64" y="218" width="136" height="72" rx="16" fill="#0F5C5B" opacity="0.16" />

    {/* Friendly Elder Character (warm kurta / shawl, silver hair, glasses, calm smile) */}
    {/* Shoulders & kurta */}
    <path d="M78 288c0-52 34-84 82-84s82 32 82 84H78z" fill="#0F5C5B" />
    <path d="M114 210c14 24 30 34 46 34s32-10 46-34l-14-6c-12 16-22 22-32 22s-20-6-32-22z" fill="#F59E0B" opacity="0.85" />

    {/* Neck & Head */}
    <rect x="145" y="172" width="30" height="32" rx="10" fill="#D99B72" />
    <circle cx="160" cy="134" r="46" fill="#E3A982" />

    {/* Silver hair */}
    <path d="M114 132c0-30 21-52 46-52s46 22 46 52c-10-16-25-22-46-22s-36 6-46 22z" fill="#E2E8F0" />
    <path d="M114 128c-6 4-6 18 2 22" fill="#E2E8F0" />
    <path d="M206 128c6 4 6 18-2 22" fill="#E2E8F0" />

    {/* Reading glasses */}
    <circle cx="142" cy="136" r="13" fill="#FFFFFF" fillOpacity="0.35" stroke="#1E293B" strokeWidth="3" />
    <circle cx="178" cy="136" r="13" fill="#FFFFFF" fillOpacity="0.35" stroke="#1E293B" strokeWidth="3" />
    <line x1="155" y1="136" x2="165" y2="136" stroke="#1E293B" strokeWidth="3" />

    {/* Warm eyes & smile */}
    <circle cx="142" cy="136" r="2.8" fill="#1E293B" />
    <circle cx="178" cy="136" r="2.8" fill="#1E293B" />
    <path d="M145 156c8 9 22 9 30 0" fill="none" stroke="#7C2D12" strokeWidth="3.2" strokeLinecap="round" />

    {/* Hands gently holding smartphone */}
    <ellipse cx="222" cy="242" rx="18" ry="14" fill="#E3A982" />
    <ellipse cx="298" cy="242" rx="18" ry="14" fill="#E3A982" />

    {/* Large Clear Smartphone */}
    <rect x="220" y="122" width="84" height="148" rx="14" fill="#182230" stroke="#0F5C5B" strokeWidth="3" />
    <rect x="228" y="136" width="68" height="114" rx="8" fill="#FFFFFF" />

    {/* Smartphone friendly UI icons */}
    <rect x="235" y="144" width="24" height="24" rx="6" fill="#DCFCE7" stroke="#166534" strokeWidth="1.5" />
    <path d="M243 153c2 5 6 8 10 9l2-3-4-2-2 1c-2-1-3-3-4-5l1-2-2-4-2 2z" fill="#166534" />

    <rect x="265" y="144" width="24" height="24" rx="6" fill="#E6F4F1" stroke="#0F5C5B" strokeWidth="1.5" />
    <path d="M277 149l6 3v4c0 4-2.5 7.5-6 9-3.5-1.5-6-5-6-9v-4l6-3z" fill="#0F5C5B" />

    <rect x="235" y="176" width="54" height="22" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
    <line x1="243" y1="187" x2="281" y2="187" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />

    <rect x="235" y="206" width="54" height="32" rx="8" fill="#0F5C5B" />
    <path d="M254 222l5 5 10-10" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    {/* Safety Shield badge floating warmly */}
    <g transform="translate(306, 98)">
      <path d="M36 4l28 11v21c0 18-12 33-28 39C20 69 8 54 8 36V15L36 4z" fill="#0F5C5B" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M25 36l8 8 15-16" fill="none" stroke="#FDE68A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    {/* Cup of warm tea */}
    <rect x="334" y="250" width="42" height="30" rx="8" fill="#FFFFFF" stroke="#9A4A04" strokeWidth="2.5" />
    <path d="M376 258c8 0 8 14 0 14" fill="none" stroke="#9A4A04" strokeWidth="2.5" />
    <path d="M346 242c0-6 5-6 5-12M358 242c0-6 5-6 5-12" fill="none" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const DemoFlowerPhoto: React.FC<{ label?: string; variant?: 'flower' | 'tea' | 'temple' }> = ({
  label = 'Garden Rose',
  variant = 'flower',
}) => {
  if (variant === 'tea') {
    return (
      <svg viewBox="0 0 240 170" className="w-full h-full object-cover" role="img" aria-label={label}>
        <rect width="240" height="170" fill="#FEF3C7" />
        <rect x="0" y="122" width="240" height="48" fill="#D97706" opacity="0.25" />
        <ellipse cx="120" cy="128" rx="68" ry="14" fill="#FDE68A" stroke="#92400E" strokeWidth="2" />
        <rect x="86" y="74" width="68" height="48" rx="14" fill="#FFFFFF" stroke="#92400E" strokeWidth="3" />
        <path d="M154 84c14 0 14 26 0 26" fill="none" stroke="#92400E" strokeWidth="3" />
        <ellipse cx="120" cy="78" rx="31" ry="8" fill="#B45309" opacity="0.7" />
      </svg>
    );
  }
  if (variant === 'temple') {
    return (
      <svg viewBox="0 0 240 170" className="w-full h-full object-cover" role="img" aria-label={label}>
        <rect width="240" height="170" fill="#E0F2FE" />
        <circle cx="192" cy="38" r="20" fill="#FDE047" />
        <rect x="0" y="126" width="240" height="44" fill="#BBF7D0" />
        <polygon points="120,30 165,92 75,92" fill="#F59E0B" stroke="#9A4A04" strokeWidth="2.5" />
        <rect x="82" y="92" width="76" height="42" fill="#FEF3C7" stroke="#9A4A04" strokeWidth="2.5" />
        <rect x="108" y="106" width="24" height="28" rx="10" fill="#7C2D12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 170" className="w-full h-full object-cover" role="img" aria-label={label}>
      <rect width="240" height="170" fill="#E6F4F1" />
      <rect x="0" y="120" width="240" height="50" fill="#86EFAC" />
      <line x1="120" y1="84" x2="120" y2="145" stroke="#166534" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="102" cy="112" rx="16" ry="8" transform="rotate(-25 102 112)" fill="#22C55E" />
      <ellipse cx="138" cy="114" rx="16" ry="8" transform="rotate(25 138 114)" fill="#22C55E" />
      <circle cx="120" cy="64" r="24" fill="#FB7185" />
      <circle cx="106" cy="54" r="14" fill="#FDA4AF" />
      <circle cx="134" cy="54" r="14" fill="#FDA4AF" />
      <circle cx="120" cy="70" r="14" fill="#F43F5E" />
      <circle cx="120" cy="60" r="8" fill="#FDE047" />
    </svg>
  );
};

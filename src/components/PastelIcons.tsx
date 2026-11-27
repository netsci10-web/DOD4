import React from 'react';

const INK = '#1E2433';

export const PastelClockIcon: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-5 h-5',
  fill = '#FFF3C4',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill={fill} stroke={INK} strokeWidth="2" />
    <path d="M12 7.2V12L15.2 13.8" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="1.2" fill={INK} />
  </svg>
);

export const PastelGlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#7CCBFF" stroke={INK} strokeWidth="2" />
    <path
      d="M7.5 6.5C9 7.8 9.2 9.8 8 11.2C6.8 12.6 5.2 12.2 4.2 13.4C4.9 16.5 7.4 19 10.6 19.6C10.9 17.8 11.8 16.5 11 15.2C10.1 13.8 12.2 12.8 13.5 13.2C14.8 13.6 15.2 15.5 16.8 15.4C18.2 15.3 19.4 13.8 19.8 12.2C18.3 11.6 17.5 10.2 18.2 8.8C16.8 6.5 14.3 5 11.5 5C10 5 8.6 5.6 7.5 6.5Z"
      fill="#8CE99A"
      stroke={INK}
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="9.5" stroke={INK} strokeWidth="2" />
  </svg>
);

export const PastelCloudMoonDoodle: React.FC<{ className?: string }> = ({ className = 'w-14 h-10' }) => (
  <svg viewBox="0 0 64 44" fill="none" className={className} aria-hidden="true">
    {/* Tiny sparkle */}
    <path
      d="M12 6L13.2 9.2L16.4 10.4L13.2 11.6L12 14.8L10.8 11.6L7.6 10.4L10.8 9.2L12 6Z"
      fill="#FFE07D"
      stroke={INK}
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Crescent moon peeking behind cloud */}
    <path
      d="M44 8C39.8 8.5 36.8 12.2 37.3 16.4C37.8 20.6 41.5 23.6 45.7 23.1C48.1 22.8 50.1 21.4 51.3 19.4C49.6 19.7 47.9 19.1 46.7 17.8C44.9 15.8 44.8 12.8 46.4 10.6C45.7 9.4 44.9 8.5 44 8Z"
      fill="#FFE07D"
      stroke={INK}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Fluffy white cloud */}
    <path
      d="M20 34H47C50.3 34 53 31.5 53 28.4C53 25.5 50.7 23.1 47.7 22.9C46.8 18.9 43.2 16 38.9 16C35.4 16 32.4 17.9 30.9 20.8C29.9 20.3 28.8 20 27.6 20C23.8 20 20.8 22.8 20.4 26.4C17.8 26.9 16 29.1 16 31.6C16 33 17.8 34 20 34Z"
      fill="#FFFFFF"
      stroke={INK}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const PastelSparklesDoodle: React.FC<{ className?: string }> = ({ className = 'w-14 h-12' }) => (
  <svg viewBox="0 0 60 52" fill="none" className={className} aria-hidden="true">
    <path
      d="M34 8L36.5 15.5L44 18L36.5 20.5L34 28L31.5 20.5L24 18L31.5 15.5L34 8Z"
      fill="#FFE07D"
      stroke={INK}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M15 26L16.7 31L21.7 32.7L16.7 34.4L15 39.4L13.3 34.4L8.3 32.7L13.3 31L15 26Z"
      fill="#9EF0D8"
      stroke={INK}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <circle cx="48" cy="36" r="2" fill={INK} opacity="0.25" />
  </svg>
);

export const PastelSleepingMoonIcon: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    {/* Crescent moon */}
    <path
      d="M22.5 9C14.8 10.2 9.5 17.4 10.7 25.1C11.9 32.8 19.1 38.1 26.8 36.9C31.6 36.2 35.6 33 37.5 28.7C34.2 29.5 30.6 28.5 28 26C24.2 22.4 23.6 16.5 26.3 12.1C25.1 10.6 23.9 9.5 22.5 9Z"
      fill="#FFE68C"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Closed sleeping eye */}
    <path d="M16.5 24.5C17.5 26 19.8 26 20.8 24.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    {/* Soft blush */}
    <ellipse cx="18.5" cy="28" rx="2.2" ry="1.2" fill="#F79489" opacity="0.7" />
    {/* Zzz letters */}
    <path d="M27.5 18H31.5L27.5 22H31.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M33 11.5H38L33 16.5H38" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PastelThermometerIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 6C11 4.3 12.3 3 14 3C15.7 3 17 4.3 17 6V18.3C18.8 19.3 20 21.2 20 23.4C20 26.7 17.3 29.4 14 29.4C10.7 29.4 8 26.7 8 23.4C8 21.2 9.2 19.3 11 18.3V6Z"
      fill="#FFFFFF"
      stroke={INK}
      strokeWidth="2"
    />
    <rect x="12.6" y="12" width="2.8" height="9" rx="1.4" fill="#F87171" />
    <circle cx="14" cy="23.4" r="3.6" fill="#F87171" stroke={INK} strokeWidth="1.4" />
    <path d="M21 8H23.5M21 12H23M21 16H23.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const PastelWindIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-7' }) => (
  <svg viewBox="0 0 44 28" fill="none" className={className} aria-hidden="true">
    <path d="M4 9H28C31 9 33 7 33 4.8C33 2.8 31.3 1.5 29.5 2" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <path d="M2 15H36C39 15 41 13 41 10.8C41 8.8 39.3 7.5 37.5 8" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <path d="M8 21H25C27.5 21 29.5 22.8 29.5 24.8C29.5 26.3 28 27 26.5 26.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PastelCompassMiniIcon: React.FC<{ className?: string; rotation?: number }> = ({
  className = 'w-6 h-6',
  rotation = 0,
}) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="14" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
    <g transform={`rotate(${rotation} 14 14)`}>
      <polygon points="14,5 17,14 14,12.5 11,14" fill="#F87171" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="14,23 17,14 14,15.5 11,14" fill="#7CCBFF" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </g>
    <circle cx="14" cy="14" r="1.5" fill={INK} />
  </svg>
);

export const PastelCloudDoodle: React.FC<{ className?: string }> = ({ className = 'w-12 h-8' }) => (
  <svg viewBox="0 0 52 34" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 29H40C43.8 29 47 26.2 47 22.6C47 19.3 44.4 16.6 41 16.3C40 11.6 35.8 8 30.7 8C26.7 8 23.2 10.2 21.4 13.5C20.2 12.9 18.8 12.6 17.4 12.6C13 12.6 9.5 15.9 9 20.1C6.1 20.7 4 23.2 4 26.1C4 27.8 7.5 29 12 29Z"
      fill="#FFFFFF"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M22 21.5C23.5 22.8 26.5 22.8 28 21.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
  </svg>
);

export const PastelHorizonSunIcon: React.FC<{ className?: string; fill?: string; glow?: string }> = ({
  className = 'w-5 h-5',
  fill = '#FDBA74',
  glow = '#F97316',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 4V6.5M5.6 7.6L7.4 9.4M18.4 7.6L16.6 9.4M3.5 14H5.5M18.5 14H20.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M7 16A5 5 0 0 1 17 16Z" fill={fill} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M3 16.5H21" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M7 19.5H17" stroke={glow} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const PastelCompassIcon: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-5 h-5',
  fill = '#7DD3FC',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill={fill} stroke={INK} strokeWidth="1.9" />
    <polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="1.2" fill={INK} />
  </svg>
);

export const PastelAstroStarIcon: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-5 h-5',
  fill = '#B9A7FF',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 3L13.1 8.9L19 11L13.1 13.1L11 19L8.9 13.1L3 11L8.9 8.9L11 3Z"
      fill={fill}
      stroke={INK}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M18.5 15L19.4 17.1L21.5 18L19.4 18.9L18.5 21L17.6 18.9L15.5 18L17.6 17.1L18.5 15Z"
      fill="#FFE07D"
      stroke={INK}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const PastelMoonIcon: React.FC<{ className?: string; fill?: string }> = ({
  className = 'w-5 h-5',
  fill = '#FFE07D',
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M14.5 4.2C10 4.6 6.5 8.5 6.8 13C7.1 17.5 11 21 15.5 20.7C17.4 20.6 19.1 19.8 20.4 18.5C18.2 18.7 16 17.7 14.7 15.8C12.9 13.3 13.2 9.8 15.3 7.6C15.8 7 16.3 6.5 16.9 6.2C16.2 4.9 15.4 4.1 14.5 4.2Z"
      fill={fill}
      stroke={INK}
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
);

export const PastelNavHomeIcon: React.FC<{ className?: string; active?: boolean }> = ({
  className = 'w-6 h-6',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 10.8L12 4.5L19.5 10.8V19C19.5 19.8 18.8 20.5 18 20.5H6C5.2 20.5 4.5 19.8 4.5 19V10.8Z"
      fill={active ? '#C4B5FD' : '#8B8FB8'}
      stroke={active ? '#FFFFFF' : '#B5B8D9'}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect x="10" y="14" width="4" height="6.5" rx="1.5" fill="#1B1D42" />
  </svg>
);

export const PastelNavMoonIcon: React.FC<{ className?: string; active?: boolean }> = ({
  className = 'w-6 h-6',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M14.2 4.5C9.8 5 6.5 8.8 6.9 13.2C7.3 17.6 11.1 20.9 15.5 20.5C17.4 20.3 19.1 19.4 20.2 18C18.1 18.3 16 17.3 14.7 15.5C13 13 13.3 9.7 15.4 7.5C15.9 7 16.4 6.5 17 6.2C16.1 5 15.2 4.4 14.2 4.5Z"
      fill={active ? '#C4B5FD' : '#8B8FB8'}
      stroke={active ? '#FFFFFF' : '#B5B8D9'}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M17.5 6.5L18.2 8.2L19.9 8.9L18.2 9.6L17.5 11.3L16.8 9.6L15.1 8.9L16.8 8.2L17.5 6.5Z" fill="#FFE07D" />
  </svg>
);

export const PastelNavWeatherIcon: React.FC<{ className?: string; active?: boolean }> = ({
  className = 'w-6 h-6',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="9" cy="10" r="3.6" fill="#FFE07D" />
    <path
      d="M7.5 19.2H17.5C19.4 19.2 21 17.7 21 15.8C21 14.1 19.7 12.6 18 12.4C17.4 10 15.2 8.3 12.7 8.3C10.7 8.3 9 9.4 8.1 11C6.1 11.3 4.5 13.1 4.5 15.2C4.5 17.4 5.9 19.2 7.5 19.2Z"
      fill={active ? '#A7F3D0' : '#9ED8CE'}
      stroke={active ? '#FFFFFF' : '#B5B8D9'}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const PastelNavMapIcon: React.FC<{ className?: string; active?: boolean }> = ({
  className = 'w-6 h-6',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M19.5 4.5L4.8 10.6C4.2 10.8 4.2 11.7 4.8 11.9L10.9 14L13 20.1C13.2 20.7 14.1 20.7 14.3 20.1L20.4 5.4C20.6 4.8 20.1 4.3 19.5 4.5Z"
      fill={active ? '#C4B5FD' : '#A4A7D6'}
      stroke={active ? '#FFFFFF' : '#B5B8D9'}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const PastelTelescopeDoodle: React.FC<{ className?: string }> = ({ className = 'w-24 h-12' }) => (
  <svg viewBox="0 0 110 54" fill="none" className={className} aria-hidden="true">
    {/* Tiny sparkles */}
    <path d="M12 10L13.4 13.4L16.8 14.8L13.4 16.2L12 19.6L10.6 16.2L7.2 14.8L10.6 13.4L12 10Z" fill="#FFE07D" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M98 12L99.5 15.8L103.3 17.3L99.5 18.8L98 22.6L96.5 18.8L92.7 17.3L96.5 15.8L98 12Z" fill="#9EF0D8" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    {/* Little blue cloud */}
    <path d="M18 42H36C38.5 42 40.5 40.2 40.5 37.9C40.5 35.8 38.8 34.1 36.6 33.9C35.9 31.1 33.3 29 30.1 29C27.5 29 25.3 30.4 24.2 32.5C23.5 32.1 22.6 31.9 21.7 31.9C19 31.9 16.9 34 16.6 36.6C14.8 37 13.5 38.6 13.5 40.4C13.5 41.4 15.4 42 18 42Z" fill="#BCE6FF" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    {/* Tripod legs */}
    <path d="M68 31L59 50M68 31L77 50M68 31V50" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    {/* Telescope body */}
    <g transform="rotate(24 68 26)">
      <rect x="50" y="20" width="28" height="10" rx="3" fill="#B8C7FF" stroke={INK} strokeWidth="1.8" />
      <rect x="78" y="22" width="10" height="6" rx="1.8" fill="#8A7EF0" stroke={INK} strokeWidth="1.8" />
      <rect x="46" y="18.5" width="6" height="13" rx="2" fill="#8CD8FF" stroke={INK} strokeWidth="1.8" />
    </g>
    <circle cx="68" cy="31" r="2.8" fill="#FFE07D" stroke={INK} strokeWidth="1.6" />
  </svg>
);

export const PastelSmilingMoonCloudDoodle: React.FC<{ className?: string }> = ({ className = 'w-20 h-11' }) => (
  <svg viewBox="0 0 88 46" fill="none" className={className} aria-hidden="true">
    {/* Shooting star left */}
    <path d="M18 28L28 24" stroke="#8CD8FF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
    <path d="M14 25L16.3 29.7L21.5 30.4L17.7 34L18.6 39.2L14 36.7L9.4 39.2L10.3 34L6.5 30.4L11.7 29.7L14 25Z" fill="#FFE07D" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    {/* Tiny star */}
    <path d="M40 8L41.2 11.2L44.4 12.4L41.2 13.6L40 16.8L38.8 13.6L35.6 12.4L38.8 11.2L40 8Z" fill="#FFE07D" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    {/* Smiling full/crescent moon */}
    <circle cx="64" cy="22" r="13" fill="#FFE285" stroke={INK} strokeWidth="1.8" />
    <path d="M59 20.5C60 21.8 61.5 21.8 62.5 20.5M66.5 20.5C67.5 21.8 69 21.8 70 20.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M62.5 24.5C63.8 25.8 65.7 25.8 67 24.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    {/* Fluffy cloud overlapping bottom-left */}
    <path d="M44 38H66C68.8 38 71 36 71 33.4C71 31.1 69.1 29.2 66.6 29C65.8 25.8 62.9 23.4 59.4 23.4C56.6 23.4 54.1 25 52.9 27.3C52.1 26.9 51.2 26.6 50.2 26.6C47.1 26.6 44.7 28.9 44.4 31.8C42.2 32.3 40.7 34.1 40.7 36.1C40.7 37.3 42.1 38 44 38Z" fill="#EAF6FF" stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
);

export const PastelSunSmileIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M14 2.5V5M14 23V25.5M2.5 14H5M23 14H25.5M5.9 5.9L7.7 7.7M20.3 20.3L22.1 22.1M22.1 5.9L20.3 7.7M7.7 20.3L5.9 22.1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="14" cy="14" r="6.8" fill="#FFD966" stroke={INK} strokeWidth="1.8" />
    <circle cx="11.8" cy="13.2" r="0.9" fill={INK} />
    <circle cx="16.2" cy="13.2" r="0.9" fill={INK} />
    <path d="M12 15.8C13 16.9 15 16.9 16 15.8" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const PastelDropletIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 3.2C12 3.2 5.8 10.4 5.8 14.8C5.8 18.2 8.6 21 12 21C15.4 21 18.2 18.2 18.2 14.8C18.2 10.4 12 3.2 12 3.2Z" fill="#9BD8FF" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M9.5 15.2C9.5 16.8 10.5 18 12 18.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const PastelLeafDropIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path d="M5.5 22C5.5 13 11 7 21 6.5C20.5 16.5 14.5 22 5.5 22Z" fill="#9EE6A0" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M5.5 22L15 12.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M21 5.5C21 5.5 17.8 9.2 17.8 11.4C17.8 13.1 19.2 14.5 21 14.5C22.8 14.5 24.2 13.1 24.2 11.4C24.2 9.2 21 5.5 21 5.5Z" fill="#8CD8FF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

export const PastelTinyMoonIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
    <path d="M10.8 2.8C7.5 3.2 5 6.1 5.3 9.4C5.6 12.7 8.5 15.2 11.8 14.9C13.2 14.8 14.5 14.1 15.4 13.1C13.8 13.3 12.1 12.5 11.1 11.1C9.8 9.2 10 6.6 11.6 5C12 4.6 12.4 4.3 12.8 4C12.2 3.1 11.5 2.7 10.8 2.8Z" fill="#FFE07D" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const PastelTinyStarIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
    <path d="M9 2.2L11 6.3L15.5 7L12.2 10.1L13 14.6L9 12.5L5 14.6L5.8 10.1L2.5 7L7 6.3L9 2.2Z" fill="#FFD966" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
);

export const PastelMiniCloudMoonIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M15.5 4C13.2 4.3 11.5 6.4 11.8 8.7C12.1 11 14.2 12.7 16.5 12.4C17.8 12.2 18.9 11.5 19.6 10.4C18.6 10.6 17.6 10.2 17 9.5C16 8.3 16 6.6 16.9 5.4C16.5 4.7 16 4.2 15.5 4Z" fill="#FFE07D" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M6.5 19H17.5C19.2 19 20.5 17.8 20.5 16.2C20.5 14.7 19.3 13.5 17.8 13.4C17.3 11.4 15.4 10 13.2 10C11.4 10 9.9 11 9.1 12.4C8.6 12.1 8 12 7.4 12C5.5 12 4 13.4 3.8 15.2C2.6 15.5 1.8 16.6 1.8 17.8C1.8 18.5 2.7 19 6.5 19Z" fill="#EAF6FF" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const PastelMiniCloudIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M6 18.5H18C19.8 18.5 21.2 17.1 21.2 15.4C21.2 13.8 20 12.5 18.3 12.3C17.8 10 15.7 8.3 13.2 8.3C11.2 8.3 9.5 9.4 8.6 11C8 10.7 7.4 10.5 6.7 10.5C4.6 10.5 3 12.1 2.8 14.1C1.6 14.5 1 15.6 1 16.8C1 17.8 2.4 18.5 6 18.5Z" fill="#CBEAFF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

export const PastelNavPlanetsIcon: React.FC<{ className?: string; active?: boolean }> = ({
  className = 'w-6 h-6',
  active = false,
}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    {/* Back half of ring */}
    <path
      d="M3.2 15.3C2.4 13.8 5.2 10.9 9.8 9.2C14.4 7.5 19.3 7.4 20.5 9"
      stroke={active ? '#FFE07D' : '#B5B8D9'}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    {/* Planet sphere */}
    <circle
      cx="12"
      cy="12"
      r="5.6"
      fill={active ? '#FCD34D' : '#969AC7'}
      stroke={active ? '#FFFFFF' : '#B5B8D9'}
      strokeWidth="1.5"
    />
    {/* Front half of ring */}
    <path
      d="M20.5 9C21.5 10.4 18.7 13.2 14.1 14.9C9.5 16.6 4.4 16.8 3.2 15.3"
      stroke={active ? '#FFE07D' : '#D2D5F0'}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
  </svg>
);

export const PastelSolarSystemDoodle: React.FC<{ className?: string }> = ({ className = 'w-28 h-12' }) => (
  <svg viewBox="0 0 120 52" fill="none" className={className} aria-hidden="true">
    {/* Orbit arcs */}
    <ellipse cx="60" cy="27" rx="50" ry="16" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 3" />
    <ellipse cx="60" cy="27" rx="30" ry="10" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="2.5 2.5" />
    {/* Sparkles */}
    <path d="M12 10L13.3 13.2L16.5 14.5L13.3 15.8L12 19L10.7 15.8L7.5 14.5L10.7 13.2L12 10Z" fill="#FFE07D" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M108 10L109.2 12.8L112 14L109.2 15.2L108 18L106.8 15.2L104 14L106.8 12.8L108 10Z" fill="#A5F3FC" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    {/* Mini Sun */}
    <circle cx="60" cy="27" r="7.5" fill="#FFE07D" stroke={INK} strokeWidth="1.7" />
    <circle cx="57.8" cy="25.5" r="1" fill={INK} />
    <circle cx="62.2" cy="25.5" r="1" fill={INK} />
    <path d="M58.4 28.6C59.2 29.4 60.8 29.4 61.6 28.6" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
    {/* Mini Mars */}
    <circle cx="31" cy="22" r="4" fill="#F79489" stroke={INK} strokeWidth="1.5" />
    {/* Mini Saturn */}
    <ellipse cx="95" cy="31" rx="11" ry="3.5" transform="rotate(-16 95 31)" stroke="#F59E0B" strokeWidth="2.2" />
    <circle cx="95" cy="31" r="5.5" fill="#FDE68A" stroke={INK} strokeWidth="1.6" />
    <path d="M84.6 34.1C87.2 35.1 91.5 34.4 96.2 33.1C100.8 31.7 104.5 29.7 105.6 28.1" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
    {/* Mini Neptune */}
    <circle cx="22" cy="37" r="3.6" fill="#7CCBFF" stroke={INK} strokeWidth="1.5" />
  </svg>
);

export type SolarPlanetKey = 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn' | 'Uranus' | 'Neptune';

export const PastelPlanetIllustration: React.FC<{ planet: SolarPlanetKey; className?: string }> = ({
  planet,
  className = 'w-14 h-14',
}) => {
  switch (planet) {
    case 'Mercury':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#D6D3D1" stroke={INK} strokeWidth="2.4" />
          <path d="M18 19C22 14 29 12 36 13C27 16 20 24 19 34C18 42 22 48 27 52C17 49 11 40 12 29C12.5 25 14.8 21.5 18 19Z" fill="#E7E5E4" />
          <circle cx="24" cy="25" r="4.2" fill="#A8A29E" stroke={INK} strokeWidth="1.5" />
          <circle cx="40" cy="37" r="5.2" fill="#A8A29E" stroke={INK} strokeWidth="1.5" />
          <circle cx="38" cy="21" r="2.6" fill="#A8A29E" stroke={INK} strokeWidth="1.4" />
          <circle cx="24" cy="41" r="2.4" fill="#A8A29E" stroke={INK} strokeWidth="1.4" />
        </svg>
      );
    case 'Venus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#FDE68A" stroke={INK} strokeWidth="2.4" />
          <path d="M13 24C21 20 31 27 42 23C47 21 50 19 52 21" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
          <path d="M12 34C22 39 34 31 45 36C49 38 52 37 53 35" stroke="#FBBF24" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <path d="M16 44C24 41 36 47 47 43" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          <circle cx="32" cy="32" r="22" stroke={INK} strokeWidth="2.4" />
          <circle cx="23" cy="20" r="3" fill="#FFFBEB" opacity="0.85" />
        </svg>
      );
    case 'Mars':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#F79489" stroke={INK} strokeWidth="2.4" />
          {/* North polar ice cap */}
          <path d="M23 12.2C26 10.7 29 10 32 10C35.2 10 38.4 10.8 41.2 12.3C38.5 14.8 35.3 15.8 32 15.8C28.7 15.8 25.5 14.7 23 12.2Z" fill="#FFF5F5" stroke={INK} strokeWidth="1.4" />
          {/* Dark albedo features */}
          <path d="M16 30C21 26 28 28 33 32C38 36 44 33 48 29C49 35 46 42 40 46C34 49 24 47 19 41C16 38 15 33 16 30Z" fill="#E06458" opacity="0.65" />
          <circle cx="25" cy="25" r="3.4" fill="#D95548" stroke={INK} strokeWidth="1.4" />
          <circle cx="40" cy="39" r="2.8" fill="#D95548" stroke={INK} strokeWidth="1.4" />
          <circle cx="32" cy="32" r="22" stroke={INK} strokeWidth="2.4" />
        </svg>
      );
    case 'Jupiter':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <clipPath id="jupiterClip">
              <circle cx="32" cy="32" r="22" />
            </clipPath>
          </defs>
          <circle cx="32" cy="32" r="22" fill="#FDE6C4" />
          <g clipPath="url(#jupiterClip)">
            <rect x="8" y="14" width="48" height="5.5" fill="#E6A57E" />
            <rect x="8" y="23" width="48" height="6.5" fill="#D98B62" />
            <rect x="8" y="33" width="48" height="5" fill="#EBB489" />
            <rect x="8" y="42" width="48" height="6" fill="#C97B55" />
            {/* Great Red Spot */}
            <ellipse cx="40" cy="38.5" rx="6.2" ry="3.8" fill="#E85D4A" stroke={INK} strokeWidth="1.5" />
          </g>
          <circle cx="32" cy="32" r="22" stroke={INK} strokeWidth="2.4" />
        </svg>
      );
    case 'Saturn':
      return (
        <svg viewBox="0 0 76 64" fill="none" className={className} aria-hidden="true">
          {/* Back Ring */}
          <path
            d="M8 38C6 31 19 23 38 20C57 17 70 19 71 26"
            stroke="#EAB308"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M8 38C6 31 19 23 38 20C57 17 70 19 71 26"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Planet body */}
          <circle cx="38" cy="32" r="17.5" fill="#FBE5A2" stroke={INK} strokeWidth="2.3" />
          <path d="M22 28C28 26 44 25 54 27" stroke="#E2B262" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
          <path d="M23 37C31 35 45 35 53 36" stroke="#D9A350" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <circle cx="38" cy="32" r="17.5" stroke={INK} strokeWidth="2.3" />
          {/* Front Ring */}
          <path
            d="M71 26C72 33 58 41 39 44C20 47 9 44 8 38"
            stroke="#FDE047"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M71 26C72 33 58 41 39 44C20 47 9 44 8 38"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'Uranus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Faint tilted vertical-ish ring */}
          <ellipse cx="32" cy="32" rx="9" ry="27" transform="rotate(24 32 32)" stroke="#7DD3FC" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="18.5" fill="#A5F3FC" stroke={INK} strokeWidth="2.3" />
          <path d="M18 27C26 24 38 24 46 27" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" />
          <path d="M19 37C27 35 37 35 45 37" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
          <circle cx="32" cy="32" r="18.5" stroke={INK} strokeWidth="2.3" />
          {/* Front arc of ring */}
          <path d="M21 56C25 58 32 49 38 36C44 23 47 11 43 8" stroke={INK} strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'Neptune':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <defs>
            <clipPath id="neptuneClip">
              <circle cx="32" cy="32" r="22" />
            </clipPath>
          </defs>
          <circle cx="32" cy="32" r="22" fill="#60A5FA" />
          <g clipPath="url(#neptuneClip)">
            <path d="M10 21C22 18 42 22 54 19" stroke="#3B82F6" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M10 34C24 37 40 31 54 35" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
            <ellipse cx="26" cy="29" rx="5.5" ry="3.2" fill="#1D4ED8" stroke={INK} strokeWidth="1.3" />
            <path d="M35 42C41 41 46 42 50 41" stroke="#DBEAFE" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <circle cx="32" cy="32" r="22" stroke={INK} strokeWidth="2.4" />
        </svg>
      );
  }
};



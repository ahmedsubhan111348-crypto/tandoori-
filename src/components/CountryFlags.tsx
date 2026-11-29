interface FlagProps {
  className?: string;
}

/**
 * Official Flag of Pakistan (proportion 3:2)
 * Dark green field (#01411C), white hoist band (1/4 width),
 * tilted crescent and five-pointed star.
 */
export function PakistanFlag({className = 'h-4 w-6'}: FlagProps) {
  return (
    <svg
      viewBox="0 0 36 24"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Flag of Pakistan"
      className={`inline-block shrink-0 rounded-[2px] shadow-[0_1px_4px_rgba(0,0,0,0.6)] ring-1 ring-white/20 ${className}`}
    >
      <rect width="36" height="24" fill="#01411C" />
      <rect width="9" height="24" fill="#FFFFFF" />
      {/* Crescent */}
      <circle cx="22.8" cy="12" r="5.6" fill="#FFFFFF" />
      <circle cx="24.5" cy="10.4" r="5.1" fill="#01411C" />
      {/* 5-pointed Star */}
      <polygon
        points="25.6,7.1 26.25,8.95 28.2,8.95 26.65,10.08 27.25,11.95 25.6,10.8 23.95,11.95 24.55,10.08 23,8.95 24.95,8.95"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Official Flag of Saudi Arabia (proportion 3:2)
 * Emerald green field (#006C35), crisp calligraphic emblem motif
 * and white straight Arab sword beneath.
 */
export function SaudiFlag({className = 'h-4 w-6'}: FlagProps) {
  return (
    <svg
      viewBox="0 0 36 24"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Flag of Saudi Arabia"
      className={`inline-block shrink-0 rounded-[2px] shadow-[0_1px_4px_rgba(0,0,0,0.6)] ring-1 ring-white/20 ${className}`}
    >
      <rect width="36" height="24" fill="#006C35" />
      {/* Stylized calligraphic Shahada inscription silhouette */}
      <g fill="#FFFFFF">
        <path d="M9 7.8c.5 0 .8.4.8 1v3.1c0 .5.4.8.8.8s.8-.3.8-.8V8.4c0-.5.4-.8.8-.8s.8.3.8.8v3.3c0 .6.4 1 1 1h1.1c.4 0 .7-.3.7-.7V8.6c0-.4.3-.7.7-.7s.7.3.7.7v3.4c0 1-.8 1.8-1.8 1.8H10.1C9.1 13.8 8.3 13 8.3 12V8.8c0-.6.3-1 .7-1Z" />
        <path d="M19.2 8.2c.4 0 .7.3.7.7v3.6c0 .4.3.7.7.7h1.6c.4 0 .7-.3.7-.7V9.3c0-.4.3-.7.7-.7s.7.3.7.7v3.2c0 1-.8 1.8-1.8 1.8h-2.4c-.9 0-1.6-.7-1.6-1.6V8.9c0-.4.3-.7.7-.7Z" />
        <path d="M25.6 8.1c.4 0 .7.3.7.7v2.4c0 .5.4.8.9.8.4 0 .8-.3.8-.8V8.8c0-.4.3-.7.7-.7s.7.3.7.7v2.6c0 1.1-.9 1.9-2 1.9h-.5c-1.1 0-2-.8-2-1.9V8.8c0-.4.3-.7.7-.7Z" />
        {/* Diacritic dots */}
        <circle cx="11.2" cy="6.6" r="0.65" />
        <circle cx="15.4" cy="6.6" r="0.65" />
        <circle cx="21.5" cy="6.8" r="0.65" />
        <circle cx="26.4" cy="6.6" r="0.65" />
      </g>
      {/* Straight white sword pointing toward hoist */}
      <path
        d="M8.5 17.6h16.4l.8-1 .8 1h1.8v1.2H26.5l-.8.9-.8-.9H10.1l-1.6-.6 0-.6Z"
        fill="#FFFFFF"
      />
      <rect x="25.1" y="15.8" width="1.1" height="4.4" rx="0.4" fill="#FFFFFF" />
    </svg>
  );
}

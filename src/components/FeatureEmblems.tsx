interface FeatureEmblemProps {
  type: 'chefs' | 'ingredients' | 'taste' | 'dining';
}

export function FeatureEmblem({type}: FeatureEmblemProps) {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-[#D9AD55]/25 bg-gradient-to-br from-[#2a1b12] via-[#17100c] to-[#0b0705] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_10px_24px_rgba(0,0,0,0.6),0_0_24px_rgba(245,184,46,0.14)]">
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-[#D9AD55]/10 to-white/15" />
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-8 w-8 drop-shadow-[0_2px_6px_rgba(245,184,46,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`gold3d-${type}`} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="45%" stopColor="#D9AD55" />
            <stop offset="100%" stopColor="#A96E0B" />
          </linearGradient>
          <linearGradient id={`ember3d-${type}`} x1="20" y1="8" x2="20" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B4A" />
            <stop offset="100%" stopColor="#E71912" />
          </linearGradient>
        </defs>

        {type === 'chefs' && (
          <>
            <path
              d="M11 21C8.2 21 6.5 18.8 6.5 16.2C6.5 13.7 8.4 11.7 10.9 11.5C12.1 8.5 15.7 6.5 20 6.5C24.3 6.5 27.9 8.5 29.1 11.5C31.6 11.7 33.5 13.7 33.5 16.2C33.5 18.8 31.8 21 29 21V28.5C29 29.9 27.9 31 26.5 31H13.5C12.1 31 11 29.9 11 28.5V21Z"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2"
              strokeLinejoin="round"
              fill="rgba(245,184,46,0.12)"
            />
            <path
              d="M11.5 25.5H28.5"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M16 14V21M20 12.5V21M24 14V21"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )}

        {type === 'ingredients' && (
          <>
            <path
              d="M29.5 10.5C21 10.5 13.5 15.5 11.5 24.5C19.5 26 26.5 21.5 29.5 10.5Z"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2"
              strokeLinejoin="round"
              fill="rgba(245,184,46,0.14)"
            />
            <path
              d="M9.5 30.5C12.5 25 17.5 20 24.5 15.5"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="27" cy="27" r="4" fill={`url(#ember3d-${type})`} opacity="0.9" />
            <circle cx="27" cy="27" r="4" stroke={`url(#gold3d-${type})`} strokeWidth="1.4" />
          </>
        )}

        {type === 'taste' && (
          <>
            <path
              d="M20 6.5C20 6.5 28.5 14 28.5 22C28.5 27.2 24.7 31.5 20 31.5C15.3 31.5 11.5 27.2 11.5 22C11.5 18 14 14.5 15.8 12.8C15.8 15.5 17.5 17 17.5 17C17.5 17 18.2 11.5 20 6.5Z"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2"
              strokeLinejoin="round"
              fill={`url(#ember3d-${type})`}
              fillOpacity="0.28"
            />
            <path
              d="M20 18.5C20 18.5 23.2 21.5 23.2 24.5C23.2 26.5 21.8 28 20 28C18.2 28 16.8 26.5 16.8 24.5C16.8 22.3 18.5 20.2 20 18.5Z"
              fill={`url(#gold3d-${type})`}
            />
            <path
              d="M11 34.5H29"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}

        {type === 'dining' && (
          <>
            <path
              d="M8.5 25.5C8.5 18.9 13.6 13.5 20 13.5C26.4 13.5 31.5 18.9 31.5 25.5H8.5Z"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2"
              strokeLinejoin="round"
              fill="rgba(245,184,46,0.14)"
            />
            <circle
              cx="20"
              cy="10.5"
              r="2.3"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="1.8"
              fill="rgba(245,184,46,0.3)"
            />
            <path
              d="M6.5 29.5H33.5"
              stroke={`url(#gold3d-${type})`}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M14 19.5C15.5 17.8 17.6 17 20 17"
              stroke="#FFF0B8"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          </>
        )}
      </svg>
    </div>
  );
}

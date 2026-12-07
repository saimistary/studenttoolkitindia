interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 rounded-xl shadow-sm"
      >
        <rect width="64" height="64" rx="16" fill="#1E40AF" />
        <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#stiLogoGrad)" />
        {/* Graduation cap */}
        <path d="M32 12L52 20.5L32 29L12 20.5L32 12Z" fill="#FFFFFF" />
        <path
          d="M46.5 23.2V30.8C46.5 30.8 40.8 34.8 32 34.8C23.2 34.8 17.5 30.8 17.5 30.8V23.2"
          stroke="#DBEAFE"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50.5 21V32.5"
          stroke="#93C5FD"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="50.5" cy="34" r="2.1" fill="#93C5FD" />
        {/* Open book */}
        <path
          d="M15 39C15 37.5 16.5 36.6 18 37C22.4 38.2 27.5 39.4 32 42C36.5 39.4 41.6 38.2 46 37C47.5 36.6 49 37.5 49 39V49.2C49 50.5 47.8 51.4 46.5 51C42 49.7 36.5 48.8 32 51.2C27.5 48.8 22 49.7 17.5 51C16.2 51.4 15 50.5 15 49.2V39Z"
          fill="#EFF6FF"
        />
        <path
          d="M32 42V51.2"
          stroke="#2563EB"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient
            id="stiLogoGrad"
            x1="6"
            y1="6"
            x2="58"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Student Toolkit{' '}
            <span className="text-blue-600">India</span>
          </span>
          <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
            Free Academic Utilities
          </span>
        </span>
      )}
    </span>
  );
}

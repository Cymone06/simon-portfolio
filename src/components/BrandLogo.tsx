interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-8 w-8" }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" className="fill-zinc-950 dark:fill-white" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        className="stroke-zinc-800 dark:stroke-zinc-200"
        strokeWidth="2"
      />
      {/* Stylized S + O geometric monogram */}
      <path
        d="M27.5 23.5C27.5 21.567 25.933 20 24 20H18.5C16.567 20 15 21.567 15 23.5C15 25.433 16.567 27 18.5 27H24C25.933 27 27.5 28.567 27.5 30.5V39.5C27.5 41.433 25.933 43 24 43H18.5C16.567 43 15 41.433 15 39.5"
        className="stroke-white dark:stroke-zinc-950"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="34"
        y="20"
        width="15"
        height="23"
        rx="7.5"
        className="stroke-white dark:stroke-zinc-950"
        strokeWidth="4.2"
      />
      <circle cx="49" cy="43" r="3" fill="#10b981" />
    </svg>
  );
}

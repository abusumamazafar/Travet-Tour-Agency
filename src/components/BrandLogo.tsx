interface BrandLogoProps {
  compact?: boolean;
  lightText?: boolean;
}

export function BrandLogo({ compact = false, lightText = true }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          fill="#064E3B"
          stroke="#D6AD60"
          strokeWidth="2"
        />
        <path
          d="M32 11C21.5 11 15 19 15 29.5V51H49V29.5C49 19 42.5 11 32 11Z"
          stroke="#D6AD60"
          strokeWidth="2.2"
        />
        <path
          d="M32 16.5C30 16.5 28.4 18.1 28.4 20.1C28.4 22.1 30 23.7 32 23.7C33.2 23.7 34.3 23.1 34.9 22.2C33.8 22.5 32.5 21.8 32.1 20.7C31.7 19.4 32.4 18 33.7 17.6C33.2 16.9 32.6 16.5 32 16.5Z"
          fill="#D6AD60"
        />
        <rect
          x="24"
          y="28"
          width="16"
          height="16"
          rx="1.5"
          fill="#0B1730"
          stroke="#D6AD60"
          strokeWidth="1.8"
        />
        <path d="M24 33.5H40" stroke="#D6AD60" strokeWidth="1.8" />
        <path d="M29.5 44V37.5H34.5V44" stroke="#D6AD60" strokeWidth="1.5" />
      </svg>
      <span
        className={`font-display text-xl sm:text-[22px] font-semibold tracking-tight whitespace-nowrap ${
          lightText ? 'text-[#F8FAFC]' : 'text-[#0B1730]'
        }`}
      >
        {compact ? 'Karwan e Hermain' : 'Karwan e Hermain Travels & Tours'}
      </span>
    </span>
  );
}

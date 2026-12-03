interface BrandLogoProps {
  compact?: boolean;
  lightText?: boolean;
  size?: 'header' | 'footer';
}

export function BrandLogo({ size = 'header' }: BrandLogoProps) {
  const badgeDims =
    size === 'footer'
      ? 'w-20 h-20 rounded-2xl p-2'
      : 'w-12 h-12 sm:w-14 sm:h-14 rounded-xl p-1.5';

  return (
    <span className="inline-flex items-center whitespace-nowrap shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center bg-white/95 ring-1 ring-[#D6AD60]/70 shadow-md shrink-0 ${badgeDims}`}
      >
        <img
          src="/assets/aistudio/12_475a68ff.png"
          alt="KHT Official Logo"
          className="w-full h-full object-contain"
        />
      </span>
    </span>
  );
}

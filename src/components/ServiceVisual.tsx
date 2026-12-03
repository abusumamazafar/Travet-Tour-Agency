import { SmartImage } from './SmartImage.tsx';

interface ServiceVisualProps {
  imageUrl: string;
  alt: string;
  title: string;
  className?: string;
}

export function ServiceVisual({
  imageUrl,
  alt,
  title,
  className = 'w-full h-56 object-cover',
}: ServiceVisualProps) {
  if (imageUrl === 'vector-visa') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#0B1730] via-[#064E3B] to-[#087A57] flex items-center justify-center p-6 ${className}`}
      >
        <svg
          viewBox="0 0 360 220"
          className="w-full h-full max-w-[320px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="38"
            y="24"
            width="156"
            height="172"
            rx="12"
            fill="#064E3B"
            stroke="#D6AD60"
            strokeWidth="1.6"
          />
          <rect
            x="54"
            y="42"
            width="124"
            height="136"
            rx="6"
            stroke="rgba(214,173,96,0.35)"
            strokeWidth="1"
          />
          <circle cx="116" cy="96" r="26" stroke="#D6AD60" strokeWidth="1.6" />
          <path
            d="M116 70C106 70 98 81 98 96C98 111 106 122 116 122M116 70C126 70 134 81 134 96C134 111 126 122 116 122M90 96H142"
            stroke="#D6AD60"
            strokeWidth="1.2"
          />
          <rect x="82" y="138" width="68" height="6" rx="3" fill="#D6AD60" fillOpacity="0.8" />
          <rect x="92" y="152" width="48" height="4" rx="2" fill="#F8FAFC" fillOpacity="0.45" />
          <rect
            x="166"
            y="46"
            width="156"
            height="128"
            rx="12"
            fill="rgba(248,250,252,0.14)"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.4"
          />
          <path
            d="M190 80H298M190 98H272M190 116H252"
            stroke="#F8FAFC"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="286"
            cy="138"
            r="18"
            fill="#0B1730"
            stroke="#D6AD60"
            strokeWidth="1.8"
          />
          <path
            d="M279 138L284 143L294 132"
            stroke="#D6AD60"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (imageUrl === 'vector-flights') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#0B1730] via-[#102542] to-[#064E3B] flex items-center justify-center p-6 ${className}`}
      >
        <svg
          viewBox="0 0 360 220"
          className="w-full h-full max-w-[320px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M36 160C98 70 250 48 324 128"
            stroke="#D6AD60"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle cx="44" cy="154" r="7" fill="#D6AD60" />
          <circle cx="318" cy="124" r="7" fill="#087A57" stroke="#D6AD60" strokeWidth="2" />
          <rect
            x="48"
            y="168"
            width="64"
            height="20"
            rx="4"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.28)"
          />
          <rect
            x="252"
            y="142"
            width="76"
            height="20"
            rx="4"
            fill="rgba(255,255,255,0.12)"
            stroke="rgba(255,255,255,0.28)"
          />
          <g transform="translate(178 62) rotate(-8)">
            <path
              d="M-24 4L14 -4L28 -18L34 -16L26 -2L40 0L46 -8L50 -6L46 4L50 14L46 16L40 8L26 10L34 24L28 26L14 12L-24 4Z"
              fill="#F8FAFC"
              stroke="#D6AD60"
              strokeWidth="1.4"
            />
          </g>
          <path
            d="M28 196H332"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  return <SmartImage src={imageUrl} alt={alt} className={className} fallbackTitle={title} />;
}

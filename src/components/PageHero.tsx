import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SmartImage } from './SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  whatsappMessage: string;
  primaryAction?: {
    label: string;
    to: string;
  };
}

export function PageHero({
  kicker,
  title,
  description,
  imageUrl,
  imageAlt,
  whatsappMessage,
  primaryAction,
}: PageHeroProps) {
  const { cms, buildWhatsAppUrl } = useCms();

  return (
    <section className="relative min-h-[480px] lg:min-h-[540px] flex items-end pt-44 sm:pt-36 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0B1730]">
      <div className="absolute inset-0">
        <SmartImage
          src={imageUrl}
          alt={imageAlt}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1730]/90 via-[#064E3B]/75 to-[#0B1730]/55"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-[1240px] w-full mx-auto">
        <div className="max-w-3xl rounded-3xl glass-panel-dark p-6 sm:p-9 text-[#F8FAFC]">
          <p className="text-xs sm:text-sm font-medium text-[#D6AD60] mb-2">{kicker}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.12] headline-balance">
            {title}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/85 max-w-2xl">
            {description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {primaryAction && (
              <Link
                to={primaryAction.to}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors whitespace-nowrap"
              >
                {primaryAction.label}
              </Link>
            )}
            <a
              href={buildWhatsAppUrl(
                cms.contactInfo.whatsappNumbers[0].international,
                whatsappMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

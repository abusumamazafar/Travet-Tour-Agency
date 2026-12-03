import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';

function getContextMessage(pathname: string): string {
  if (pathname.startsWith('/umrah-packages')) {
    return 'Assalam-o-Alaikum, I want information about your Umrah packages.';
  }
  if (pathname.startsWith('/hajj-services')) {
    return 'Assalam-o-Alaikum, I need guidance regarding your Hajj travel services.';
  }
  if (pathname.startsWith('/umrah-visa')) {
    return 'Assalam-o-Alaikum, I need assistance with an Umrah visa.';
  }
  if (pathname.startsWith('/air-ticketing')) {
    return 'Assalam-o-Alaikum, I would like to inquire about flight reservations.';
  }
  if (pathname.startsWith('/hotel-reservations')) {
    return 'Assalam-o-Alaikum, I want to inquire about hotel reservations.';
  }
  if (pathname.startsWith('/pilgrim-transportation')) {
    return 'Assalam-o-Alaikum, I want to arrange pilgrim transportation in Makkah and Madinah.';
  }
  if (pathname.startsWith('/b2b-partnership')) {
    return 'Assalam-o-Alaikum, I am interested in B2B travel-agent partnership.';
  }
  return 'Assalam-o-Alaikum, I want information about your Umrah packages and travel services.';
}

export function FloatingWhatsApp() {
  const { cms, buildWhatsAppUrl } = useCms();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const prefilled = getContextMessage(location.pathname);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Choose WhatsApp Contact Number"
          className="w-80 max-w-[calc(100vw-2rem)] rounded-2xl glass-nav-scrolled p-4 text-[#F8FAFC] shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-white/15">
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                WhatsApp Travel Desk
              </h3>
              <p className="text-xs text-[#F8FAFC]/75 mt-0.5">
                Select a direct advisor number to start your chat.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp selector"
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/80"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {cms.contactInfo.whatsappNumbers.map((item) => (
              <a
                key={item.international}
                href={buildWhatsAppUrl(item.international, prefilled)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#064E3B]/80 hover:bg-[#087A57] border border-white/20 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold font-mono-tabular text-white">
                    {item.display}
                  </p>
                  <p className="text-xs text-[#F8FAFC]/75">{item.label}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#D6AD60] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Chat on WhatsApp"
        className="inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-2xl bg-[#064E3B] hover:bg-[#087A57] text-white border border-[#D6AD60]/60 shadow-xl transition-colors duration-150 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 text-[#D6AD60] shrink-0" aria-hidden="true" />
        <span className="text-sm font-semibold whitespace-nowrap">WhatsApp</span>
      </button>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';
import { useCms } from '../context/CmsContext.tsx';

const OTHER_SERVICES = [
  { label: 'Umrah Visa', to: '/umrah-visa' },
  { label: 'Air Ticketing', to: '/air-ticketing' },
  { label: 'Hotel Reservations', to: '/hotel-reservations' },
  { label: 'Pilgrim Transportation', to: '/pilgrim-transportation' },
];

export function Header() {
  const { cms, buildWhatsAppUrl } = useCms();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleBookNow = () => {
    navigate('/contact');
  };

  const isActive = (path: string) => location.pathname === path;
  const isOtherServiceActive = OTHER_SERVICES.some((item) => item.to === location.pathname);

  return (
    <header className="fixed top-2 sm:top-3 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-[1380px] mx-auto space-y-2 pointer-events-auto">
        {/* TOP CONTACT BAR ABOVE HEADER (EQUAL WIDTH) */}
        <div
          aria-label="Direct Contact Information"
          className={`rounded-xl px-4 sm:px-6 py-2 transition-all duration-200 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs sm:text-[13px] text-[#F8FAFC] ${
            scrolled ? 'glass-nav-scrolled' : 'glass-nav-hero'
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {cms.contactInfo.whatsappNumbers.map((num) => (
              <a
                key={num.international}
                href={`tel:+${num.international}`}
                className="inline-flex items-center gap-1.5 font-semibold font-mono-tabular text-white hover:text-[#D6AD60] transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#D6AD60] shrink-0" aria-hidden="true" />
                <span>{num.display}</span>
              </a>
            ))}
            <a
              href={`mailto:${cms.contactInfo.email}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#D6AD60] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#D6AD60] shrink-0" aria-hidden="true" />
              <span>{cms.contactInfo.email}</span>
            </a>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              cms.contactInfo.headOffice.mapsQuery
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]/90 hover:text-[#D6AD60] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D6AD60] shrink-0" aria-hidden="true" />
            <span>30 Davis Road, Opposite Al Malik Plaza, Lahore</span>
          </a>
        </div>

        <div
          className={`rounded-2xl transition-all duration-200 ${
            scrolled ? 'glass-nav-scrolled' : 'glass-nav-hero'
          }`}
        >
          <div className="h-[72px] px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 focus-visible:rounded-lg"
            aria-label="Karwan e Hermain Travels & Tours Home"
          >
            <BrandLogo compact lightText />
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13.5px] font-medium text-[#F8FAFC]/90"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                isActive('/')
                  ? 'border-[#D6AD60] text-white'
                  : 'border-transparent hover:text-[#D6AD60]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                isActive('/about')
                  ? 'border-[#D6AD60] text-white'
                  : 'border-transparent hover:text-[#D6AD60]'
              }`}
            >
              About Us
            </Link>
            <Link
              to="/umrah-packages"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                location.pathname.startsWith('/umrah-packages')
                  ? 'border-[#D6AD60] text-white'
                  : 'border-transparent hover:text-[#D6AD60]'
              }`}
            >
              Umrah Packages
            </Link>
            <Link
              to="/hajj-services"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                isActive('/hajj-services')
                  ? 'border-[#D6AD60] text-white'
                  : 'border-transparent hover:text-[#D6AD60]'
              }`}
            >
              Hajj Services
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isOtherServiceActive
                    ? 'border-[#D6AD60] text-white'
                    : 'border-transparent hover:text-[#D6AD60]'
                }`}
              >
                <span>Other Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-56 rounded-xl glass-nav-scrolled p-2 shadow-2xl"
                >
                  {OTHER_SERVICES.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={`block px-3.5 py-2.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                        isActive(item.to)
                          ? 'bg-[#064E3B] text-[#D6AD60] font-semibold'
                          : 'text-[#F8FAFC]/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/b2b-partnership"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                isActive('/b2b-partnership')
                  ? 'border-[#D6AD60] text-white'
                  : 'border-transparent hover:text-[#D6AD60]'
              }`}
            >
              B2B Partnership
            </Link>
            <Link
              to="/contact"
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                isActive('/contact')
                  ? 'border-[#D6AD60] text-white'
                  : 'border-transparent hover:text-[#D6AD60]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookNow}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/15 px-4 py-4 space-y-1 max-h-[78vh] overflow-y-auto">
            <Link
              to="/"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              About Us
            </Link>
            <Link
              to="/umrah-packages"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              Umrah Packages
            </Link>
            <Link
              to="/hajj-services"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              Hajj Services
            </Link>
            <div className="pt-2 pb-1 px-3 text-xs font-medium text-[#D6AD60]">
              Other Travel Services
            </div>
            {OTHER_SERVICES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block px-5 py-2 rounded-lg text-sm text-white/90 hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/b2b-partnership"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              B2B Partnership
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              Contact Us
            </Link>

            <div className="pt-3 mt-2 border-t border-white/15 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleBookNow();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold"
              >
                Book Now
              </button>
              <div className="grid grid-cols-2 gap-2">
                {cms.contactInfo.whatsappNumbers.map((num) => (
                  <a
                    key={num.international}
                    href={buildWhatsAppUrl(
                      num.international,
                      'Assalam-o-Alaikum, I would like travel assistance from Karwan e Hermain Travels & Tours.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#064E3B] border border-white/20 text-xs font-medium text-white"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D6AD60]" aria-hidden="true" />
                    <span>WhatsApp {num.display}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </header>
  );
}

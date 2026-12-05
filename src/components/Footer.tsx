import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';
import { useCms } from '../context/CmsContext.tsx';

export function Footer() {
  const { cms } = useCms();
  const { contactInfo } = cms;

  const mapsUrl = (query: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <footer className="bg-[#0B1730] text-[#F8FAFC] border-t border-white/15">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Company */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo compact={false} lightText size="footer" />
            </Link>
            <p className="text-sm leading-relaxed text-[#F8FAFC]/75 max-w-sm">
              {contactInfo.tagline} Dedicated guidance for Umrah packages, Hajj arrangements,
              visa documentation, air ticketing, Makkah &amp; Madinah hotel reservations,
              pilgrim transport, and B2B agency partnerships.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {contactInfo.socialLinks.facebook.startsWith('http') && (
                <a
                  href={contactInfo.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-white hover:border-[#D6AD60] hover:text-[#D6AD60] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              )}
              {contactInfo.socialLinks.instagram.startsWith('http') && (
                <a
                  href={contactInfo.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-white hover:border-[#D6AD60] hover:text-[#D6AD60] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 stroke-current fill-none shrink-0"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>
              )}
              {contactInfo.socialLinks.linkedin.startsWith('http') && (
                <a
                  href={contactInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-white hover:border-[#D6AD60] hover:text-[#D6AD60] transition-colors"
                >
                  <span>LinkedIn</span>
                </a>
              )}
              {contactInfo.socialLinks.youtube.startsWith('http') && (
                <a
                  href={contactInfo.socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-medium text-white hover:border-[#D6AD60] hover:text-[#D6AD60] transition-colors"
                >
                  <span>YouTube</span>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#D6AD60]">Quick Links</h2>
            <ul className="space-y-2.5 text-sm text-[#F8FAFC]/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/umrah-packages" className="hover:text-white transition-colors">
                  Umrah Packages
                </Link>
              </li>
              <li>
                <Link to="/hajj-services" className="hover:text-white transition-colors">
                  Hajj Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#D6AD60]">Our Services</h2>
            <ul className="space-y-2.5 text-sm text-[#F8FAFC]/80">
              <li>
                <Link to="/umrah-visa" className="hover:text-white transition-colors">
                  Umrah Visa
                </Link>
              </li>
              <li>
                <Link to="/air-ticketing" className="hover:text-white transition-colors">
                  Air Ticketing
                </Link>
              </li>
              <li>
                <Link to="/hotel-reservations" className="hover:text-white transition-colors">
                  Hotel Reservations
                </Link>
              </li>
              <li>
                <Link to="/pilgrim-transportation" className="hover:text-white transition-colors">
                  Pilgrim Transportation
                </Link>
              </li>
              <li>
                <Link to="/b2b-partnership" className="hover:text-white transition-colors">
                  B2B Partnership
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#D6AD60]">
              Contact &amp; Offices
            </h2>
            <div className="space-y-3 text-sm text-[#F8FAFC]/85">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D6AD60] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-[#D6AD60] transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D6AD60] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {contactInfo.whatsappNumbers.map((num) => (
                    <a
                      key={num.international}
                      href={`tel:+${num.international}`}
                      className="font-mono-tabular hover:text-[#D6AD60] transition-colors"
                    >
                      {num.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-2 space-y-3 border-t border-white/10">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6AD60] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{contactInfo.headOffice.label}</p>
                    <p className="text-xs text-[#F8FAFC]/75 mt-0.5">
                      {contactInfo.headOffice.address}
                    </p>
                    <a
                      href={mapsUrl(contactInfo.headOffice.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#D6AD60] hover:underline mt-1"
                    >
                      <span>View Lahore Office on Google Maps</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D6AD60] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{contactInfo.siteOffice.label}</p>
                    <p className="text-xs text-[#F8FAFC]/75 mt-0.5">
                      {contactInfo.siteOffice.address}
                    </p>
                    <a
                      href={mapsUrl(contactInfo.siteOffice.mapsQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#D6AD60] hover:underline mt-1"
                    >
                      <span>View Depalpur Office on Google Maps</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8FAFC]/65">
          <p>© 2026 Karwan e Hermain Travels &amp; Tours. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/admin" className="hover:text-[#D6AD60] transition-colors">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

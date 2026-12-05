import { Check, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { ServiceInquiryForm } from '../components/ServiceInquiryForm.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';

export function ContactPage() {
  const { cms, buildWhatsAppUrl } = useCms();
  const { contactInfo } = cms;

  const offices = [contactInfo.headOffice, contactInfo.siteOffice];

  return (
    <main>
      <SeoHead
        title="Contact Us | Karwan e Hermain Travels & Tours (Lahore & Depalpur)"
        description="Contact Karwan e Hermain Travels & Tours by phone (0300 4509758, 0307 4113923), email (khtrwp@yahoo.com), WhatsApp, or visit our Lahore Head Office and Depalpur Site Office."
        canonicalPath="/contact"
      />

      <PageHero
        kicker="Direct Travel Consultation"
        title="Contact Our Travel Experts"
        description="Reach out for Umrah packages, Hajj guidance, visa documentation, hotel reservations, air tickets, pilgrim transport, or B2B travel partnerships."
        imageUrl={IMAGE_PATHS.sunsetHaram}
        imageAlt="Masjid al-Haram at sunset"
        whatsappMessage="Assalam-o-Alaikum, I would like to speak with a travel advisor at Karwan e Hermain Travels & Tours."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#0B1730] text-[#F8FAFC] p-7 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#D6AD60]">Direct Channels</p>
                <h2 className="font-display text-3xl font-semibold text-white mt-1">
                  Connect With Us
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D6AD60] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#F8FAFC]/65">Official Email</p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-medium text-white hover:text-[#D6AD60] transition-colors"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D6AD60] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-xs text-[#F8FAFC]/65">Phone Numbers (Click to Call)</p>
                    <div className="flex flex-col gap-1">
                      {contactInfo.whatsappNumbers.map((num) => (
                        <a
                          key={num.international}
                          href={`tel:+${num.international}`}
                          className="font-mono-tabular font-medium text-white hover:text-[#D6AD60] transition-colors"
                        >
                          {num.display} — <span className="font-sans text-xs text-[#F8FAFC]/75">{num.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 text-[#D6AD60] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <p className="text-xs text-[#F8FAFC]/65">WhatsApp Advisors</p>
                    <div className="flex flex-wrap gap-2">
                      {contactInfo.whatsappNumbers.map((num) => (
                        <a
                          key={num.international}
                          href={buildWhatsAppUrl(
                            num.international,
                            'Assalam-o-Alaikum, I would like travel assistance from Karwan e Hermain Travels & Tours.'
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#064E3B] border border-white/20 text-xs font-semibold text-white hover:bg-[#087A57] transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#D6AD60]" aria-hidden="true" />
                          <span className="font-mono-tabular">{num.display}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-white/15 space-y-2.5">
                  <p className="text-xs text-[#F8FAFC]/65">Official Social Channels</p>
                  <div className="flex flex-wrap gap-2.5">
                    {contactInfo.socialLinks.facebook.startsWith('http') && (
                      <a
                        href={contactInfo.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white hover:border-[#D6AD60] hover:text-[#D6AD60] transition-colors"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-3.5 h-3.5 fill-current shrink-0"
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
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white hover:border-[#D6AD60] hover:text-[#D6AD60] transition-colors"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-3.5 h-3.5 stroke-current fill-none shrink-0"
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
                  </div>
                </div>
              </div>
            </div>

            {offices.map((office) => (
              <div key={office.label} className="rounded-3xl glass-card-light p-6 space-y-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
                      {office.label}
                    </h3>
                    <p className="text-sm text-[#0B1730]/80 mt-1">{office.address}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        office.mapsQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] hover:underline mt-2"
                    >
                      <span>Open Directions in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#0B1730]/10 h-52 bg-[#0B1730]/5">
                  <iframe
                    title={`Map for ${office.label}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      office.mapsQuery
                    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-8 lg:sticky lg:top-24">
            <div className="rounded-3xl glass-card-light p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 rounded-2xl overflow-hidden">
                <SmartImage
                  src={IMAGE_PATHS.illusB2bTransport}
                  alt="Editorial illustration of travel consultation desk and Haramain fleet coordination"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087A57]">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Before You Visit or Call</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  Prepare for a Fast, Clear Consultation
                </h2>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#0B1730]/80">
                  {[
                    'Keep passport copies or validity dates handy for each traveler',
                    'Share approximate departure window and preferred airport',
                    'Specify Double, Triple, Quad, or elderly-friendly room needs',
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#087A57] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ServiceInquiryForm
              inquiryType="contact"
              serviceName="General Travel & Pilgrimage Consultation"
              sourcePage="/contact"
              defaultNotesPlaceholder="Tell us which service you need (Umrah, Hajj, Visa, Flights, Hotels, Transport, or B2B) and preferred travel dates"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

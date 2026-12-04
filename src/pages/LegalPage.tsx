import { ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <main>
      <SeoHead
        title={
          isPrivacy
            ? 'Privacy Policy | Karwan e Hermain Travels & Tours'
            : 'Terms & Conditions | Karwan e Hermain Travels & Tours'
        }
        description={
          isPrivacy
            ? 'Privacy Policy outlining how Karwan e Hermain Travels & Tours collects, protects, and uses inquiry and travel documentation details.'
            : 'Terms and Conditions governing inquiries, sample packages, reservations, and travel coordination with Karwan e Hermain Travels & Tours.'
        }
        canonicalPath={isPrivacy ? '/privacy-policy' : '/terms-and-conditions'}
      />

      <PageHero
        kicker="Legal & Governance"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        description={
          isPrivacy
            ? 'How Karwan e Hermain Travels & Tours safeguards traveler inquiries, passport documentation details, and business partner contact records.'
            : 'Important terms governing travel consultations, sample package templates, airline ticketing, and hospitality reservations.'
        }
        imageUrl={IMAGE_PATHS.heroHaram}
        imageAlt="Masjid al-Haram in Makkah"
        whatsappMessage="Assalam-o-Alaikum, I have a question regarding your travel policies."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="rounded-3xl glass-card-light p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 rounded-2xl overflow-hidden">
              <SmartImage
                src={IMAGE_PATHS.illusVisa}
                alt="Editorial illustration of verified travel documentation and passport care"
                className="w-full h-44 object-cover"
              />
            </div>
            <div className="md:col-span-7 space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087A57]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Traveler Clarity &amp; Governance</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                {isPrivacy
                  ? 'Committed to Responsible Handling of Your Travel Records'
                  : 'Transparent Booking Policies & Written Confirmations'}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-[#0B1730]/75">
                {isPrivacy
                  ? 'Passport details, family certificates, and inquiry notes are collected exclusively to prepare accurate quotes, visa files, and confirmed travel arrangements.'
                  : 'All online package templates are customizable frameworks. Final hotel properties, flight itineraries, and fare conditions are confirmed in writing prior to payment.'}
              </p>
            </div>
          </div>

          <div className="rounded-3xl glass-card-light p-7 sm:p-11 space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#0B1730]/85">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  1. Information We Collect
                </h2>
                <p className="mt-2">
                  When you submit a travel inquiry, B2B partnership application, or contact
                  request, Karwan e Hermain Travels &amp; Tours collects the contact details and
                  trip preferences you voluntarily provide—such as your name, mobile/WhatsApp
                  number, email address, departure city, and travel requirements.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  2. Purpose of Collection
                </h2>
                <p className="mt-2">
                  Your information is used strictly to prepare requested travel quotes, coordinate
                  visa documentation checklists, arrange hotel reservations and flight options,
                  and communicate with you regarding your travel or B2B partnership inquiry.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  3. Data Sharing &amp; Confidentiality
                </h2>
                <p className="mt-2">
                  We do not sell or rent personal contact records. Relevant traveler information is
                  shared only with authorized airlines, hospitality partners, ground transport
                  coordinators, or official visa processing portals when required to fulfill a
                  confirmed travel arrangement.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  4. Browser Preferences
                </h2>
                <p className="mt-2">
                  This website uses minimal local browser storage to remember your cookie consent
                  acknowledgment. Admin staff sessions are authenticated using short-lived
                  in-memory session tokens.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  5. Contact Regarding Privacy
                </h2>
                <p className="mt-2">
                  To update or request removal of an inquiry record, contact us at{' '}
                  <a href="mailto:khtrwp@yahoo.com" className="text-[#064E3B] font-semibold underline">
                    khtrwp@yahoo.com
                  </a>{' '}
                  or call 0300 4509758 / 0307 4113923.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  1. Sample Packages &amp; Quotations
                </h2>
                <p className="mt-2">
                  Umrah package listings displayed on this website serve as illustrative sample
                  templates. Final availability, hotel property assignments, room configurations,
                  flight schedules, and pricing are confirmed in writing upon consultation.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  2. Visa &amp; Regulatory Approvals
                </h2>
                <p className="mt-2">
                  Karwan e Hermain Travels &amp; Tours assists with visa documentation checks and
                  application filing; however, visa issuance and entry rules remain subject to the
                  official policies and decisions of the relevant authorities of the Kingdom of
                  Saudi Arabia and other destination countries.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  3. Airline &amp; Hotel Policies
                </h2>
                <p className="mt-2">
                  Airlines and hotels operate under their own fare rules, baggage limits, check-in
                  times, and modification or cancellation policies. Our team explains applicable
                  terms prior to ticket issuance or hotel confirmation.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  4. Traveler Responsibilities
                </h2>
                <p className="mt-2">
                  Travelers are responsible for ensuring passport validity, accurate spelling of
                  names matching travel documents, and timely arrival for flights and ground
                  transfers.
                </p>
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                  5. Offices &amp; Jurisdiction
                </h2>
                <p className="mt-2">
                  Karwan e Hermain Travels &amp; Tours operates from 30 Davis Road, Opposite Al
                  Malik Plaza, Lahore, and Model Town, Katchery Road, Depalpur, District Okara,
                  Pakistan.
                </p>
              </div>
            </>
          )}
          </div>
        </div>
      </section>
    </main>
  );
}

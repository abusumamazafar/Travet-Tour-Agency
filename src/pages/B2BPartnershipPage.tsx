import { useState, type FormEvent } from 'react';
import { Briefcase, Check, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';

const B2B_SERVICE_OPTIONS = [
  'Umrah Package Coordination',
  'Umrah Visa Processing Assistance',
  'Makkah & Madinah Hotel Reservations',
  'International & Domestic Air Ticketing',
  'Pilgrim Ground Transportation',
  'Group & Family Custom Itineraries',
];

const B2B_FAQS = [
  {
    question: 'Who can apply for a B2B travel partner account?',
    answer:
      'Registered travel agencies, tour operators, and independent travel consultants across Pakistan looking for reliable Umrah, hotel, visa, ticketing, and transport coordination.',
  },
  {
    question: 'Is a DTS or IATA license mandatory to inquire?',
    answer:
      'You may include your travel agency license or DTS details if applicable, or discuss your agency profile directly with our B2B onboarding desk.',
  },
  {
    question: 'How quickly does the B2B team respond after registration?',
    answer:
      'Our B2B coordination desk reviews new partner registrations promptly and reaches out via WhatsApp, phone, or email to discuss your agency requirements.',
  },
];

export function B2BPartnershipPage() {
  const { cms, buildWhatsAppUrl } = useCms();

  const [agencyName, setAgencyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [city, setCity] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [licenseDetails, setLicenseDetails] = useState('');
  const [servicesRequired, setServicesRequired] = useState<string[]>([
    'Umrah Package Coordination',
    'Makkah & Madinah Hotel Reservations',
  ]);
  const [message, setMessage] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setServicesRequired((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !agencyName.trim() ||
      !contactPerson.trim() ||
      !city.trim() ||
      !businessAddress.trim() ||
      mobileNumber.trim().length < 7
    ) {
      setError('Please complete all required agency, city, address, and contact fields.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!consentGiven) {
      setError('Please confirm consent for Karwan e Hermain Travels & Tours to contact you.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/b2b', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agencyName: agencyName.trim(),
          contactPerson: contactPerson.trim(),
          city: city.trim(),
          businessAddress: businessAddress.trim(),
          mobileNumber: mobileNumber.trim(),
          whatsappNumber: whatsappNumber.trim() || mobileNumber.trim(),
          email: email.trim(),
          licenseDetails: licenseDetails.trim(),
          servicesRequired,
          message: message.trim(),
          consentGiven,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        application?: { referenceCode: string };
      };
      if (!res.ok || !data.application) {
        setError(data.error || 'Could not submit B2B registration. Please try WhatsApp.');
      } else {
        setSubmittedRef(data.application.referenceCode);
      }
    } catch {
      setError('Network error submitting application. Please message our B2B desk on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const b2bWhatsappText = `Assalam-o-Alaikum, I am interested in B2B travel-agent partnership. Agency: ${agencyName || 'Travel Agency'}, Contact: ${contactPerson || ''}, City: ${city || ''}, Services: ${servicesRequired.join(', ')}.`;

  const inputClass =
    'w-full rounded-xl bg-white/95 border border-[#0B1730]/15 px-3.5 py-2.5 text-sm text-[#0B1730] placeholder:text-[#0B1730]/45 focus:border-[#064E3B] focus:outline-none';
  const labelClass = 'block text-xs font-semibold text-[#0B1730]/80 mb-1.5';

  return (
    <main>
      <SeoHead
        title="B2B Travel Agent Partnership Pakistan | Karwan e Hermain Travels & Tours"
        description="Partner with Karwan e Hermain Travels & Tours for B2B Umrah packages, Makkah & Madinah hotel reservations, visa coordination, air ticketing, and pilgrim transportation."
        canonicalPath="/b2b-partnership"
      />

      <PageHero
        kicker="B2B Travel Agent Network · Pakistan"
        title="Grow Your Travel Business with Karwan e Hermain"
        description="Join our B2B partner network for dependable Umrah package coordination, visa processing assistance, Makkah & Madinah hotel reservations, air ticketing, and ground transport."
        imageUrl={IMAGE_PATHS.b2bOffice}
        imageAlt="Modern travel agency partnership workspace"
        whatsappMessage="Assalam-o-Alaikum, I am interested in B2B travel-agent partnership."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-3xl bg-gradient-to-br from-[#064E3B] to-[#0B1730] text-[#F8FAFC] p-7 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D6AD60]">
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>Why Partner With Us</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-white">
                Built for Travel Agents Across Pakistan
              </h2>
              <p className="text-sm leading-relaxed text-[#F8FAFC]/85">
                Whether your agency serves walk-in pilgrims in Punjab, Sindh, KPK, or corporate
                travelers nationwide, our B2B desk delivers responsive coordination without
                unnecessary friction.
              </p>
              <ul className="space-y-2.5 text-sm text-[#F8FAFC]/90 pt-2">
                {[
                  'Umrah package & custom itinerary coordination',
                  'Visa documentation review & filing assistance',
                  'Makkah & Madinah hotel inventory guidance',
                  'Group & individual flight ticketing support',
                  'Dedicated pilgrim airport & inter-city transfers',
                  'Direct advisor support via phone & WhatsApp',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#D6AD60] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-white/15">
                <a
                  href={buildWhatsAppUrl(
                    cms.contactInfo.whatsappNumbers[1].international,
                    b2bWhatsappText
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Discuss B2B Partnership on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
                Partner Questions
              </h3>
              <FaqAccordion items={B2B_FAQS} />
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedRef ? (
              <div className="rounded-3xl glass-card-light p-8 sm:p-10 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#064E3B]/10 text-[#064E3B]">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#0B1730]">
                  Partner Application Received ({submittedRef})
                </h2>
                <p className="text-sm text-[#0B1730]/75 max-w-lg mx-auto leading-relaxed">
                  Thank you for applying to the Karwan e Hermain B2B network. Our agency
                  coordination team has recorded your registration and will reach out shortly.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  {cms.contactInfo.whatsappNumbers.map((num) => (
                    <a
                      key={num.international}
                      href={buildWhatsAppUrl(num.international, b2bWhatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                      <span>WhatsApp {num.display}</span>
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#0B1730]/20 text-sm font-medium text-[#0B1730] cursor-pointer"
                  >
                    Submit Another Agency
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl glass-card-light p-6 sm:p-9 space-y-5"
                noValidate
              >
                <div>
                  <p className="text-xs font-semibold text-[#087A57] mb-1">
                    Travel Agency Registration
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#0B1730]">
                    Register as a B2B Travel Partner
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-agency" className={labelClass}>
                      Agency Name *
                    </label>
                    <input
                      id="b2b-agency"
                      type="text"
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      placeholder="Registered travel agency name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-person" className={labelClass}>
                      Owner / Contact Person *
                    </label>
                    <input
                      id="b2b-person"
                      type="text"
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="Full name"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-city" className={labelClass}>
                      City *
                    </label>
                    <input
                      id="b2b-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore, Multan, Faisalabad"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-license" className={labelClass}>
                      Travel Agency License Details (if applicable)
                    </label>
                    <input
                      id="b2b-license"
                      type="text"
                      value={licenseDetails}
                      onChange={(e) => setLicenseDetails(e.target.value)}
                      placeholder="DTS / IATA / Registration reference"
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="b2b-address" className={labelClass}>
                      Business Address *
                    </label>
                    <input
                      id="b2b-address"
                      type="text"
                      value={businessAddress}
                      onChange={(e) => setBusinessAddress(e.target.value)}
                      placeholder="Office suite, plaza, street, and sector"
                      className={inputClass}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-mobile" className={labelClass}>
                      Mobile Number *
                    </label>
                    <input
                      id="b2b-mobile"
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="0300 0000000"
                      className={`${inputClass} font-mono-tabular`}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-whatsapp" className={labelClass}>
                      WhatsApp Number
                    </label>
                    <input
                      id="b2b-whatsapp"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="Same as mobile or alternate"
                      className={`${inputClass} font-mono-tabular`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="b2b-email" className={labelClass}>
                      Email Address *
                    </label>
                    <input
                      id="b2b-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="agency@domain.com"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <p className={labelClass}>Services Required</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {B2B_SERVICE_OPTIONS.map((option) => {
                      const checked = servicesRequired.includes(option);
                      return (
                        <label
                          key={option}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                            checked
                              ? 'bg-[#064E3B]/8 border-[#064E3B] text-[#0B1730] font-medium'
                              : 'bg-white/75 border-[#0B1730]/15 text-[#0B1730]/80'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleService(option)}
                            className="accent-[#064E3B] w-4 h-4 rounded"
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="b2b-message" className={labelClass}>
                    Additional Message
                  </label>
                  <textarea
                    id="b2b-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share monthly volume expectations, preferred routes, or specific support requests"
                    className={inputClass}
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#0B1730]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="accent-[#064E3B] w-4 h-4 mt-0.5 shrink-0"
                    required
                  />
                  <span>
                    I consent to Karwan e Hermain Travels &amp; Tours contacting our agency via
                    phone, WhatsApp, or email regarding this B2B partnership application.
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="text-xs sm:text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      cms.contactInfo.whatsappNumbers[1].international,
                      b2bWhatsappText
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#064E3B] hover:text-[#087A57]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Discuss Directly on WhatsApp</span>
                  </a>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                    <span>{submitting ? 'Submitting...' : 'Submit B2B Application'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

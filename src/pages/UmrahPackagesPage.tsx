import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Check, FileCheck2, MessageCircle, Plane } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { ServiceInquiryForm } from '../components/ServiceInquiryForm.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';
import type { UmrahCategory } from '../types/cms.ts';

const CATEGORIES: ('All' | UmrahCategory)[] = ['All', 'Economy', 'Standard', 'Premium', 'Family'];

const UMRAH_FAQS = [
  {
    question: 'Are the package prices and hotel names shown online final?',
    answer:
      'The package cards presented here are editable sample templates showing how Economy, Standard, Premium, and Family options are structured. Actual hotel availability, flight fares, and final package quotes are confirmed based on your travel dates and departure city.',
  },
  {
    question: 'Can I customize the number of nights in Makkah and Madinah?',
    answer:
      'Yes. Whether you prefer a 7-night, 10-night, 14-night, or 21-night stay, we tailor the split between Makkah Mukarramah and Madinah Munawwarah around your schedule.',
  },
  {
    question: 'Do you arrange Umrah packages from Lahore, Islamabad, and Karachi?',
    answer:
      'Yes, we coordinate Umrah departures from Lahore, Islamabad, Karachi, Multan, Faisalabad, Sialkot, and Peshawar.',
  },
];

export function UmrahPackagesPage() {
  const { cms, buildWhatsAppUrl } = useCms();
  const [filter, setFilter] = useState<'All' | UmrahCategory>('All');

  const filteredPackages =
    filter === 'All'
      ? cms.packages
      : cms.packages.filter((pkg) => pkg.category === filter);

  return (
    <main>
      <SeoHead
        title="Umrah Packages from Pakistan & Lahore | Karwan e Hermain Travels & Tours"
        description="Explore sample Economy, Standard, Premium, and Family Umrah packages from Lahore, Islamabad, and Karachi with visa, hotel, flight, and transport coordination."
        canonicalPath="/umrah-packages"
      />

      <PageHero
        kicker="Umrah Packages · Pakistan Departures"
        title="Thoughtfully Arranged Umrah Packages"
        description="Choose from Economy, Standard, Premium, and Family Umrah arrangements—each customizable with coordinated visa processing, Makkah & Madinah hotels, flights, and pilgrim transfers."
        imageUrl={IMAGE_PATHS.heroHaram}
        imageAlt="Masjid al-Haram and the Holy Kaaba in Makkah"
        whatsappMessage="Assalam-o-Alaikum, I want information about your Umrah packages."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-8 border-b border-[#0B1730]/10">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#0B1730]">
                Sample Umrah Package Templates
              </h2>
              <p className="text-xs sm:text-sm text-[#0B1730]/70 mt-1">
                Templates below are customizable starting frameworks. Contact our desk for live
                dates and verified hotel availability.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter Umrah packages by category"
              className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#0B1730]/5 border border-[#0B1730]/10"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    filter === cat
                      ? 'bg-[#064E3B] text-white'
                      : 'text-[#0B1730]/75 hover:text-[#0B1730]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="rounded-3xl glass-card-light overflow-hidden flex flex-col"
              >
                <div className="relative h-60">
                  <SmartImage
                    src={pkg.imageUrl}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1730]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <p className="text-xs text-[#D6AD60] font-medium">
                      {pkg.category} · {pkg.isSample ? 'Sample Package Template' : 'Umrah Package'}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {pkg.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#064E3B]">
                      <span>{pkg.durationPlaceholder}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{pkg.pricePlaceholder}</span>
                    </div>
                    <p className="text-sm text-[#0B1730]/80 leading-relaxed">{pkg.summary}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#0B1730]/80 pt-3 border-t border-[#0B1730]/10">
                      <div>
                        <p className="font-semibold text-[#0B1730]">Makkah Hotel</p>
                        <p className="mt-0.5">{pkg.makkahAccommodation}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1730]">Madinah Hotel</p>
                        <p className="mt-0.5">{pkg.madinahAccommodation}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-[#0B1730]/80 pt-2">
                      <span className="inline-flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                        {pkg.flightNote}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Bus className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                        {pkg.transportNote}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                        {pkg.visaNote}
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-xs text-[#0B1730]/80 pt-2 border-t border-[#0B1730]/10">
                      {pkg.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#087A57] mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-3 border-t border-[#0B1730]/10">
                    <Link
                      to={`/umrah-packages/${pkg.slug}`}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors whitespace-nowrap"
                    >
                      View Details
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        cms.contactInfo.whatsappNumbers[0].international,
                        `Assalam-o-Alaikum, I want details and a custom quote for the ${pkg.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#064E3B]/25 text-[#064E3B] text-sm font-semibold hover:bg-[#064E3B]/5 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-gradient-to-br from-[#0B1730] to-[#064E3B] text-[#F8FAFC] p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold text-[#D6AD60]">Itinerary Walkthrough</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white headline-balance">
                  How a Typical Umrah Journey Flows
                </h2>
                <p className="text-sm text-[#F8FAFC]/80 leading-relaxed">
                  Every traveler can customize night splits, arrival airports, and room configurations
                  (Double, Triple, Quad, or Family Suites). Here is how a smooth, balanced Umrah
                  schedule comes together.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    {
                      step: '01',
                      title: 'Departure & Jeddah / Madinah Arrival',
                      text: 'Airport meet-and-assist followed by direct AC coach or private family transfer to your first hotel.',
                    },
                    {
                      step: '02',
                      title: 'First Holy City Stay & Worship',
                      text: 'Settle comfortably near the Haramain with guidance on prayer timings, Zamzam access, and nearby dining.',
                    },
                    {
                      step: '03',
                      title: 'Guided Ziyarat & Inter-City Travel',
                      text: 'Visit historic sites in Makkah & Madinah and travel smoothly via the Hijrah highway or Haramain rail.',
                    },
                    {
                      step: '04',
                      title: 'Second Holy City & Return Home',
                      text: 'Complete your second stay before scheduled airport drop-off aligned with your return flight.',
                    },
                  ].map((phase) => (
                    <div key={phase.step} className="rounded-2xl glass-panel-dark p-4 space-y-1.5">
                      <p className="font-mono-tabular text-xs font-semibold text-[#D6AD60]">
                        Stage {phase.step}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-[#F8FAFC]/75 leading-relaxed">{phase.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                <div className="rounded-2xl overflow-hidden border border-white/20">
                  <SmartImage
                    src={IMAGE_PATHS.illusUmrah}
                    alt="Editorial illustration of Masjid al-Haram courtyard and Kaaba"
                    className="w-full h-52 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-white/20">
                  <SmartImage
                    src={IMAGE_PATHS.illusHotels}
                    alt="Editorial illustration of a comfortable Haramain hotel room"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#087A57] mb-1">Common Questions</p>
                <h2 className="font-display text-3xl font-semibold text-[#0B1730]">
                  Umrah Package Guidance
                </h2>
              </div>
              <FaqAccordion items={UMRAH_FAQS} />
            </div>
            <div className="lg:col-span-6">
              <ServiceInquiryForm
                inquiryType="umrah"
                serviceName="Custom Umrah Package"
                sourcePage="/umrah-packages"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

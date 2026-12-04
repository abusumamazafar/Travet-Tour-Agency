import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, Compass, ExternalLink, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';

export function AboutPage() {
  const { cms } = useCms();
  const { contactInfo } = cms;

  return (
    <main>
      <SeoHead
        title="About Us | Karwan e Hermain Travels & Tours"
        description="Learn about Karwan e Hermain Travels & Tours in Lahore and Depalpur—your trusted partner for Umrah, Hajj guidance, visas, flights, hotels, and B2B travel partnerships."
        canonicalPath="/about"
      />

      <PageHero
        kicker="About Karwan e Hermain Travels & Tours"
        title="Your Spiritual Journey, Our Trusted Responsibility"
        description="Dedicated to serving pilgrims, families, corporate travelers, and partner travel agencies across Pakistan with transparent guidance and coordinated arrangements."
        imageUrl={IMAGE_PATHS.madinahDome}
        imageAlt="Masjid an-Nabawi Green Dome and courtyard in Madinah"
        whatsappMessage="Assalam-o-Alaikum, I would like to learn more about Karwan e Hermain Travels & Tours."
        primaryAction={{ label: 'Explore Umrah Packages', to: '/umrah-packages' }}
      />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#087A57]">Who We Are</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance">
              From Your Doorstep to the Holy Cities
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#0B1730]/80">
              Karwan e Hermain Travels &amp; Tours serves travelers across Pakistan from our Head
              Office on Davis Road in Lahore and our Site Office in Depalpur, District Okara. We
              focus on clear communication, honest consultation, and well-organized travel
              logistics so pilgrims can devote their attention to worship and reflection.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#0B1730]/80">
              Whether preparing a family Umrah itinerary, coordinating Hajj documentation,
              reserving hotels near Masjid al-Haram and Masjid an-Nabawi, issuing international
              flight tickets, or supporting fellow travel agencies through our B2B desk, we handle
              every inquiry individually.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-[#0B1730]/85">
              {[
                'Umrah Packages & Custom Itineraries',
                'Hajj Travel Guidance & Documentation',
                'Umrah Visa Application Coordination',
                'Makkah & Madinah Hotel Reservations',
                'Domestic & International Air Ticketing',
                'B2B Travel Agency Partnership Desk',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#087A57] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl overflow-hidden glass-card-light p-2">
              <SmartImage
                src={IMAGE_PATHS.illusUmrah}
                alt="Editorial illustration of pilgrims walking calmly toward Masjid al-Haram"
                className="w-full h-64 object-cover rounded-2xl"
              />
            </div>
            <div className="rounded-3xl overflow-hidden glass-card-light p-2">
              <SmartImage
                src={IMAGE_PATHS.illusHotels}
                alt="Editorial illustration of Haramain hospitality and comfort"
                className="w-full h-52 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-t border-[#0B1730]/10">
        <div className="max-w-[1240px] mx-auto space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#087A57] mb-1">Our Service Journey</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730]">
              Three Stages of Pilgrim Care
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stage: '01',
                title: 'Pre-Departure Preparation',
                detail:
                  'Clear visa document verification, honest hotel distance explanations, and practical Ihram & packing checklists before you travel.',
              },
              {
                stage: '02',
                title: 'Makkah & Madinah Coordination',
                detail:
                  'Aligned airport pickups, smooth hotel check-in details, inter-city transfers, and optional Ziyarat transport across the Holy Cities.',
              },
              {
                stage: '03',
                title: 'Return & Ongoing Support',
                detail:
                  'Flight reconfirmation reminders, luggage & Zamzam rules clarity, and responsive advisor assistance until you arrive home safely.',
              },
            ].map((item) => (
              <div key={item.stage} className="rounded-2xl glass-card-light p-6 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#064E3B] text-[#D6AD60] font-mono-tabular text-sm font-semibold flex items-center justify-center">
                  {item.stage}
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#0B1730]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#0B1730]/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B1730] text-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#D6AD60] mb-2">Our Principles</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              How We Work With Pilgrims &amp; Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl glass-panel-dark p-7 space-y-3">
              <Compass className="w-6 h-6 text-[#D6AD60]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-white">
                Transparent Guidance
              </h3>
              <p className="text-sm leading-relaxed text-[#F8FAFC]/80">
                We explain hotel distances, room configurations, flight routing, and visa
                requirements clearly before any commitment is finalized.
              </p>
            </div>
            <div className="rounded-2xl glass-panel-dark p-7 space-y-3">
              <Building2 className="w-6 h-6 text-[#D6AD60]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-white">
                Two Physical Offices
              </h3>
              <p className="text-sm leading-relaxed text-[#F8FAFC]/80">
                Meet our team in person in Lahore or Depalpur, or coordinate remotely via phone,
                email, and WhatsApp from anywhere in Pakistan.
              </p>
            </div>
            <div className="rounded-2xl glass-panel-dark p-7 space-y-3">
              <ArrowRight className="w-6 h-6 text-[#D6AD60]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-white">
                End-to-End Coordination
              </h3>
              <p className="text-sm leading-relaxed text-[#F8FAFC]/80">
                From document checks to Jeddah and Madinah airport pickups, every stage connects
                smoothly under one point of contact.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[contactInfo.headOffice, contactInfo.siteOffice].map((office) => (
              <div key={office.label} className="rounded-2xl glass-panel-emerald p-6 sm:p-7 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#D6AD60]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{office.city}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">{office.label}</h3>
                <p className="text-sm text-[#F8FAFC]/85">{office.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    office.mapsQuery
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6AD60] hover:underline pt-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors"
            >
              Contact Our Team
            </Link>
            <Link
              to="/b2b-partnership"
              className="px-6 py-3 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Explore B2B Partnership
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

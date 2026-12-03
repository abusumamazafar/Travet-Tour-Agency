import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Bus,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  Handshake,
  Headphones,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { QuickInquiryWidget } from '../components/QuickInquiryWidget.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { ServiceVisual } from '../components/ServiceVisual.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';
import { HOME_FAQS } from '../data/faqs.ts';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Compass,
    title: 'Personalized Travel Assistance',
    description: 'Travel arrangements tailored to your requirements.',
  },
  {
    icon: Sparkles,
    title: 'Complete Travel Solutions',
    description: 'Umrah, Hajj, flights, hotels, visas and transportation under one roof.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Customer Support',
    description: 'Our team assists you throughout your booking journey.',
  },
  {
    icon: FileCheck2,
    title: 'Convenient Booking Process',
    description: 'Simple inquiry, clear guidance, and organized travel arrangements.',
  },
  {
    icon: HeartHandshake,
    title: 'Pilgrim-Focused Services',
    description: 'We understand the importance of a peaceful and comfortable pilgrimage.',
  },
  {
    icon: Handshake,
    title: 'Trusted Travel Partnership',
    description: 'Professional support for individuals, families, groups and travel agencies.',
  },
];

const BOOKING_STEPS = [
  {
    num: '01',
    title: 'Submit Your Inquiry',
    detail: 'Share your preferred travel dates, city, and group size online or via WhatsApp.',
  },
  {
    num: '02',
    title: 'Discuss Your Requirements',
    detail: 'Speak directly with an advisor to refine hotel proximity, flights, and transport.',
  },
  {
    num: '03',
    title: 'Receive Suitable Travel Options',
    detail: 'Review clear, tailored travel options aligned with your budget and schedule.',
  },
  {
    num: '04',
    title: 'Confirm Your Booking',
    detail: 'Finalize documentation verification, accommodation reservations, and ticketing.',
  },
  {
    num: '05',
    title: 'Prepare for Your Journey',
    detail: 'Receive your travel dossier, itinerary details, and pre-departure support.',
  },
];

export function HomePage() {
  const { cms, buildWhatsAppUrl } = useCms();
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const testimonials = cms.testimonials;
  const activeTestimonial = testimonials[testimonialIndex % Math.max(testimonials.length, 1)];

  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <main>
      <SeoHead
        title="Karwan e Hermain Travels & Tours | Umrah, Hajj & Travel Pakistan"
        description="Umrah packages from Lahore, Karachi & Islamabad, Hajj services, visa processing, Makkah & Madinah hotels, air ticketing, pilgrim transport & B2B agent partnerships."
        canonicalPath="/"
        jsonLd={homeFaqSchema}
      />

      {/* SECTION 1: HERO SECTION */}
      <section className="relative min-h-[680px] lg:min-h-[780px] flex items-center pt-28 pb-24 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0B1730]">
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGE_PATHS.heroHaram}
            alt="Panoramic view of Masjid al-Haram and the Holy Kaaba in Makkah"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#064E3B]/80 via-[#0B1730]/70 to-[#0B1730]/85"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1240px] w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl rounded-3xl glass-panel-dark p-6 sm:p-10 lg:p-12 text-[#F8FAFC]"
          >
            <p className="text-xs sm:text-sm font-medium text-[#D6AD60] mb-3">
              Karwan e Hermain Travels &amp; Tours · {cms.contactInfo.tagline}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-semibold text-white leading-[1.08] tracking-tight headline-balance">
              Begin Your Sacred Journey with Confidence
            </h1>
            <p className="mt-5 text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#F8FAFC]/88 max-w-2xl">
              Experience a seamless and memorable journey to the Holy Cities with Karwan e Hermain
              Travels &amp; Tours. From Umrah and Hajj arrangements to flights, hotels, visas, and
              transportation, we&apos;re here to support every step of your journey.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/umrah-packages"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors whitespace-nowrap"
              >
                <span>Explore Umrah Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Contact Our Travel Experts</span>
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-[#F8FAFC]/85">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D6AD60] shrink-0" aria-hidden="true" />
                <span>Umrah &amp; Hajj Assistance</span>
              </div>
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#D6AD60] shrink-0" aria-hidden="true" />
                <span>Visa Processing</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#D6AD60] shrink-0" aria-hidden="true" />
                <span>Hotel Reservations</span>
              </div>
              <div className="flex items-center gap-2">
                <Bus className="w-4 h-4 text-[#D6AD60] shrink-0" aria-hidden="true" />
                <span>Travel &amp; Transport Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: QUICK INQUIRY / BOOKING WIDGET */}
      <QuickInquiryWidget />

      {/* SECTION 3: WHY CHOOSE US */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#087A57] mb-2">Why Choose Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance">
              Your Journey Deserves Trusted Hands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl glass-card-light p-6 sm:p-7 hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#064E3B]/10 text-[#064E3B] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#0B1730]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B1730]/75">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR CORE SERVICES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1730] to-[#064E3B] text-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#D6AD60] mb-2">
                Our Core Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white headline-balance">
                Complete Travel Solutions Under One Roof
              </h2>
            </div>
            <Link
              to="/contact"
              className="text-sm font-semibold text-[#D6AD60] hover:underline whitespace-nowrap"
            >
              Speak With Our Travel Desk →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cms.services.map((service, idx) => {
              const isWide = idx === 6;
              return (
                <article
                  key={service.id}
                  className={`rounded-3xl glass-panel-dark overflow-hidden flex flex-col ${
                    isWide ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div className={isWide ? 'lg:col-span-5 h-64 lg:h-full' : 'h-52'}>
                    <ServiceVisual
                      imageUrl={service.imageUrl}
                      alt={service.title}
                      title={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`p-6 sm:p-7 flex flex-col justify-between ${
                      isWide ? 'lg:col-span-7 lg:p-9' : 'flex-1'
                    }`}
                  >
                    <div>
                      <p className="text-xs text-[#D6AD60] font-medium mb-1">
                        0{idx + 1}. {service.shortTitle}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#F8FAFC]/80">
                        {service.description}
                      </p>
                      <ul
                        className={`mt-4 grid gap-1.5 text-xs text-[#F8FAFC]/85 ${
                          isWide ? 'sm:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {service.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check
                              className="w-3.5 h-3.5 text-[#D6AD60] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={`/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6AD60] hover:text-[#ebd093] transition-colors"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          cms.contactInfo.whatsappNumbers[0].international,
                          service.whatsappMessage
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#F8FAFC]/75 hover:text-white underline underline-offset-4"
                      >
                        WhatsApp Inquiry
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED UMRAH PACKAGES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#087A57] mb-2">
                Featured Umrah Arrangements
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance">
                Explore Our Umrah Packages
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#0B1730]/70">
                Below are sample Umrah package structures. Exact hotels, flight dates, and rates
                are finalized upon consultation based on your departure city and travel season.
              </p>
            </div>
            <Link
              to="/umrah-packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {cms.packages.slice(0, 4).map((pkg) => (
              <article
                key={pkg.id}
                className="rounded-3xl glass-card-light overflow-hidden flex flex-col"
              >
                <div className="relative h-56">
                  <SmartImage
                    src={pkg.imageUrl}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1730]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <p className="text-xs text-[#D6AD60] font-medium">
                      {pkg.category} · {pkg.isSample ? 'Sample Package Template' : 'Umrah Package'}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-white">{pkg.title}</h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#064E3B]">
                      <span>{pkg.durationPlaceholder}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{pkg.pricePlaceholder}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#0B1730]/80 pt-2 border-t border-[#0B1730]/10">
                      <div>
                        <p className="font-semibold text-[#0B1730]">Makkah Accommodation</p>
                        <p className="mt-0.5">{pkg.makkahAccommodation}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#0B1730]">Madinah Accommodation</p>
                        <p className="mt-0.5">{pkg.madinahAccommodation}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#0B1730]/80 pt-2 border-t border-[#0B1730]/10">
                      <span className="inline-flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                        <span>Flight: {pkg.flightIncluded ? 'Coordinated' : 'Optional'}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Bus className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                        <span>Transport: {pkg.transportIncluded ? 'Included' : 'Optional'}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                        <span>Visa: {pkg.visaIncluded ? 'Assisted' : 'Optional'}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#0B1730]/10">
                    <Link
                      to={`/umrah-packages/${pkg.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors whitespace-nowrap"
                    >
                      <span>View Details</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        cms.contactInfo.whatsappNumbers[0].international,
                        `Assalam-o-Alaikum, I want details and current pricing for the ${pkg.title}.`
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
        </div>
      </section>

      {/* SECTION 6: SACRED DESTINATIONS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B1730] text-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#D6AD60] mb-2">
              Sacred Destinations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white headline-balance">
              Your Journey to the Holy Cities
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <article className="relative rounded-3xl overflow-hidden min-h-[420px] flex items-end p-6 sm:p-8 border border-white/20">
              <SmartImage
                src={IMAGE_PATHS.heroHaram}
                alt="Masjid al-Haram and the Holy Kaaba in Makkah Mukarramah"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1730]/95 via-[#0B1730]/55 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full rounded-2xl glass-panel-dark p-6 space-y-3">
                <p className="text-xs text-[#D6AD60] font-medium">
                  Masjid al-Haram · The Holy Kaaba
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Makkah Mukarramah
                </h3>
                <p className="text-sm text-[#F8FAFC]/85">
                  Umrah and Hajj accommodation options, hotel reservations, Jeddah airport
                  transfers, and guided Makkah Ziyarat transportation.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/hotel-reservations"
                    className="px-4 py-2 rounded-xl bg-[#D6AD60] text-[#0B1730] text-xs font-semibold hover:bg-[#e2be78] transition-colors"
                  >
                    Inquire for Makkah Stay
                  </Link>
                  <Link
                    to="/pilgrim-transportation"
                    className="px-4 py-2 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
                  >
                    Airport &amp; Ziyarat Transfers
                  </Link>
                </div>
              </div>
            </article>

            <article className="relative rounded-3xl overflow-hidden min-h-[420px] flex items-end p-6 sm:p-8 border border-white/20">
              <SmartImage
                src={IMAGE_PATHS.madinahDome}
                alt="Masjid an-Nabawi and the Green Dome in Madinah Munawwarah"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1730]/95 via-[#0B1730]/55 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 w-full rounded-2xl glass-panel-dark p-6 space-y-3">
                <p className="text-xs text-[#D6AD60] font-medium">
                  Masjid an-Nabawi · The Green Dome
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Madinah Munawwarah
                </h3>
                <p className="text-sm text-[#F8FAFC]/85">
                  Markazia hotel reservations near Masjid an-Nabawi, Makkah-to-Madinah transfers,
                  and coordinated Madinah Ziyarat arrangements.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/hotel-reservations"
                    className="px-4 py-2 rounded-xl bg-[#D6AD60] text-[#0B1730] text-xs font-semibold hover:bg-[#e2be78] transition-colors"
                  >
                    Inquire for Madinah Stay
                  </Link>
                  <Link
                    to="/umrah-packages"
                    className="px-4 py-2 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
                  >
                    Explore Umrah Packages
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 7: HOW OUR BOOKING PROCESS WORKS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#087A57] mb-2">
              Simple Five-Step Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance">
              Your Journey Starts with a Simple Inquiry
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div
              className="hidden lg:block absolute top-8 left-12 right-12 h-px bg-[#064E3B]/20"
              aria-hidden="true"
            />
            {BOOKING_STEPS.map((step) => (
              <div key={step.num} className="relative rounded-2xl glass-card-light p-6">
                <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-[#D6AD60] font-mono-tabular text-sm font-semibold flex items-center justify-center mb-4">
                  {step.num}
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0B1730]">{step.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0B1730]/75">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: B2B PARTNERSHIP PROMOTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#064E3B] via-[#064E3B] to-[#0B1730] text-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto rounded-3xl glass-panel-emerald p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D6AD60]">
              <Briefcase className="w-4 h-4" aria-hidden="true" />
              <span>B2B Travel Agent Network · Pakistan</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white headline-balance">
              Grow Your Travel Business with Karwan e Hermain
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#F8FAFC]/85">
              Are you a travel agent or travel agency looking for a reliable partner for Umrah and
              travel arrangements? Join our B2B network and access professional assistance for
              pilgrimage and travel services.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F8FAFC]/90 pt-2">
              {[
                'Umrah Package Coordination',
                'Visa Processing Assistance',
                'Makkah & Madinah Hotel Reservations',
                'International Air Ticketing',
                'Pilgrim Transportation',
                'Dedicated Agent Support',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#D6AD60] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Link
                to="/b2b-partnership"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors whitespace-nowrap"
              >
                <span>Register as a Travel Partner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  cms.contactInfo.whatsappNumbers[1].international,
                  'Assalam-o-Alaikum, I am interested in discussing a B2B travel-agent partnership.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                <span>Discuss B2B Partnership on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 h-72 lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/20">
            <SmartImage
              src={IMAGE_PATHS.b2bOffice}
              alt="Travel consultancy workspace supporting B2B agency partners"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#087A57] mb-2">
                Client Feedback Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance">
                What Our Customers Say
              </h2>
              <p className="mt-1.5 text-xs text-[#0B1730]/65">
                Placeholder layout reserved for verified traveler and agency feedback.
              </p>
            </div>
            {testimonials.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (prev) => (prev - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-xl border border-[#0B1730]/15 flex items-center justify-center text-[#0B1730] hover:bg-[#0B1730]/5 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-xl border border-[#0B1730]/15 flex items-center justify-center text-[#0B1730] hover:bg-[#0B1730]/5 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {activeTestimonial && (
            <div className="rounded-3xl glass-card-light p-7 sm:p-10 max-w-4xl">
              <div className="flex items-center gap-1 text-[#D6AD60] mb-4" aria-label={`Rating: ${activeTestimonial.rating} out of 5`}>
                {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="font-display text-2xl sm:text-3xl text-[#0B1730] leading-snug">
                &ldquo;{activeTestimonial.feedback}&rdquo;
              </blockquote>
              <div className="mt-6 pt-5 border-t border-[#0B1730]/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#0B1730]/75">
                <span className="font-semibold text-[#0B1730]">
                  {activeTestimonial.customerName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#087A57]" aria-hidden="true" />
                  {activeTestimonial.city}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTestimonial.serviceUsed}</span>
                {activeTestimonial.isPlaceholder && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#087A57] font-medium">Sample Placeholder</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 10: FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B1730] text-[#F8FAFC]">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#D6AD60] mb-2">
              Traveler &amp; Partner Guidance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white headline-balance">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={HOME_FAQS} dark />
        </div>
      </section>

      {/* SECTION 11: FINAL CALL TO ACTION */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#064E3B]">
        <div className="absolute inset-0">
          <SmartImage
            src={IMAGE_PATHS.sunsetHaram}
            alt="Masjid al-Haram at sunset in Makkah"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1730]/90 via-[#064E3B]/75 to-[#0B1730]/85"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto rounded-3xl glass-panel-dark p-7 sm:p-11 text-center text-[#F8FAFC]">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white headline-balance">
            Your Sacred Journey Begins with One Conversation
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/85 max-w-xl mx-auto">
            Let Karwan e Hermain Travels &amp; Tours help you plan your journey to the Holy Cities.
            Contact our team today for personalized travel assistance.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl bg-[#D6AD60] text-[#0B1730] text-sm font-semibold hover:bg-[#e2be78] transition-colors whitespace-nowrap"
            >
              Get a Travel Quote
            </Link>
            <a
              href={buildWhatsAppUrl(
                cms.contactInfo.whatsappNumbers[0].international,
                'Assalam-o-Alaikum, I would like personalized travel assistance for my journey.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

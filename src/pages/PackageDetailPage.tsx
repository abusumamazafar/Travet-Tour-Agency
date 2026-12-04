import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bus, Check, FileCheck2, Hotel, MessageCircle, Plane } from 'lucide-react';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { ServiceInquiryForm } from '../components/ServiceInquiryForm.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';

export function PackageDetailPage() {
  const { slug } = useParams();
  const { cms, buildWhatsAppUrl } = useCms();
  const pkg = cms.packages.find((item) => item.slug === slug) || cms.packages[0];

  if (!pkg) {
    return null;
  }

  return (
    <main>
      <SeoHead
        title={`${pkg.title} | Karwan e Hermain Travels & Tours`}
        description={`${pkg.summary} Customizable Umrah arrangement with visa, flights, Makkah & Madinah hotel reservations, and pilgrim transportation.`}
        canonicalPath={`/umrah-packages/${pkg.slug}`}
      />

      <PageHero
        kicker={`${pkg.category} · ${pkg.isSample ? 'Sample Package Template' : 'Umrah Package'}`}
        title={pkg.title}
        description={pkg.summary}
        imageUrl={pkg.imageUrl}
        imageAlt={pkg.title}
        whatsappMessage={`Assalam-o-Alaikum, I would like a custom quote for the ${pkg.title}.`}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto">
          <Link
            to="/umrah-packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#064E3B] hover:text-[#087A57] mb-8"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Umrah Packages</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-3xl glass-card-light p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#0B1730]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#087A57]">
                      {pkg.durationPlaceholder}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1730] mt-1">
                      Package Structure &amp; Inclusions
                    </h2>
                  </div>
                  <p className="font-mono-tabular text-sm font-semibold text-[#064E3B]">
                    {pkg.pricePlaceholder}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#0B1730]/[0.03] border border-[#0B1730]/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#064E3B]">
                      <Hotel className="w-4 h-4" aria-hidden="true" />
                      <span>Makkah Accommodation</span>
                    </div>
                    <p className="text-sm text-[#0B1730]/85">{pkg.makkahAccommodation}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0B1730]/[0.03] border border-[#0B1730]/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#064E3B]">
                      <Hotel className="w-4 h-4" aria-hidden="true" />
                      <span>Madinah Accommodation</span>
                    </div>
                    <p className="text-sm text-[#0B1730]/85">{pkg.madinahAccommodation}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0B1730]/[0.03] border border-[#0B1730]/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#064E3B]">
                      <Plane className="w-4 h-4" aria-hidden="true" />
                      <span>Flight Coordination</span>
                    </div>
                    <p className="text-sm text-[#0B1730]/85">{pkg.flightNote}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0B1730]/[0.03] border border-[#0B1730]/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#064E3B]">
                      <Bus className="w-4 h-4" aria-hidden="true" />
                      <span>Pilgrim Transportation</span>
                    </div>
                    <p className="text-sm text-[#0B1730]/85">{pkg.transportNote}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#064E3B]/[0.06] border border-[#064E3B]/15 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#064E3B]">
                    <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                    <span>Visa Coordination</span>
                  </div>
                  <p className="text-sm text-[#0B1730]/85">{pkg.visaNote}</p>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="font-display text-xl font-semibold text-[#0B1730]">
                    Key Arrangement Highlights
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#0B1730]/85">
                    {pkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#087A57] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#0B1730] text-[#F8FAFC] p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5 rounded-xl overflow-hidden">
                    <SmartImage
                      src={IMAGE_PATHS.illusUmrah}
                      alt="Illustration of Umrah journey preparation and Sacred Mosque arrival"
                      className="w-full h-40 object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <p className="text-xs font-semibold text-[#D6AD60]">
                      Tailor This Template to Your Family
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Room Sharing, Night Splits &amp; Departure Cities
                    </h3>
                    <p className="text-xs text-[#F8FAFC]/80 leading-relaxed">
                      Every package template can be customized for Double, Triple, Quad, or adjoining
                      family rooms departing from Lahore, Islamabad, Karachi, Multan, or Sialkot.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#0B1730]/65 pt-4 border-t border-[#0B1730]/10">
                  Disclaimer: This listing is a sample Umrah package framework. Final hotel names,
                  airline seats, departure dates, and pricing are confirmed individually by our
                  travel desk at the time of inquiry.
                </p>

                <div className="flex flex-wrap gap-3">
                  {cms.contactInfo.whatsappNumbers.map((num) => (
                    <a
                      key={num.international}
                      href={buildWhatsAppUrl(
                        num.international,
                        `Assalam-o-Alaikum, I would like current dates and pricing for the ${pkg.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs sm:text-sm font-semibold hover:bg-[#087A57] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                      <span>WhatsApp {num.display}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ServiceInquiryForm
                inquiryType="package"
                serviceName={pkg.title}
                sourcePage={`/umrah-packages/${pkg.slug}`}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

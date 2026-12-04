import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { PageHero } from '../components/PageHero.tsx';
import { SeoHead } from '../components/SeoHead.tsx';
import { ServiceInquiryForm } from '../components/ServiceInquiryForm.tsx';
import { SmartImage } from '../components/SmartImage.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { SERVICE_PAGE_CONFIGS } from '../data/servicePages.ts';

interface ServiceLandingPageProps {
  serviceSlug: string;
}

export function ServiceLandingPage({ serviceSlug }: ServiceLandingPageProps) {
  const { cms, buildWhatsAppUrl } = useCms();
  const config = SERVICE_PAGE_CONFIGS[serviceSlug];

  if (!config) {
    return null;
  }

  const cmsService = cms.services.find((srv) => srv.slug === serviceSlug);
  const relatedServices = cms.services.filter((srv) =>
    config.relatedSlugs.includes(srv.slug)
  );

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <main>
      <SeoHead
        title={config.seoTitle}
        description={config.seoDescription}
        canonicalPath={`/${config.slug}`}
        jsonLd={faqSchema}
      />

      <PageHero
        kicker={config.kicker}
        title={config.title}
        description={cmsService?.description || config.heroDescription}
        imageUrl={config.heroImage}
        imageAlt={config.heroImageAlt}
        whatsappMessage={config.whatsappMessage}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#087A57]">Service Overview</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance">
                {config.overviewTitle}
              </h2>
              {config.overviewParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm sm:text-base leading-relaxed text-[#0B1730]/80"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-3xl glass-card-light p-4 sm:p-5 space-y-3">
              <div className="rounded-2xl overflow-hidden">
                <SmartImage
                  src={config.illustrationUrl}
                  alt={config.illustrationAlt}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#064E3B] px-1">
                {config.illustrationCaption}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
                  {config.highlightsTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#0B1730]/75 mt-1">
                  {config.highlightsSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.highlightsSteps.map((item) => (
                  <div key={item.step} className="rounded-2xl glass-card-light p-5 space-y-2">
                    <div className="w-9 h-9 rounded-lg bg-[#064E3B] text-[#D6AD60] font-mono-tabular text-xs font-semibold flex items-center justify-center">
                      {item.step}
                    </div>
                    <h4 className="font-display text-xl font-semibold text-[#0B1730]">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#0B1730]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
                {config.featuresTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.features.map((feat) => (
                  <div key={feat.title} className="rounded-2xl glass-card-light p-5 space-y-1.5">
                    <h4 className="font-display text-xl font-semibold text-[#0B1730]">
                      {feat.title}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#0B1730]/75">
                      {feat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0B1730] text-[#F8FAFC] p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-white">
                {config.checklistTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F8FAFC]/85">
                {config.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#D6AD60] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                {cms.contactInfo.whatsappNumbers.map((num) => (
                  <a
                    key={num.international}
                    href={buildWhatsAppUrl(num.international, config.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#064E3B] border border-white/20 text-xs font-semibold text-white hover:bg-[#087A57] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#D6AD60]" aria-hidden="true" />
                    <span>WhatsApp {num.display}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
                Frequently Asked Questions
              </h3>
              <FaqAccordion items={config.faqs} />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <ServiceInquiryForm
              inquiryType={config.inquiryType}
              serviceName={cmsService?.title || config.title}
              sourcePage={`/${config.slug}`}
            />

            <div className="rounded-3xl glass-card-light p-6 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#0B1730]">
                Related Travel Services
              </h3>
              <div className="space-y-2.5">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/${rel.slug}`}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-white/80 hover:bg-[#064E3B]/5 border border-[#0B1730]/10 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0B1730]">{rel.title}</p>
                      <p className="text-xs text-[#0B1730]/65 line-clamp-1">{rel.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#064E3B] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

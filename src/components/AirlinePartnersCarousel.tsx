import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface AirlinePartner {
  name: string;
  logo: string;
}

const AIRLINE_PARTNERS: AirlinePartner[] = [
  { name: 'Pakistan International Airlines (PIA)', logo: '/assets/airlines/01-pia.png' },
  { name: 'Emirates', logo: '/assets/airlines/02-emirates.png' },
  { name: 'airblue', logo: '/assets/airlines/03-airblue.png' },
  { name: 'Gulf Air', logo: '/assets/airlines/04-gulf-air.png' },
  { name: 'Thai Airways', logo: '/assets/airlines/05-thai.png' },
  { name: 'Qatar Airways', logo: '/assets/airlines/06-qatar-airways.png' },
  { name: 'SereneAir', logo: '/assets/airlines/07-sereneair.png' },
  { name: 'Kuwait Airways', logo: '/assets/airlines/08-kuwait-airways.png' },
  { name: 'Etihad Airways', logo: '/assets/airlines/09-etihad.png' },
  { name: 'British Airways', logo: '/assets/airlines/10-british-airways.png' },
  { name: 'Singapore Airlines', logo: '/assets/airlines/11-singapore-airlines.png' },
  { name: 'Saudia', logo: '/assets/airlines/12-saudia.png' },
];

const CAROUSEL_ITEMS = [...AIRLINE_PARTNERS, ...AIRLINE_PARTNERS];

export function AirlinePartnersCarousel() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const total = AIRLINE_PARTNERS.length;

  useEffect(() => {
    if (isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setTransitionEnabled(true);
      setSlideIndex((prev) => (prev >= total ? 1 : prev + 1));
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handleTransitionEnd = () => {
    if (slideIndex >= total) {
      setTransitionEnabled(false);
      setSlideIndex(0);
    }
  };

  const handlePrev = () => {
    if (slideIndex === 0) {
      setTransitionEnabled(false);
      setSlideIndex(total);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTransitionEnabled(true);
          setSlideIndex(total - 1);
        });
      });
      return;
    }
    setTransitionEnabled(true);
    setSlideIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setTransitionEnabled(true);
    setSlideIndex((prev) => (prev >= total ? 1 : prev + 1));
  };

  const normalizedDot = slideIndex % total;

  return (
    <section
      aria-labelledby="airline-partners-heading"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]"
    >
      <div className="max-w-[1240px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#087A57] mb-2">
              Global &amp; Domestic Aviation Network
            </p>
            <h2
              id="airline-partners-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730] headline-balance"
            >
              Our Airline Partners
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#0B1730]/75 leading-relaxed">
              Coordinating direct and connecting flights for Umrah, Hajj, family, and corporate
              travel across trusted national and international carriers.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous airline partner"
                className="w-10 h-10 rounded-xl glass-card-light border border-[#0B1730]/15 flex items-center justify-center text-[#0B1730] hover:bg-[#064E3B] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next airline partner"
                className="w-10 h-10 rounded-xl glass-card-light border border-[#0B1730]/15 flex items-center justify-center text-[#0B1730] hover:bg-[#064E3B] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <Link
              to="/air-ticketing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors whitespace-nowrap"
            >
              <span>Request Flight Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div
          className="rounded-3xl glass-card-light p-5 sm:p-7"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our Airline Partners"
        >
          <div className="overflow-hidden">
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{ '--slide-idx': slideIndex } as CSSProperties}
              className={`flex flex-nowrap [--step:50%] sm:[--step:33.3333%] lg:[--step:20%] [transform:translateX(calc(var(--slide-idx)*var(--step)*-1))] ${
                transitionEnabled ? 'transition-transform duration-500 ease-out' : 'transition-none'
              }`}
            >
              {CAROUSEL_ITEMS.map((airline, idx) => (
                <div
                  key={`${airline.name}-${idx}`}
                  className="w-1/2 sm:w-1/3 lg:w-1/5 shrink-0 px-2 sm:px-2.5"
                >
                  <div className="h-32 sm:h-36 rounded-2xl bg-white border border-[#0B1730]/10 shadow-sm hover:border-[#D6AD60] hover:shadow-md transition-all p-3 flex items-center justify-center">
                    <img
                      src={airline.logo}
                      alt={airline.name}
                      loading="eager"
                      className="max-h-24 w-auto max-w-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-1.5">
            {AIRLINE_PARTNERS.map((airline, idx) => {
              const active = idx === normalizedDot;
              return (
                <button
                  key={airline.name}
                  type="button"
                  onClick={() => {
                    setTransitionEnabled(true);
                    setSlideIndex(idx);
                  }}
                  aria-label={`Show ${airline.name}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-6 bg-[#064E3B]' : 'w-2 bg-[#0B1730]/20 hover:bg-[#0B1730]/40'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

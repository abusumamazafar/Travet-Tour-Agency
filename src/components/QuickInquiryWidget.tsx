import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import type { InquiryType } from '../types/cms.ts';

type TabId = 'umrah' | 'hajj' | 'flight' | 'hotel';

const TABS: { id: TabId; label: string }[] = [
  { id: 'umrah', label: 'Umrah Inquiry' },
  { id: 'hajj', label: 'Hajj Inquiry' },
  { id: 'flight', label: 'Flight Inquiry' },
  { id: 'hotel', label: 'Hotel Inquiry' },
];

export function QuickInquiryWidget() {
  const { cms, buildWhatsAppUrl } = useCms();
  const [activeTab, setActiveTab] = useState<TabId>('umrah');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<{
    referenceCode: string;
    whatsappSummary: string;
  } | null>(null);

  // Umrah fields
  const [umrahDepartureCity, setUmrahDepartureCity] = useState('Lahore');
  const [umrahDepartureDate, setUmrahDepartureDate] = useState('');
  const [umrahReturnDate, setUmrahReturnDate] = useState('');
  const [umrahAdults, setUmrahAdults] = useState('2');
  const [umrahChildren, setUmrahChildren] = useState('0');
  const [umrahPackage, setUmrahPackage] = useState('Standard Umrah Package');
  const [umrahContact, setUmrahContact] = useState('');
  const [umrahWhatsapp, setUmrahWhatsapp] = useState('');
  const [umrahNotes, setUmrahNotes] = useState('');

  // Hajj fields
  const [hajjDepartureCity, setHajjDepartureCity] = useState('Lahore');
  const [hajjPeriod, setHajjPeriod] = useState('');
  const [hajjPilgrims, setHajjPilgrims] = useState('2');
  const [hajjContact, setHajjContact] = useState('');
  const [hajjNotes, setHajjNotes] = useState('');

  // Flight fields
  const [flightFrom, setFlightFrom] = useState('Lahore (LHE)');
  const [flightTo, setFlightTo] = useState('Jeddah (JED)');
  const [flightDepartureDate, setFlightDepartureDate] = useState('');
  const [flightReturnDate, setFlightReturnDate] = useState('');
  const [flightPassengers, setFlightPassengers] = useState('1 Adult');
  const [flightClass, setFlightClass] = useState('Economy');
  const [flightContact, setFlightContact] = useState('');

  // Hotel fields
  const [hotelDestination, setHotelDestination] = useState('Makkah & Madinah');
  const [hotelCheckIn, setHotelCheckIn] = useState('');
  const [hotelCheckOut, setHotelCheckOut] = useState('');
  const [hotelRooms, setHotelRooms] = useState('1');
  const [hotelGuests, setHotelGuests] = useState('2');
  const [hotelCategory, setHotelCategory] = useState('4-Star / Standard');
  const [hotelContact, setHotelContact] = useState('');

  const buildPayload = (): {
    type: InquiryType;
    contactNumber: string;
    whatsappNumber?: string;
    details: Record<string, string | number | boolean>;
    whatsappSummary: string;
  } => {
    if (activeTab === 'umrah') {
      return {
        type: 'umrah',
        contactNumber: umrahContact.trim(),
        whatsappNumber: umrahWhatsapp.trim() || umrahContact.trim(),
        details: {
          departureCity: umrahDepartureCity,
          departureDate: umrahDepartureDate || 'Flexible',
          returnDate: umrahReturnDate || 'Flexible',
          adults: Number(umrahAdults) || 1,
          children: Number(umrahChildren) || 0,
          preferredPackage: umrahPackage,
          specialRequirements: umrahNotes || 'None',
        },
        whatsappSummary: `Assalam-o-Alaikum, I submitted an Umrah Inquiry from ${umrahDepartureCity} for ${umrahAdults} adult(s), ${umrahChildren} child(ren), preferred package: ${umrahPackage}. Departure: ${umrahDepartureDate || 'Flexible'}, Return: ${umrahReturnDate || 'Flexible'}. Contact: ${umrahContact}. ${umrahNotes ? `Notes: ${umrahNotes}` : ''}`,
      };
    }

    if (activeTab === 'hajj') {
      return {
        type: 'hajj',
        contactNumber: hajjContact.trim(),
        details: {
          departureCity: hajjDepartureCity,
          preferredTravelPeriod: hajjPeriod || 'Upcoming Hajj Season',
          numberOfPilgrims: Number(hajjPilgrims) || 1,
          additionalRequirements: hajjNotes || 'None',
        },
        whatsappSummary: `Assalam-o-Alaikum, I would like Hajj guidance for ${hajjPilgrims} pilgrim(s) departing from ${hajjDepartureCity}. Preferred period: ${hajjPeriod || 'Upcoming Hajj Season'}. Contact: ${hajjContact}. ${hajjNotes ? `Notes: ${hajjNotes}` : ''}`,
      };
    }

    if (activeTab === 'flight') {
      return {
        type: 'flight',
        contactNumber: flightContact.trim(),
        details: {
          from: flightFrom,
          to: flightTo,
          departureDate: flightDepartureDate || 'Flexible',
          returnDate: flightReturnDate || 'One-way / Flexible',
          passengers: flightPassengers,
          travelClass: flightClass,
        },
        whatsappSummary: `Assalam-o-Alaikum, I need a flight quote from ${flightFrom} to ${flightTo}. Departure: ${flightDepartureDate || 'Flexible'}, Return: ${flightReturnDate || 'Flexible'}, Passengers: ${flightPassengers}, Class: ${flightClass}. Contact: ${flightContact}.`,
      };
    }

    return {
      type: 'hotel',
      contactNumber: hotelContact.trim(),
      details: {
        destination: hotelDestination,
        checkInDate: hotelCheckIn || 'Flexible',
        checkOutDate: hotelCheckOut || 'Flexible',
        numberOfRooms: Number(hotelRooms) || 1,
        numberOfGuests: Number(hotelGuests) || 2,
        preferredCategory: hotelCategory,
      },
      whatsappSummary: `Assalam-o-Alaikum, I want to inquire about hotel reservations in ${hotelDestination}. Check-in: ${hotelCheckIn || 'Flexible'}, Check-out: ${hotelCheckOut || 'Flexible'}, Rooms: ${hotelRooms}, Guests: ${hotelGuests}, Category: ${hotelCategory}. Contact: ${hotelContact}.`,
    };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const payload = buildPayload();

    if (payload.contactNumber.length < 7) {
      setErrorMsg('Please enter a valid contact or WhatsApp number (at least 7 digits).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: payload.type,
          contactNumber: payload.contactNumber,
          whatsappNumber: payload.whatsappNumber,
          details: payload.details,
          sourcePage: 'homepage-widget',
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        inquiry?: { referenceCode: string };
      };
      if (!res.ok || !data.inquiry) {
        setErrorMsg(data.error || 'Unable to submit your inquiry right now. Please try WhatsApp.');
      } else {
        setConfirmedRef({
          referenceCode: data.inquiry.referenceCode,
          whatsappSummary: payload.whatsappSummary,
        });
      }
    } catch {
      setErrorMsg('Network error submitting inquiry. You can send your details directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl bg-white/90 border border-[#0B1730]/15 px-3.5 py-2.5 text-sm text-[#0B1730] placeholder:text-[#0B1730]/45 focus:border-[#064E3B] focus:ring-2 focus:ring-[#D6AD60]/40 focus:outline-none';
  const labelClass = 'block text-xs font-semibold text-[#0B1730]/80 mb-1.5';

  return (
    <section
      id="quick-inquiry"
      aria-labelledby="quick-inquiry-heading"
      className="relative z-20 -mt-12 sm:-mt-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1240px] mx-auto rounded-3xl glass-card-light p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#0B1730]/10">
          <div>
            <p className="text-xs font-semibold text-[#087A57] mb-1">
              Personalized Travel Consultation
            </p>
            <h2
              id="quick-inquiry-heading"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1730] headline-balance"
            >
              Request Your Custom Travel Quote
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Travel inquiry categories"
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#0B1730]/5 border border-[#0B1730]/10"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setErrorMsg(null);
                    setConfirmedRef(null);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#064E3B] text-white shadow-sm'
                      : 'text-[#0B1730]/75 hover:text-[#0B1730] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {confirmedRef ? (
          <div className="py-8 text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#064E3B]/10 text-[#064E3B]">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1730]">
              Inquiry Received — Reference{' '}
              <span className="font-mono-tabular text-[#064E3B]">{confirmedRef.referenceCode}</span>
            </h3>
            <p className="text-sm text-[#0B1730]/75 leading-relaxed">
              Your travel request has been recorded in our consultation desk. For immediate
              conversation with an advisor, continue directly on WhatsApp with your inquiry
              details prefilled.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {cms.contactInfo.whatsappNumbers.map((num) => (
                <a
                  key={num.international}
                  href={buildWhatsAppUrl(num.international, confirmedRef.whatsappSummary)}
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
                onClick={() => setConfirmedRef(null)}
                className="px-4 py-2.5 rounded-xl border border-[#0B1730]/20 text-sm font-medium text-[#0B1730] hover:bg-[#0B1730]/5 transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-5" noValidate>
            {activeTab === 'umrah' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="umrah-city" className={labelClass}>
                    Departure City
                  </label>
                  <input
                    id="umrah-city"
                    type="text"
                    value={umrahDepartureCity}
                    onChange={(e) => setUmrahDepartureCity(e.target.value)}
                    placeholder="e.g. Lahore, Islamabad, Karachi"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="umrah-dep-date" className={labelClass}>
                    Departure Date
                  </label>
                  <input
                    id="umrah-dep-date"
                    type="date"
                    value={umrahDepartureDate}
                    onChange={(e) => setUmrahDepartureDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="umrah-ret-date" className={labelClass}>
                    Return Date
                  </label>
                  <input
                    id="umrah-ret-date"
                    type="date"
                    value={umrahReturnDate}
                    onChange={(e) => setUmrahReturnDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="umrah-package" className={labelClass}>
                    Preferred Package
                  </label>
                  <select
                    id="umrah-package"
                    value={umrahPackage}
                    onChange={(e) => setUmrahPackage(e.target.value)}
                    className={inputClass}
                  >
                    {cms.packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.title}>
                        {pkg.title}
                      </option>
                    ))}
                    <option value="Customized Umrah Arrangement">
                      Customized Umrah Arrangement
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="umrah-adults" className={labelClass}>
                    Number of Adults
                  </label>
                  <input
                    id="umrah-adults"
                    type="number"
                    min="1"
                    max="50"
                    value={umrahAdults}
                    onChange={(e) => setUmrahAdults(e.target.value)}
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
                <div>
                  <label htmlFor="umrah-children" className={labelClass}>
                    Number of Children
                  </label>
                  <input
                    id="umrah-children"
                    type="number"
                    min="0"
                    max="30"
                    value={umrahChildren}
                    onChange={(e) => setUmrahChildren(e.target.value)}
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
                <div>
                  <label htmlFor="umrah-contact" className={labelClass}>
                    Contact Number *
                  </label>
                  <input
                    id="umrah-contact"
                    type="tel"
                    value={umrahContact}
                    onChange={(e) => setUmrahContact(e.target.value)}
                    placeholder="0300 0000000"
                    className={`${inputClass} font-mono-tabular`}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="umrah-whatsapp" className={labelClass}>
                    WhatsApp Number
                  </label>
                  <input
                    id="umrah-whatsapp"
                    type="tel"
                    value={umrahWhatsapp}
                    onChange={(e) => setUmrahWhatsapp(e.target.value)}
                    placeholder="Same as contact or alternate"
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-4">
                  <label htmlFor="umrah-notes" className={labelClass}>
                    Special Requirements
                  </label>
                  <input
                    id="umrah-notes"
                    type="text"
                    value={umrahNotes}
                    onChange={(e) => setUmrahNotes(e.target.value)}
                    placeholder="Hotel distance preference, wheelchair assistance, or family room request"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'hajj' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="hajj-city" className={labelClass}>
                    Departure City
                  </label>
                  <input
                    id="hajj-city"
                    type="text"
                    value={hajjDepartureCity}
                    onChange={(e) => setHajjDepartureCity(e.target.value)}
                    placeholder="e.g. Lahore, Islamabad"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="hajj-period" className={labelClass}>
                    Preferred Travel Period
                  </label>
                  <input
                    id="hajj-period"
                    type="text"
                    value={hajjPeriod}
                    onChange={(e) => setHajjPeriod(e.target.value)}
                    placeholder="e.g. Short / Long Hajj Window"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hajj-pilgrims" className={labelClass}>
                    Number of Pilgrims
                  </label>
                  <input
                    id="hajj-pilgrims"
                    type="number"
                    min="1"
                    max="40"
                    value={hajjPilgrims}
                    onChange={(e) => setHajjPilgrims(e.target.value)}
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
                <div>
                  <label htmlFor="hajj-contact" className={labelClass}>
                    Contact Number *
                  </label>
                  <input
                    id="hajj-contact"
                    type="tel"
                    value={hajjContact}
                    onChange={(e) => setHajjContact(e.target.value)}
                    placeholder="0300 0000000"
                    className={`${inputClass} font-mono-tabular`}
                    required
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-4">
                  <label htmlFor="hajj-notes" className={labelClass}>
                    Additional Requirements
                  </label>
                  <input
                    id="hajj-notes"
                    type="text"
                    value={hajjNotes}
                    onChange={(e) => setHajjNotes(e.target.value)}
                    placeholder="Share group details, elder care considerations, or documentation questions"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'flight' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="flight-from" className={labelClass}>
                    From
                  </label>
                  <input
                    id="flight-from"
                    type="text"
                    value={flightFrom}
                    onChange={(e) => setFlightFrom(e.target.value)}
                    placeholder="Lahore (LHE)"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="flight-to" className={labelClass}>
                    To
                  </label>
                  <input
                    id="flight-to"
                    type="text"
                    value={flightTo}
                    onChange={(e) => setFlightTo(e.target.value)}
                    placeholder="Jeddah (JED) / Madinah (MED)"
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="flight-dep" className={labelClass}>
                    Departure Date
                  </label>
                  <input
                    id="flight-dep"
                    type="date"
                    value={flightDepartureDate}
                    onChange={(e) => setFlightDepartureDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="flight-ret" className={labelClass}>
                    Return Date
                  </label>
                  <input
                    id="flight-ret"
                    type="date"
                    value={flightReturnDate}
                    onChange={(e) => setFlightReturnDate(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="flight-pax" className={labelClass}>
                    Passengers
                  </label>
                  <input
                    id="flight-pax"
                    type="text"
                    value={flightPassengers}
                    onChange={(e) => setFlightPassengers(e.target.value)}
                    placeholder="e.g. 2 Adults, 1 Child"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="flight-class" className={labelClass}>
                    Travel Class
                  </label>
                  <select
                    id="flight-class"
                    value={flightClass}
                    onChange={(e) => setFlightClass(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Economy">Economy</option>
                    <option value="Premium Economy">Premium Economy</option>
                    <option value="Business">Business Class</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="flight-contact" className={labelClass}>
                    Contact / WhatsApp Number *
                  </label>
                  <input
                    id="flight-contact"
                    type="tel"
                    value={flightContact}
                    onChange={(e) => setFlightContact(e.target.value)}
                    placeholder="0300 0000000"
                    className={`${inputClass} font-mono-tabular`}
                    required
                  />
                </div>
              </div>
            )}

            {activeTab === 'hotel' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="hotel-dest" className={labelClass}>
                    Destination
                  </label>
                  <select
                    id="hotel-dest"
                    value={hotelDestination}
                    onChange={(e) => setHotelDestination(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Makkah & Madinah">Makkah &amp; Madinah</option>
                    <option value="Makkah Mukarramah">Makkah Mukarramah</option>
                    <option value="Madinah Munawwarah">Madinah Munawwarah</option>
                    <option value="Other International Destination">
                      Other International Destination
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="hotel-in" className={labelClass}>
                    Check-in Date
                  </label>
                  <input
                    id="hotel-in"
                    type="date"
                    value={hotelCheckIn}
                    onChange={(e) => setHotelCheckIn(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hotel-out" className={labelClass}>
                    Check-out Date
                  </label>
                  <input
                    id="hotel-out"
                    type="date"
                    value={hotelCheckOut}
                    onChange={(e) => setHotelCheckOut(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="hotel-cat" className={labelClass}>
                    Preferred Hotel Category
                  </label>
                  <select
                    id="hotel-cat"
                    value={hotelCategory}
                    onChange={(e) => setHotelCategory(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Economy / Budget">Economy / Budget</option>
                    <option value="3-Star / Walking Distance">3-Star / Walking Distance</option>
                    <option value="4-Star / Standard">4-Star / Standard</option>
                    <option value="5-Star / Haramain Frontline">
                      5-Star / Haramain Frontline
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="hotel-rooms" className={labelClass}>
                    Number of Rooms
                  </label>
                  <input
                    id="hotel-rooms"
                    type="number"
                    min="1"
                    max="30"
                    value={hotelRooms}
                    onChange={(e) => setHotelRooms(e.target.value)}
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
                <div>
                  <label htmlFor="hotel-guests" className={labelClass}>
                    Number of Guests
                  </label>
                  <input
                    id="hotel-guests"
                    type="number"
                    min="1"
                    max="80"
                    value={hotelGuests}
                    onChange={(e) => setHotelGuests(e.target.value)}
                    className={`${inputClass} font-mono-tabular`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="hotel-contact" className={labelClass}>
                    Contact / WhatsApp Number *
                  </label>
                  <input
                    id="hotel-contact"
                    type="tel"
                    value={hotelContact}
                    onChange={(e) => setHotelContact(e.target.value)}
                    placeholder="0300 0000000"
                    className={`${inputClass} font-mono-tabular`}
                    required
                  />
                </div>
              </div>
            )}

            {errorMsg && (
              <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#0B1730]/65">
                Rates and schedules are confirmed personally by our travel advisors after reviewing your dates.
              </p>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    cms.contactInfo.whatsappNumbers[0].international,
                    buildPayload().whatsappSummary
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#064E3B]/25 text-sm font-semibold text-[#064E3B] hover:bg-[#064E3B]/5 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#087A57]" aria-hidden="true" />
                  <span>Inquire via WhatsApp</span>
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                  <span>{submitting ? 'Submitting...' : 'Get My Travel Quote'}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

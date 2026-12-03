import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useCms } from '../context/CmsContext.tsx';
import type { InquiryType } from '../types/cms.ts';

interface ServiceInquiryFormProps {
  inquiryType: InquiryType;
  serviceName: string;
  defaultNotesPlaceholder?: string;
  sourcePage: string;
}

export function ServiceInquiryForm({
  inquiryType,
  serviceName,
  defaultNotesPlaceholder = 'Share preferred dates, departure city, group size, or accommodation needs',
  sourcePage,
}: ServiceInquiryFormProps) {
  const { cms, buildWhatsAppUrl } = useCms();
  const [contactName, setContactName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState('2');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (contactNumber.trim().length < 7) {
      setError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: inquiryType,
          contactName: contactName.trim(),
          contactNumber: contactNumber.trim(),
          whatsappNumber: whatsappNumber.trim() || contactNumber.trim(),
          email: email.trim(),
          sourcePage,
          details: {
            service: serviceName,
            departureCity: city,
            preferredDate: travelDate || 'Flexible',
            travelers: Number(travelers) || 1,
            requirements: notes || 'General consultation requested',
          },
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        inquiry?: { referenceCode: string };
      };
      if (!res.ok || !data.inquiry) {
        setError(data.error || 'Could not save inquiry. Please try WhatsApp.');
      } else {
        setSubmittedRef(data.inquiry.referenceCode);
      }
    } catch {
      setError('Connection interrupted. You can message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = `Assalam-o-Alaikum, I am inquiring about ${serviceName}. Name: ${contactName || 'Traveler'}, City: ${city}, Travelers: ${travelers}, Date: ${travelDate || 'Flexible'}. Contact: ${contactNumber || 'Provided in chat'}. ${notes}`;

  const inputClass =
    'w-full rounded-xl bg-white/95 border border-[#0B1730]/15 px-3.5 py-2.5 text-sm text-[#0B1730] placeholder:text-[#0B1730]/45 focus:border-[#064E3B] focus:outline-none';
  const labelClass = 'block text-xs font-semibold text-[#0B1730]/80 mb-1.5';

  if (submittedRef) {
    return (
      <div className="rounded-3xl glass-card-light p-6 sm:p-8 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#064E3B]/10 text-[#064E3B]">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
          Inquiry Recorded ({submittedRef})
        </h3>
        <p className="text-sm text-[#0B1730]/75">
          Our travel desk has saved your {serviceName} inquiry. For prompt consultation, open a
          direct WhatsApp thread with our team below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          {cms.contactInfo.whatsappNumbers.map((num) => (
            <a
              key={num.international}
              href={buildWhatsAppUrl(num.international, whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs sm:text-sm font-semibold hover:bg-[#087A57] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
              <span>WhatsApp {num.display}</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="px-4 py-2.5 rounded-xl border border-[#0B1730]/20 text-xs sm:text-sm font-medium text-[#0B1730] cursor-pointer"
          >
            New Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl glass-card-light p-6 sm:p-8 space-y-4" noValidate>
      <div>
        <h3 className="font-display text-2xl font-semibold text-[#0B1730]">
          Inquire About {serviceName}
        </h3>
        <p className="text-xs text-[#0B1730]/70 mt-1">
          Share your travel details and our advisors will prepare tailored options.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${sourcePage}-name`} className={labelClass}>
            Full Name
          </label>
          <input
            id={`${sourcePage}-name`}
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${sourcePage}-phone`} className={labelClass}>
            Mobile Number *
          </label>
          <input
            id={`${sourcePage}-phone`}
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="0300 0000000"
            className={`${inputClass} font-mono-tabular`}
            required
          />
        </div>
        <div>
          <label htmlFor={`${sourcePage}-wa`} className={labelClass}>
            WhatsApp Number
          </label>
          <input
            id={`${sourcePage}-wa`}
            type="tel"
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="Optional if same as mobile"
            className={`${inputClass} font-mono-tabular`}
          />
        </div>
        <div>
          <label htmlFor={`${sourcePage}-email`} className={labelClass}>
            Email Address
          </label>
          <input
            id={`${sourcePage}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${sourcePage}-city`} className={labelClass}>
            Departure / Residence City
          </label>
          <input
            id={`${sourcePage}-city`}
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${sourcePage}-date`} className={labelClass}>
              Preferred Date
            </label>
            <input
              id={`${sourcePage}-date`}
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${sourcePage}-pax`} className={labelClass}>
              Travelers
            </label>
            <input
              id={`${sourcePage}-pax`}
              type="number"
              min="1"
              max="60"
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className={`${inputClass} font-mono-tabular`}
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor={`${sourcePage}-notes`} className={labelClass}>
          Requirements &amp; Notes
        </label>
        <textarea
          id={`${sourcePage}-notes`}
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={defaultNotesPlaceholder}
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <a
          href={buildWhatsAppUrl(cms.contactInfo.whatsappNumbers[0].international, whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#064E3B] hover:text-[#087A57]"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Or chat directly on WhatsApp</span>
        </a>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
          <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
        </button>
      </div>
    </form>
  );
}

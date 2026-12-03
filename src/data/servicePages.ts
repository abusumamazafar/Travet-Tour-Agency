import type { FaqItem } from '../components/FaqAccordion.tsx';
import type { InquiryType } from '../types/cms.ts';
import { IMAGE_PATHS } from './defaultCms.ts';

export interface ServicePageConfig {
  slug: string;
  inquiryType: InquiryType;
  seoTitle: string;
  seoDescription: string;
  kicker: string;
  title: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  whatsappMessage: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  featuresTitle: string;
  features: { title: string; detail: string }[];
  checklistTitle: string;
  checklist: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const SERVICE_PAGE_CONFIGS: Record<string, ServicePageConfig> = {
  'hajj-services': {
    slug: 'hajj-services',
    inquiryType: 'hajj',
    seoTitle: 'Hajj Services in Pakistan | Karwan e Hermain Travels & Tours',
    seoDescription:
      'Professional Hajj travel consultation, documentation guidance, flight coordination, and Makkah & Madinah accommodation planning with Karwan e Hermain Travels & Tours.',
    kicker: 'Sacred Hajj Travel Coordination',
    title: 'Guidance & Coordinated Arrangements for Your Hajj Journey',
    heroDescription:
      'Receive structured travel consultation, documentation assistance, flight scheduling, and accommodation coordination as you prepare for Hajj from Pakistan.',
    heroImage: IMAGE_PATHS.sunsetHaram,
    heroImageAlt: 'Masjid al-Haram in Makkah illuminated at golden sunset',
    whatsappMessage:
      'Assalam-o-Alaikum, I would like consultation regarding your Hajj travel services.',
    overviewTitle: 'Organized Preparation for a Blessed Obligation',
    overviewParagraphs: [
      'Performing Hajj requires careful advance planning, accurate documentation, and dependable coordination across flights, housing, and inter-city ground movement.',
      'At Karwan e Hermain Travels & Tours, our advisors guide pilgrims and families through every preparatory stage clearly—helping you understand current policy requirements, departure timelines, and accommodation options without ambiguity.',
    ],
    featuresTitle: 'How Our Hajj Desk Supports You',
    features: [
      {
        title: 'Hajj Travel Consultation',
        detail:
          'One-on-one discussions to explain available Hajj program windows, preparation timelines, and group coordination.',
      },
      {
        title: 'Travel Documentation Assistance',
        detail:
          'Thorough verification of passport validity, identity records, photographs, and mandatory travel forms.',
      },
      {
        title: 'Flight Arrangements',
        detail:
          'Coordinated departure and return flight planning from major international airports across Pakistan.',
      },
      {
        title: 'Accommodation & Ground Support',
        detail:
          'Structured coordination for stay arrangements in Makkah, Madinah, and guided inter-city transportation.',
      },
    ],
    checklistTitle: 'Recommended Preparation Checklist',
    checklist: [
      'Confirm machine-readable passport validity well ahead of the Hajj season',
      'Prepare CNIC copies and standardized biometric photographs',
      'Discuss family or elderly companion mobility needs early',
      'Attend pre-departure briefing regarding Ihram, luggage, and travel schedules',
    ],
    faqs: [
      {
        question: 'When should I inquire about upcoming Hajj arrangements?',
        answer:
          'We recommend contacting our office well before official Hajj registration windows open so you have ample time to review documentation requirements and plan travel dates.',
      },
      {
        question: 'Do you assist families and elderly pilgrims traveling together?',
        answer:
          'Yes, our consultation desk helps families coordinate companion travel, accessibility considerations, and clear pre-departure guidance.',
      },
      {
        question: 'Are Hajj packages and pricing fixed online?',
        answer:
          'Hajj program structures and costs depend on seasonal ministry regulations and accommodation categories. Contact our team for current guidance.',
      },
    ],
    relatedSlugs: ['umrah-packages', 'umrah-visa', 'hotel-reservations'],
  },
  'umrah-visa': {
    slug: 'umrah-visa',
    inquiryType: 'visa',
    seoTitle: 'Umrah Visa Services Pakistan | Karwan e Hermain Travels & Tours',
    seoDescription:
      'Reliable Umrah visa application guidance, document verification, and Saudi travel coordination from Lahore and across Pakistan.',
    kicker: 'Umrah Visa & Documentation Desk',
    title: 'Clear Guidance for Your Umrah Visa Application',
    heroDescription:
      'Avoid paperwork delays with thorough document checks, accurate application submission support, and timely status updates from our Lahore and Depalpur desks.',
    heroImage: IMAGE_PATHS.heroHaram,
    heroImageAlt: 'Masjid al-Haram courtyard in Makkah at dusk',
    whatsappMessage: 'Assalam-o-Alaikum, I need assistance with an Umrah visa application.',
    overviewTitle: 'Streamlined Travel Paperwork Without Guesswork',
    overviewParagraphs: [
      'Preparing an Umrah visa file requires attention to current Saudi entry policies, passport validity rules, and accurate alignment with hotel and flight bookings.',
      'Our visa coordination team reviews your documents before submission, highlights any missing items upfront, and keeps you informed throughout the application process.',
    ],
    featuresTitle: 'What Our Umrah Visa Service Covers',
    features: [
      {
        title: 'Application Guidance',
        detail:
          'Clear explanation of current Umrah visa eligibility, family requirements, and travel validity windows.',
      },
      {
        title: 'Document Verification',
        detail:
          'Pre-submission inspection of passports, CNICs, photographs, and supporting records to reduce errors.',
      },
      {
        title: 'Visa Processing Coordination',
        detail:
          'Coordinated filing alongside approved accommodation and travel itinerary requirements.',
      },
      {
        title: 'Application Updates',
        detail:
          'Direct communication via phone or WhatsApp as your visa application progresses.',
      },
    ],
    checklistTitle: 'Standard Documents Typically Requested',
    checklist: [
      'Original machine-readable passport with required remaining validity',
      'Valid Pakistani CNIC copy (or B-Form / FRC for family & minor applications)',
      'Recent passport-size photographs on a clean white background',
      'Confirmed contact details and intended travel dates',
    ],
    faqs: [
      {
        question: 'Can I apply for an Umrah visa for my whole family together?',
        answer:
          'Yes. We organize family visa applications together so parents, spouses, and children have coordinated travel documentation.',
      },
      {
        question: 'How long does Umrah visa processing take?',
        answer:
          'Processing timelines depend on seasonal volume and official Saudi portal approvals. Our team provides realistic expectations when reviewing your file.',
      },
      {
        question: 'Do you assist with standalone Umrah visa queries or full packages?',
        answer:
          'We assist with both complete Umrah packages (visa, flights, hotels, transport) and documentation inquiries tailored to current regulations.',
      },
    ],
    relatedSlugs: ['umrah-packages', 'air-ticketing', 'hotel-reservations'],
  },
  'air-ticketing': {
    slug: 'air-ticketing',
    inquiryType: 'flight',
    seoTitle: 'International Air Ticketing Pakistan | Karwan e Hermain Travels & Tours',
    seoDescription:
      'Book domestic and international flight tickets from Lahore, Islamabad, and Karachi for Umrah, family, group, and business travel.',
    kicker: 'Domestic & International Aviation Desk',
    title: 'Dependable Air Ticketing for Pilgrimage & Global Travel',
    heroDescription:
      'Compare practical flight routings, baggage allowances, and flexible return options for individuals, families, and groups departing from Pakistan.',
    heroImage: IMAGE_PATHS.transportFleet,
    heroImageAlt: 'Executive ground and airport transfer vehicles ready for departing travelers',
    whatsappMessage:
      'Assalam-o-Alaikum, I would like to request an international or domestic flight quote.',
    overviewTitle: 'Well-Planned Flight Connections from Pakistan to the World',
    overviewParagraphs: [
      'Whether you are flying to Jeddah or Madinah for Umrah, planning a domestic trip within Pakistan, or traveling internationally for family or business, choosing the right airline routing saves both time and fatigue.',
      'Our ticketing desk checks multiple carrier schedules, layover durations, and baggage policies to recommend practical fares rather than confusing automated listings.',
    ],
    featuresTitle: 'Air Ticketing Capabilities',
    features: [
      {
        title: 'International Air Tickets',
        detail:
          'Direct and connecting flights to Saudi Arabia, the Gulf, Europe, UK, and international hubs.',
      },
      {
        title: 'Domestic Air Tickets',
        detail:
          'Convenient domestic flight options linking Lahore, Islamabad, Karachi, and regional cities.',
      },
      {
        title: 'Group & Family Seating',
        detail:
          'Coordinated itineraries keeping families and Umrah groups together on preferred departures.',
      },
      {
        title: 'Flight Changes Assistance',
        detail:
          'Responsive support for date modifications, re-issuance checks, and airline policy guidance.',
      },
    ],
    checklistTitle: 'Information Needed for an Accurate Flight Quote',
    checklist: [
      'Departure and arrival airports (e.g., Lahore to Jeddah, returning from Madinah)',
      'Preferred departure and return dates (and whether dates are flexible by 1–2 days)',
      'Exact count of adults, children, and infants',
      'Preferred cabin class (Economy, Premium Economy, or Business) and baggage needs',
    ],
    faqs: [
      {
        question: 'Can I book a flight arriving in Jeddah and returning from Madinah?',
        answer:
          'Yes, open-jaw itineraries (arriving in Jeddah and departing from Madinah, or vice versa) are very common for Umrah pilgrims and can be quoted upon request.',
      },
      {
        question: 'Why do you provide flight quotes after inquiry instead of static online prices?',
        answer:
          'Airline seat availability and fare classes change constantly. Checking live inventory with our ticketing desk ensures you receive accurate options without misleading cached fares.',
      },
      {
        question: 'Do you support group air ticketing for B2B travel partners?',
        answer:
          'Yes, partner agencies can contact our ticketing desk for group seat coordination and pilgrimage departures.',
      },
    ],
    relatedSlugs: ['umrah-packages', 'hotel-reservations', 'pilgrim-transportation'],
  },
  'hotel-reservations': {
    slug: 'hotel-reservations',
    inquiryType: 'hotel',
    seoTitle: 'Makkah & Madinah Hotel Reservations | Karwan e Hermain Travels & Tours',
    seoDescription:
      'Reserve verified economy, family, and 5-star frontline hotels in Makkah Mukarramah and Madinah Munawwarah tailored to your budget and walking preference.',
    kicker: 'Makkah, Madinah & Hospitality Reservations',
    title: 'Comfortable Stays Near the Haramain & Beyond',
    heroDescription:
      'Select accommodation in Makkah and Madinah aligned with your walking comfort, family room requirements, and budget—from shuttle-served stays to frontline Haram views.',
    heroImage: IMAGE_PATHS.makkahHotel,
    heroImageAlt: 'Luxury hotel suite overlooking Masjid al-Haram in Makkah',
    whatsappMessage:
      'Assalam-o-Alaikum, I want to inquire about hotel reservations in Makkah and Madinah.',
    overviewTitle: 'Accommodation Chosen Around Your Daily Worship & Rest',
    overviewParagraphs: [
      'Proximity to Masjid al-Haram in Makkah and Masjid an-Nabawi in Madinah shapes the ease of your daily prayers—especially when traveling with elders or young children.',
      'Instead of overwhelming you with unverified listings, we explain realistic walking distances, shuttle schedules, room sharing layouts (double, triple, quad, or family suites), and meal options so you can book with clarity.',
    ],
    featuresTitle: 'Accommodation Options We Coordinate',
    features: [
      {
        title: 'Makkah Hotel Reservations',
        detail:
          'Options across Ajyad, Ibrahim Al Khalil Road, Jabal Omar, Aziziyah, and Haram Clock Tower precincts.',
      },
      {
        title: 'Madinah Hotel Reservations',
        detail:
          'Markazia Central Area properties within easy walking reach of Masjid an-Nabawi gates.',
      },
      {
        title: 'Economy & Standard Stays',
        detail:
          'Clean, practical accommodation options suited to budget-conscious pilgrims and groups.',
      },
      {
        title: 'Premium & Family Suites',
        detail:
          'Upgraded rooms, Haram-view suites, and connecting family configurations.',
      },
    ],
    checklistTitle: 'Details That Help Us Match Your Ideal Hotel',
    checklist: [
      'Exact check-in and check-out dates for Makkah and Madinah separately',
      'Number of rooms and bed configuration needed (Double, Triple, Quad, or Suite)',
      'Maximum comfortable walking distance or preference for 24-hour shuttle access',
      'Preference for Room-Only or Breakfast / Half-Board meal plans',
    ],
    faqs: [
      {
        question: 'Can I book Makkah and Madinah hotels without purchasing a full package?',
        answer:
          'Yes. You can request hotel-only reservations for Makkah, Madinah, or both cities with your preferred dates and room types.',
      },
      {
        question: 'How do you help families traveling with elderly parents?',
        answer:
          'We prioritize properties with flat walking routes, proximity to wheelchair-accessible entrances, and elevator access.',
      },
      {
        question: 'Do hotel rates change during Ramadan and peak school holidays?',
        answer:
          'Yes, hospitality rates vary significantly across seasons, especially in Ramadan and Rabi-ul-Awwal. Contact us with your dates for current availability.',
      },
    ],
    relatedSlugs: ['umrah-packages', 'pilgrim-transportation', 'air-ticketing'],
  },
  'pilgrim-transportation': {
    slug: 'pilgrim-transportation',
    inquiryType: 'transport',
    seoTitle: 'Pilgrim Transportation Makkah & Madinah | Karwan e Hermain Travels & Tours',
    seoDescription:
      'Private family vehicles, airport transfers, Makkah-to-Madinah transport, group coaches, and Ziyarat transportation coordinated across Saudi Arabia.',
    kicker: 'Haramain Ground & Ziyarat Transport',
    title: 'Seamless Transfers Between Airports, Hotels & the Holy Cities',
    heroDescription:
      'Travel smoothly between Jeddah or Madinah airports, your hotels, and sacred Ziyarat landmarks in air-conditioned private vehicles or organized group coaches.',
    heroImage: IMAGE_PATHS.transportFleet,
    heroImageAlt: 'Modern white executive passenger van and tour coach in sunny Saudi boulevard',
    whatsappMessage:
      'Assalam-o-Alaikum, I want to arrange pilgrim transportation between airports and the Holy Cities.',
    overviewTitle: 'Punctual, Comfortable Ground Mobility for Every Group Size',
    overviewParagraphs: [
      'After an international flight, navigating airport queues and inter-city luggage transfers should feel calm and organized.',
      'Karwan e Hermain Travels & Tours arranges reliable private sedans, family SUVs/GMCs, Toyota Hiace vans, and air-conditioned group coaches for airport pickups, Makkah–Madinah journeys, and guided Ziyarat visits.',
    ],
    featuresTitle: 'Transportation Routes & Vehicles',
    features: [
      {
        title: 'Airport Transfers',
        detail:
          'Direct pickup and drop-off at King Abdulaziz International Airport (Jeddah) and Prince Mohammad Airport (Madinah).',
      },
      {
        title: 'Makkah ↔ Madinah Transfers',
        detail:
          'Comfortable inter-city highway travel scheduled around your hotel check-out and check-in times.',
      },
      {
        title: 'Private Family & Executive Vehicles',
        detail:
          'Dedicated sedans, GMC/SUVs, and family vans offering privacy and luggage capacity.',
      },
      {
        title: 'Ziyarat Transportation',
        detail:
          'Organized visits to Masjid Quba, Mount Uhud, Masjid Qiblatain, Jabal al-Nour, and historic landmarks.',
      },
    ],
    checklistTitle: 'What to Share When Requesting Transport',
    checklist: [
      'Flight arrival/departure numbers and airport (Jeddah or Madinah)',
      'Exact hotel names in Makkah and Madinah',
      'Total number of passengers and approximate suitcase count',
      'Whether you also want Makkah and Madinah Ziyarat tours included',
    ],
    faqs: [
      {
        question: 'Can I book private transport just for my family?',
        answer:
          'Yes. We arrange private sedans, SUVs, and family vans exclusively for your family so you do not have to wait for group schedules.',
      },
      {
        question: 'Are Ziyarat tours included in transportation arrangements?',
        answer:
          'Ziyarat transportation in both Makkah and Madinah can be added to any private transfer or package upon request.',
      },
      {
        question: 'Do you coordinate transportation for B2B partner groups?',
        answer:
          'Yes, partner travel agencies can request dedicated buses, coasters, or multi-vehicle fleet coordination for their pilgrim groups.',
      },
    ],
    relatedSlugs: ['hotel-reservations', 'umrah-packages', 'b2b-partnership'],
  },
};

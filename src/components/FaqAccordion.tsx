import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  dark?: boolean;
}

export function FaqAccordion({ items, dark = false }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className={`rounded-2xl transition-colors ${
              dark
                ? 'glass-panel-dark text-[#F8FAFC]'
                : 'glass-card-light text-[#0B1730]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer"
            >
              <span className="font-display text-lg sm:text-xl font-semibold leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  dark ? 'text-[#D6AD60]' : 'text-[#064E3B]'
                } ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                className={`px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed border-t ${
                  dark
                    ? 'border-white/10 text-[#F8FAFC]/80'
                    : 'border-[#0B1730]/10 text-[#0B1730]/80'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

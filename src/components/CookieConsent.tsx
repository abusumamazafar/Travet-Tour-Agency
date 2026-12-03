import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'kh_privacy_acknowledged';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  if (!visible) return null;

  const handleAcknowledge = (choice: 'essential' | 'all') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-4 left-4 z-30 max-w-sm rounded-2xl glass-nav-scrolled p-4 text-[#F8FAFC] shadow-2xl hidden sm:block"
    >
      <p className="text-xs leading-relaxed text-[#F8FAFC]/85">
        We use essential browser storage to ensure smooth inquiry handling and site preferences.
        Review our{' '}
        <Link to="/privacy-policy" className="text-[#D6AD60] underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleAcknowledge('essential')}
          className="px-3 py-1.5 rounded-lg border border-white/25 text-xs font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleAcknowledge('all')}
          className="px-3 py-1.5 rounded-lg bg-[#D6AD60] text-[#0B1730] text-xs font-semibold hover:bg-[#e2be78] transition-colors cursor-pointer"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_CMS_CONTENT } from '../data/defaultCms.ts';
import type { PublicCmsContent } from '../types/cms.ts';

interface CmsContextValue {
  cms: PublicCmsContent;
  loading: boolean;
  refreshCms: () => Promise<void>;
  buildWhatsAppUrl: (internationalNumber: string, message: string) => string;
}

const CmsContext = createContext<CmsContextValue>({
  cms: DEFAULT_CMS_CONTENT,
  loading: false,
  refreshCms: async () => {},
  buildWhatsAppUrl: (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`,
});

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<PublicCmsContent>(DEFAULT_CMS_CONTENT);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/content');
      if (res.ok) {
        const data = (await res.json()) as PublicCmsContent;
        if (data && Array.isArray(data.packages) && data.contactInfo) {
          setCms(data);
        }
      }
    } catch {
      // Keep default CMS fallback silently if offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  const buildWhatsAppUrl = useCallback((internationalNumber: string, message: string) => {
    const cleanDigits = internationalNumber.replace(/[^\d]/g, '');
    return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
  }, []);

  return (
    <CmsContext.Provider value={{ cms, loading, refreshCms, buildWhatsAppUrl }}>
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  return useContext(CmsContext);
}

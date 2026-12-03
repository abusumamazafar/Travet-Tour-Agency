import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { CookieConsent } from './components/CookieConsent.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { ScrollToTop } from './components/ScrollToTop.tsx';
import { CmsProvider } from './context/CmsContext.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { AdminPage } from './pages/AdminPage.tsx';
import { B2BPartnershipPage } from './pages/B2BPartnershipPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { PackageDetailPage } from './pages/PackageDetailPage.tsx';
import { ServiceLandingPage } from './pages/ServiceLandingPage.tsx';
import { UmrahPackagesPage } from './pages/UmrahPackagesPage.tsx';

function NotFoundPage() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-20 bg-[#F8FAFC]">
      <div className="max-w-md text-center rounded-3xl glass-card-light p-8 space-y-4">
        <h1 className="font-display text-4xl font-semibold text-[#0B1730]">Page Not Found</h1>
        <p className="text-sm text-[#0B1730]/75">
          The page you requested is unavailable. Return to the homepage or explore our Umrah and
          travel services.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CmsProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B1730]">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/umrah-packages" element={<UmrahPackagesPage />} />
              <Route path="/umrah-packages/:slug" element={<PackageDetailPage />} />
              <Route
                path="/hajj-services"
                element={<ServiceLandingPage serviceSlug="hajj-services" />}
              />
              <Route
                path="/umrah-visa"
                element={<ServiceLandingPage serviceSlug="umrah-visa" />}
              />
              <Route
                path="/air-ticketing"
                element={<ServiceLandingPage serviceSlug="air-ticketing" />}
              />
              <Route
                path="/hotel-reservations"
                element={<ServiceLandingPage serviceSlug="hotel-reservations" />}
              />
              <Route
                path="/pilgrim-transportation"
                element={<ServiceLandingPage serviceSlug="pilgrim-transportation" />}
              />
              <Route path="/b2b-partnership" element={<B2BPartnershipPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
              <Route path="/terms-and-conditions" element={<LegalPage mode="terms" />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
          <Footer />
          <FloatingWhatsApp />
          <CookieConsent />
        </div>
      </CmsProvider>
    </BrowserRouter>
  );
}

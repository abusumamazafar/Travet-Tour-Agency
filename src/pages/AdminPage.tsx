import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Inbox,
  Lock,
  LogOut,
  MessageSquareQuote,
  Package,
  Plus,
  Save,
  Settings,
  Trash2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead.tsx';
import { useCms } from '../context/CmsContext.tsx';
import { IMAGE_PATHS } from '../data/defaultCms.ts';
import type {
  B2BApplication,
  ContactInfo,
  CoreServiceContent,
  InquiryRecord,
  RecordStatus,
  Testimonial,
  UmrahCategory,
  UmrahPackage,
} from '../types/cms.ts';

type AdminTab = 'inquiries' | 'b2b' | 'packages' | 'services' | 'testimonials' | 'contact';

const STATUS_OPTIONS: RecordStatus[] = ['New', 'In Review', 'Quoted', 'Confirmed', 'Closed'];

export function AdminPage() {
  const { refreshCms } = useCms();

  const [authStatus, setAuthStatus] = useState<{
    loaded: boolean;
    configured: boolean;
    usingEnvPasscode: boolean;
  }>({ loaded: false, configured: true, usingEnvPasscode: false });

  // Held strictly in React memory (never persisted to browser storage)
  const [token, setToken] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [b2bApps, setB2BApps] = useState<B2BApplication[]>([]);
  const [packages, setPackages] = useState<UmrahPackage[]>([]);
  const [services, setServices] = useState<CoreServiceContent[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null);

  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [dashboardError, setDashboardError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((res) => res.json())
      .then((data: { configured: boolean; usingEnvPasscode: boolean }) => {
        setAuthStatus({
          loaded: true,
          configured: Boolean(data.configured),
          usingEnvPasscode: Boolean(data.usingEnvPasscode),
        });
      })
      .catch(() => {
        setAuthStatus({ loaded: true, configured: true, usingEnvPasscode: false });
      });
  }, []);

  const loadDashboard = useCallback(async (authToken: string) => {
    setDashboardError(null);
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        setAuthError('Session expired. Please sign in again.');
        return;
      }
      if (!res.ok) {
        setDashboardError('Unable to load dashboard data.');
        return;
      }
      const data = (await res.json()) as {
        inquiries: InquiryRecord[];
        b2bApplications: B2BApplication[];
        cms: {
          packages: UmrahPackage[];
          services: CoreServiceContent[];
          testimonials: Testimonial[];
          contactInfo: ContactInfo;
        };
      };
      setInquiries(data.inquiries);
      setB2BApps(data.b2bApplications);
      setPackages(data.cms.packages);
      setServices(data.cms.services);
      setTestimonials(data.cms.testimonials);
      setContactInfo(data.cms.contactInfo);
    } catch {
      setDashboardError('Network error loading dashboard data.');
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadDashboard(token);
    }
  }, [token, loadDashboard]);

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 8) {
      setAuthError('Choose an admin password with at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not initialize admin password.');
      } else {
        setAuthStatus((prev) => ({ ...prev, configured: true }));
        setPasswordInput('');
        setConfirmPasswordInput('');
        setToken(data.token);
      }
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passwordInput) {
      setAuthError('Enter your admin password.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid credentials.');
      } else {
        setPasswordInput('');
        setToken(data.token);
      }
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const notifySaved = (msg: string) => {
    setSaveNotice(msg);
    window.setTimeout(() => setSaveNotice(null), 3500);
  };

  const updateInquiryStatus = async (id: string, status: RecordStatus) => {
    if (!token) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setInquiries((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
      notifySaved('Inquiry status updated.');
    }
  };

  const updateB2BStatus = async (id: string, status: RecordStatus) => {
    if (!token) return;
    const res = await fetch(`/api/admin/b2b/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setB2BApps((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
      notifySaved('B2B application status updated.');
    }
  };

  const savePackagesHandler = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/packages', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ packages }),
    });
    if (res.ok) {
      await refreshCms();
      notifySaved('Umrah packages saved and published.');
    }
  };

  const saveServicesHandler = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/services', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ services }),
    });
    if (res.ok) {
      await refreshCms();
      notifySaved('Service descriptions saved.');
    }
  };

  const saveTestimonialsHandler = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/testimonials', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ testimonials }),
    });
    if (res.ok) {
      await refreshCms();
      notifySaved('Testimonials updated.');
    }
  };

  const saveContactHandler = async () => {
    if (!token || !contactInfo) return;
    const res = await fetch('/api/admin/contact', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ contactInfo }),
    });
    if (res.ok) {
      await refreshCms();
      notifySaved('Contact and office settings saved.');
    }
  };

  const addNewPackage = () => {
    const num = packages.length + 1;
    const newPkg: UmrahPackage = {
      id: `pkg-custom-${Date.now()}`,
      slug: `custom-umrah-package-${num}`,
      title: `Custom Umrah Package ${num}`,
      category: 'Standard',
      durationPlaceholder: 'Sample Duration: 10 Nights (Editable)',
      makkahAccommodation: 'Sample Makkah Hotel — To Be Confirmed',
      madinahAccommodation: 'Sample Madinah Hotel — To Be Confirmed',
      flightIncluded: true,
      flightNote: 'Return air ticketing coordination',
      transportIncluded: true,
      transportNote: 'Inter-city pilgrim transport',
      visaIncluded: true,
      visaNote: 'Umrah visa processing assistance',
      pricePlaceholder: 'Sample Rate — Quote on Request',
      imageUrl: IMAGE_PATHS.heroHaram,
      summary: 'Editable Umrah package template created in Admin CMS.',
      highlights: ['Visa assistance', 'Hotel coordination', 'Pilgrim ground transfers'],
      isSample: true,
      featured: true,
    };
    setPackages((prev) => [...prev, newPkg]);
  };

  const addNewTestimonial = () => {
    setTestimonials((prev) => [
      ...prev,
      {
        id: `test-${Date.now()}`,
        customerName: 'Verified Traveler Name',
        city: 'Lahore, Pakistan',
        serviceUsed: 'Umrah Package',
        feedback: 'Enter genuine customer feedback here.',
        rating: 5,
        isPlaceholder: false,
      },
    ]);
  };

  const inputClass =
    'w-full rounded-xl bg-white border border-[#0B1730]/15 px-3 py-2 text-sm text-[#0B1730] focus:border-[#064E3B] focus:outline-none';

  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-44 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8">
      <SeoHead
        title="Staff & CMS Portal | Karwan e Hermain Travels & Tours"
        description="Manage travel inquiries, B2B partner applications, Umrah packages, services, testimonials, and office contact details."
        canonicalPath="/admin"
      />

      <div className="max-w-[1320px] mx-auto">
        {!token ? (
          <div className="max-w-md mx-auto rounded-3xl glass-card-light p-7 sm:p-9 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#064E3B] text-[#D6AD60] flex items-center justify-center">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#0B1730]">
                  {authStatus.loaded && !authStatus.configured
                    ? 'Initialize Staff Portal'
                    : 'Staff & CMS Portal'}
                </h1>
                <p className="text-xs text-[#0B1730]/70">
                  Karwan e Hermain Travels &amp; Tours
                </p>
              </div>
            </div>

            {!authStatus.loaded ? (
              <p className="text-sm text-[#0B1730]/70">Checking portal status...</p>
            ) : !authStatus.configured && !authStatus.usingEnvPasscode ? (
              <form onSubmit={handleSetup} className="space-y-4">
                <p className="text-xs leading-relaxed text-[#0B1730]/80 bg-[#064E3B]/5 border border-[#064E3B]/15 rounded-xl p-3">
                  First-run setup: Set an admin password to protect your CMS, travel inquiries,
                  and B2B registrations. You can also override this anytime via the{' '}
                  <code className="font-mono-tabular">ADMIN_PASSCODE</code> server secret.
                </p>
                <div>
                  <label htmlFor="admin-setup-pass" className="block text-xs font-semibold mb-1">
                    Create Admin Password (min 8 characters)
                  </label>
                  <input
                    id="admin-setup-pass"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="admin-setup-confirm" className="block text-xs font-semibold mb-1">
                    Confirm Password
                  </label>
                  <input
                    id="admin-setup-confirm"
                    type="password"
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
                {authError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors cursor-pointer"
                >
                  {authLoading ? 'Initializing...' : 'Claim Admin Access'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="admin-login-pass" className="block text-xs font-semibold mb-1">
                    Admin Password
                  </label>
                  <input
                    id="admin-login-pass"
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter portal password"
                    className={inputClass}
                    required
                  />
                </div>
                {authError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#087A57] transition-colors cursor-pointer"
                >
                  {authLoading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0B1730]/10">
              <div>
                <p className="text-xs font-semibold text-[#087A57]">Management Console</p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1730]">
                  Agency CMS &amp; Inquiries
                </h1>
              </div>

              <div className="flex items-center gap-3">
                {saveNotice && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B]">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {saveNotice}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setToken(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#0B1730]/20 text-xs font-semibold text-[#0B1730] hover:bg-[#0B1730]/5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {dashboardError && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                {dashboardError}
              </p>
            )}

            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0B1730]/5 border border-[#0B1730]/10">
              {[
                { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
                { id: 'b2b', label: `B2B Partners (${b2bApps.length})`, icon: Briefcase },
                { id: 'packages', label: `Umrah Packages (${packages.length})`, icon: Package },
                { id: 'services', label: 'Core Services', icon: Building2 },
                { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
                { id: 'contact', label: 'Contact & Offices', icon: Settings },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as AdminTab)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#064E3B] text-white'
                        : 'text-[#0B1730]/75 hover:text-[#0B1730]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: INQUIRIES */}
            {activeTab === 'inquiries' && (
              <div className="space-y-4">
                {inquiries.length === 0 ? (
                  <div className="rounded-2xl glass-card-light p-10 text-center text-sm text-[#0B1730]/70">
                    No customer inquiries submitted yet. New submissions from the homepage widget
                    and service pages appear here automatically.
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div key={inq.id} className="rounded-2xl glass-card-light p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0B1730]/10">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono-tabular font-semibold text-[#064E3B]">
                            {inq.referenceCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold uppercase text-[#0B1730]">
                            {inq.type}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#0B1730]/65">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <select
                          aria-label={`Update status for ${inq.referenceCode}`}
                          value={inq.status}
                          onChange={(e) =>
                            void updateInquiryStatus(inq.id, e.target.value as RecordStatus)
                          }
                          className="rounded-lg border border-[#0B1730]/20 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1730]"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div>
                          <span className="text-[#0B1730]/60">Contact: </span>
                          <span className="font-semibold font-mono-tabular">
                            {inq.contactName ? `${inq.contactName} (${inq.contactNumber})` : inq.contactNumber}
                          </span>
                        </div>
                        {inq.whatsappNumber && (
                          <div>
                            <span className="text-[#0B1730]/60">WhatsApp: </span>
                            <span className="font-semibold font-mono-tabular">
                              {inq.whatsappNumber}
                            </span>
                          </div>
                        )}
                        {inq.email && (
                          <div>
                            <span className="text-[#0B1730]/60">Email: </span>
                            <span className="font-semibold">{inq.email}</span>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 text-xs text-[#0B1730]/80">
                        {Object.entries(inq.details).map(([k, v]) => (
                          <div key={k} className="bg-[#0B1730]/[0.03] rounded-lg px-3 py-2">
                            <span className="text-[#0B1730]/60 block">{k}</span>
                            <span className="font-medium text-[#0B1730]">{String(v)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 2: B2B */}
            {activeTab === 'b2b' && (
              <div className="space-y-4">
                {b2bApps.length === 0 ? (
                  <div className="rounded-2xl glass-card-light p-10 text-center text-sm text-[#0B1730]/70">
                    No B2B agency registrations received yet.
                  </div>
                ) : (
                  b2bApps.map((app) => (
                    <div key={app.id} className="rounded-2xl glass-card-light p-5 sm:p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0B1730]/10">
                        <div>
                          <span className="font-mono-tabular text-xs font-semibold text-[#064E3B]">
                            {app.referenceCode}
                          </span>
                          <h3 className="font-display text-xl font-semibold text-[#0B1730]">
                            {app.agencyName} — {app.city}
                          </h3>
                        </div>
                        <select
                          aria-label={`Update status for ${app.agencyName}`}
                          value={app.status}
                          onChange={(e) =>
                            void updateB2BStatus(app.id, e.target.value as RecordStatus)
                          }
                          className="rounded-lg border border-[#0B1730]/20 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B1730]"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#0B1730]/80">
                        <div>
                          <span className="text-[#0B1730]/60 block">Contact Person</span>
                          <span className="font-semibold">{app.contactPerson}</span>
                        </div>
                        <div>
                          <span className="text-[#0B1730]/60 block">Mobile / WhatsApp</span>
                          <span className="font-mono-tabular font-semibold">
                            {app.mobileNumber} / {app.whatsappNumber}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#0B1730]/60 block">Email &amp; License</span>
                          <span className="font-semibold">
                            {app.email} {app.licenseDetails ? `· ${app.licenseDetails}` : ''}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-[#0B1730]/75">
                        <strong>Address:</strong> {app.businessAddress}
                      </p>
                      <p className="text-xs text-[#0B1730]/75">
                        <strong>Services:</strong> {app.servicesRequired.join(', ') || 'Not specified'}
                      </p>
                      {app.message && (
                        <p className="text-xs text-[#0B1730]/75">
                          <strong>Notes:</strong> {app.message}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 3: PACKAGES */}
            {activeTab === 'packages' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={addNewPackage}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#064E3B] text-xs font-semibold text-[#064E3B] hover:bg-[#064E3B]/5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add Umrah Package</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void savePackagesHandler()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs sm:text-sm font-semibold hover:bg-[#087A57] cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                    <span>Save All Packages</span>
                  </button>
                </div>

                {packages.map((pkg, idx) => (
                  <div key={pkg.id} className="rounded-2xl glass-card-light p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#0B1730]">
                        {pkg.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setPackages((prev) => prev.filter((item) => item.id !== pkg.id))
                        }
                        aria-label={`Remove ${pkg.title}`}
                        className="p-2 rounded-lg text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Package Title</label>
                        <input
                          type="text"
                          value={pkg.title}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = { ...pkg, title: e.target.value };
                            setPackages(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Category</label>
                        <select
                          value={pkg.category}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = {
                              ...pkg,
                              category: e.target.value as UmrahCategory,
                            };
                            setPackages(next);
                          }}
                          className={inputClass}
                        >
                          <option value="Economy">Economy</option>
                          <option value="Standard">Standard</option>
                          <option value="Premium">Premium</option>
                          <option value="Family">Family</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Duration Text
                        </label>
                        <input
                          type="text"
                          value={pkg.durationPlaceholder}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = { ...pkg, durationPlaceholder: e.target.value };
                            setPackages(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Price / Rate Label
                        </label>
                        <input
                          type="text"
                          value={pkg.pricePlaceholder}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = { ...pkg, pricePlaceholder: e.target.value };
                            setPackages(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Makkah Accommodation
                        </label>
                        <input
                          type="text"
                          value={pkg.makkahAccommodation}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = { ...pkg, makkahAccommodation: e.target.value };
                            setPackages(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Madinah Accommodation
                        </label>
                        <input
                          type="text"
                          value={pkg.madinahAccommodation}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = { ...pkg, madinahAccommodation: e.target.value };
                            setPackages(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-semibold mb-1">Summary</label>
                        <textarea
                          rows={2}
                          value={pkg.summary}
                          onChange={(e) => {
                            const next = [...packages];
                            next[idx] = { ...pkg, summary: e.target.value };
                            setPackages(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: SERVICES */}
            {activeTab === 'services' && (
              <div className="space-y-5">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => void saveServicesHandler()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs sm:text-sm font-semibold hover:bg-[#087A57] cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                    <span>Save Service Copy</span>
                  </button>
                </div>

                {services.map((srv, idx) => (
                  <div key={srv.id} className="rounded-2xl glass-card-light p-5 sm:p-6 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Service Title</label>
                        <input
                          type="text"
                          value={srv.title}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...srv, title: e.target.value };
                            setServices(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">CTA Label</label>
                        <input
                          type="text"
                          value={srv.ctaLabel}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...srv, ctaLabel: e.target.value };
                            setServices(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={srv.description}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...srv, description: e.target.value };
                            setServices(next);
                          }}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={addNewTestimonial}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#064E3B] text-xs font-semibold text-[#064E3B] hover:bg-[#064E3B]/5 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add Testimonial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void saveTestimonialsHandler()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs sm:text-sm font-semibold hover:bg-[#087A57] cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                    <span>Save Testimonials</span>
                  </button>
                </div>

                {testimonials.map((t, idx) => (
                  <div key={t.id} className="rounded-2xl glass-card-light p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1730]/80">
                        <input
                          type="checkbox"
                          checked={t.isPlaceholder}
                          onChange={(e) => {
                            const next = [...testimonials];
                            next[idx] = { ...t, isPlaceholder: e.target.checked };
                            setTestimonials(next);
                          }}
                          className="accent-[#064E3B]"
                        />
                        <span>Mark as Sample Placeholder</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setTestimonials((prev) => prev.filter((item) => item.id !== t.id))
                        }
                        aria-label="Delete testimonial"
                        className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={t.customerName}
                        onChange={(e) => {
                          const next = [...testimonials];
                          next[idx] = { ...t, customerName: e.target.value };
                          setTestimonials(next);
                        }}
                        placeholder="Customer Name"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={t.city}
                        onChange={(e) => {
                          const next = [...testimonials];
                          next[idx] = { ...t, city: e.target.value };
                          setTestimonials(next);
                        }}
                        placeholder="City"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={t.serviceUsed}
                        onChange={(e) => {
                          const next = [...testimonials];
                          next[idx] = { ...t, serviceUsed: e.target.value };
                          setTestimonials(next);
                        }}
                        placeholder="Service Used"
                        className={inputClass}
                      />
                      <textarea
                        rows={2}
                        value={t.feedback}
                        onChange={(e) => {
                          const next = [...testimonials];
                          next[idx] = { ...t, feedback: e.target.value };
                          setTestimonials(next);
                        }}
                        className={`${inputClass} sm:col-span-3`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 6: CONTACT INFO */}
            {activeTab === 'contact' && contactInfo && (
              <div className="rounded-2xl glass-card-light p-6 sm:p-8 space-y-5">
                <div className="flex justify-between items-center">
                  <h2 className="font-display text-2xl font-semibold text-[#0B1730]">
                    Website Contact &amp; Office Details
                  </h2>
                  <button
                    type="button"
                    onClick={() => void saveContactHandler()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-xs sm:text-sm font-semibold hover:bg-[#087A57] cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#D6AD60]" aria-hidden="true" />
                    <span>Save Contact Settings</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Company Email</label>
                    <input
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) =>
                        setContactInfo({ ...contactInfo, email: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Tagline</label>
                    <input
                      type="text"
                      value={contactInfo.tagline}
                      onChange={(e) =>
                        setContactInfo({ ...contactInfo, tagline: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Head Office Address (Lahore)
                    </label>
                    <input
                      type="text"
                      value={contactInfo.headOffice.address}
                      onChange={(e) =>
                        setContactInfo({
                          ...contactInfo,
                          headOffice: { ...contactInfo.headOffice, address: e.target.value },
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Site Office Address (Depalpur)
                    </label>
                    <input
                      type="text"
                      value={contactInfo.siteOffice.address}
                      onChange={(e) =>
                        setContactInfo({
                          ...contactInfo,
                          siteOffice: { ...contactInfo.siteOffice, address: e.target.value },
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Facebook URL</label>
                    <input
                      type="text"
                      value={contactInfo.socialLinks.facebook}
                      onChange={(e) =>
                        setContactInfo({
                          ...contactInfo,
                          socialLinks: { ...contactInfo.socialLinks, facebook: e.target.value },
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={contactInfo.socialLinks.instagram}
                      onChange={(e) =>
                        setContactInfo({
                          ...contactInfo,
                          socialLinks: { ...contactInfo.socialLinks, instagram: e.target.value },
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

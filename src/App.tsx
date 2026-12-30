import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { StickyBottomBar } from './components/StickyBottomBar.tsx';
import { LeadModal } from './components/LeadModal.tsx';
import { ExitIntentModal } from './components/ExitIntentModal.tsx';

import { HomePage } from './pages/HomePage.tsx';
import { FloorPlansPage } from './pages/FloorPlansPage.tsx';
import { AmenitiesPage } from './pages/AmenitiesPage.tsx';
import { LocationPage } from './pages/LocationPage.tsx';
import { BlogListPage } from './pages/BlogListPage.tsx';
import { BlogPostPage } from './pages/BlogPostPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { LegalPage } from './pages/LegalPage.tsx';
import { ThankYouPage } from './pages/ThankYouPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

// Admin screens are code-split so public visitors don't download them
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage.tsx').then(m => ({ default: m.AdminLoginPage })));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout.tsx').then(m => ({ default: m.AdminLayout })));
const adminFallback = (
  <div className="min-h-screen bg-white flex items-center justify-center text-xs text-[#4B5563]">Loading…</div>
);

import { PAGE_SEO, NOT_FOUND_SEO, categorySeo, LANDING_PAGES } from './seo/pages.ts';
import { LandingPage } from './pages/LandingPage.tsx';
import { applySeo } from './seo/applySeo.ts';
import { captureUtmParams } from './utils/utm.ts';
import { SiteSettings } from './types/index.ts';
import { adminFetch, clearAdminAuth, getAdminToken, getStoredAdminUser, safeJson } from './utils/adminAuth.ts';
import { firestoreService } from './lib/firestoreService.ts';
import './lib/firebase.ts';

const CURRENT_RERA_NUMBER = 'UPRERAPRJ880689/10/2026';

// Old stored settings must not override corrected compliance facts.
function normalizeSettings<T extends Partial<SiteSettings>>(incoming: T): T {
  const rera = (incoming as any)?.reraNumber;
  if (!rera || rera !== CURRENT_RERA_NUMBER) {
    return { ...incoming, reraNumber: CURRENT_RERA_NUMBER };
  }
  return incoming;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<string>('Request Priority Brochure');
  const [modalConfig, setModalConfig] = useState<string>('3BHK_SERVANT');
  const [lastSubmittedLeadId, setLastSubmittedLeadId] = useState<string | undefined>(undefined);

  // Admin authentication state
  const [adminUser, setAdminUser] = useState<any>(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Dynamic Site Settings (RERA number, phone, email, etc.)
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'DXN Orion',
    phone: '+917217227777',
    whatsappNumber: '+917217227777',
    email: 'sales@dxn-orion.com',
    reraNumber: 'UPRERAPRJ880689/10/2026',
    ga4Id: 'G-DXNORION22D',
    metaPixelId: '7849102938471',
    googleAdsId: 'AW-984029182',
    gscVerification: 'google-site-verification=dxn_orion_yamuna_exp_sec22d',
    updatedAt: new Date().toISOString()
  });

  useEffect(() => {
    // 1. Capture first-touch UTM attribution from URL query params
    captureUtmParams();

    // 2. Fetch live site settings from Firebase Firestore
    firestoreService.getSettings().then(cloudSettings => {
      if (cloudSettings) setSettings(prev => ({ ...prev, ...normalizeSettings(cloudSettings) }));
    }).catch(() => {});

    const unsubSettings = firestoreService.subscribeToSettings((liveSettings) => {
      if (liveSettings) setSettings(prev => ({ ...prev, ...normalizeSettings(liveSettings) }));
    });

    fetch('/api/settings')
      .then(safeJson)
      .then(({ ok, data }) => {
        if (ok && data) setSettings(prev => ({ ...prev, ...normalizeSettings(data) }));
      })
      .catch(() => {});

    // 3. Verify Admin session with bearer token support
    adminFetch('/api/admin/me')
      .then(safeJson)
      .then(({ ok, data }) => {
        if (ok && data) {
          setAdminUser(data);
        } else {
          const stored = getStoredAdminUser();
          if (stored && getAdminToken()) {
            setAdminUser(stored);
          }
        }
      })
      .catch(() => {
        const stored = getStoredAdminUser();
        if (stored && getAdminToken()) {
          setAdminUser(stored);
        }
      })
      .finally(() => setAuthChecking(false));

    // 4. Handle browser back/forward buttons
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (typeof unsubSettings === 'function') unsubSettings();
    };
  }, []);

  // Per-route SEO tags (blog posts set their own once loaded)
  useEffect(() => {
    const path = currentPath.replace(/\/$/, '') || '/';
    if (path.startsWith('/admin')) {
      applySeo({ title: 'Admin | DXN Orion', description: 'DXN Orion admin', path, noindex: true });
      return;
    }
    const page = PAGE_SEO[path];
    if (page) {
      applySeo({ title: page.title, description: page.description, path, noindex: page.noindex });
    } else if (path.startsWith('/blog/category/') || path.startsWith('/blog/tag/')) {
      const raw = decodeURIComponent(path.split('/').pop() || '');
      const name = raw.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      const seo = categorySeo(name, `Articles about ${name} on Yamuna Expressway real estate.`);
      applySeo({ title: seo.title, description: seo.description, path, noindex: path.startsWith('/blog/tag/') });
    } else if (!path.startsWith('/blog/')) {
      applySeo({ title: NOT_FOUND_SEO.title, description: NOT_FOUND_SEO.description, path, noindex: true });
    }
  }, [currentPath]);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const handleOpenEnquiry = (contextTitle?: string, configuration?: string) => {
    if (contextTitle) setModalContext(contextTitle);
    if (configuration) setModalConfig(configuration);
    setLeadModalOpen(true);
  };

  const handleLeadSuccess = (leadId: string) => {
    setLastSubmittedLeadId(leadId);
    setLeadModalOpen(false);
    navigate('/thank-you');
  };

  // Structured Data (JSON-LD) for SEO
  const jsonLdData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RealEstateListing',
        '@id': 'https://www.dxn-orion.com/#listing',
        name: 'DXN Orion Luxury Residences',
        description: 'RERA-registered 3, 3.5, 4 and 4.5 BHK residences (2,160-3,415 sq ft saleable area) in 7 Art Deco-inspired towers on approx. 10.5 acres in Sector 22D, Yamuna Expressway. Promoter: Emerald Promoters Pvt. Ltd. UP RERA Reg. No. UPRERAPRJ880689/10/2026 dated 08-10-2026. Price on request.',
        url: 'https://www.dxn-orion.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Plot No. GH-01/TS-06, Greenbay Golf Village, Sector 22D, Yamuna Expressway',
          addressLocality: 'Greater Noida',
          addressRegion: 'Uttar Pradesh',
          addressCountry: 'IN'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '28.2831',
          longitude: '77.5312'
        },
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.dxn-orion.com/#organization',
        name: 'Elite Capital Advisors',
        description: 'Operator of this marketing website for DXN Orion. Not the official project website; the official project website is dxnorion.com.',
        url: 'https://www.dxn-orion.com',
        sameAs: ['https://dxnorion.com/', 'https://www.up-rera.in/'],
        logo: 'https://www.dxn-orion.com/logo.png',
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: settings.phone,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['en', 'Hindi']
        }
      }
    ]
  };

  // Check if route is an Admin route
  const isAdminRoute = currentPath.startsWith('/admin');

  // Render Admin View
  if (isAdminRoute) {
    if (currentPath === '/admin/login') {
      return (
        <Suspense fallback={adminFallback}>
        <AdminLoginPage
          onLoginSuccess={(user) => {
            setAdminUser(user);
            navigate('/admin');
          }}
          onNavigate={navigate}
        />
        </Suspense>
      );
    }

    if (authChecking) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center text-xs text-[#4B5563]">
          Verifying security privileges...
        </div>
      );
    }

    if (!adminUser) {
      return (
        <Suspense fallback={adminFallback}>
        <AdminLoginPage
          onLoginSuccess={(user) => {
            setAdminUser(user);
            navigate('/admin');
          }}
          onNavigate={navigate}
        />
        </Suspense>
      );
    }

    return (
      <Suspense fallback={adminFallback}>
      <AdminLayout
        user={adminUser}
        onLogout={async () => {
          await adminFetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
          clearAdminAuth();
          setAdminUser(null);
          navigate('/admin/login');
        }}
        onNavigatePublic={navigate}
        onSettingsUpdated={(newSettings) => setSettings(prev => ({ ...prev, ...normalizeSettings(newSettings) }))}
      />
      </Suspense>
    );
  }

  // Parse Public Routes
  let pageContent: React.ReactNode = null;

  if (currentPath === '/' || currentPath === '/home') {
    pageContent = (
      <HomePage
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={navigate}
        onLeadSuccess={handleLeadSuccess}
      />
    );
  } else if (currentPath === '/floor-plans') {
    pageContent = (
      <FloorPlansPage
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={navigate}
      />
    );
  } else if (currentPath === '/amenities') {
    pageContent = (
      <AmenitiesPage
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={navigate}
      />
    );
  } else if (currentPath === '/location') {
    pageContent = (
      <LocationPage
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={navigate}
      />
    );
  } else if (currentPath === '/blog') {
    pageContent = (
      <BlogListPage
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
      />
    );
  } else if (currentPath.startsWith('/blog/category/')) {
    const catSlug = currentPath.replace('/blog/category/', '');
    pageContent = (
      <BlogListPage
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
        categoryFilter={catSlug}
      />
    );
  } else if (currentPath.startsWith('/blog/tag/')) {
    const tagSlug = currentPath.replace('/blog/tag/', '');
    pageContent = (
      <BlogListPage
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
        tagFilter={tagSlug}
      />
    );
  } else if (currentPath.startsWith('/blog/')) {
    const postSlug = currentPath.replace('/blog/', '');
    pageContent = (
      <BlogPostPage
        slug={postSlug}
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
      />
    );
  } else if (LANDING_PAGES[currentPath]) {
    pageContent = (
      <LandingPage
        page={LANDING_PAGES[currentPath]}
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
      />
    );
  } else if (currentPath === '/contact') {
    pageContent = (
      <ContactPage
        onLeadSuccess={handleLeadSuccess}
        phone={settings.phone}
        whatsappNumber={settings.whatsappNumber}
        email={settings.email}
      />
    );
  } else if (currentPath === '/privacy-policy') {
    pageContent = (
      <LegalPage
        type="privacy"
        reraNumber={settings.reraNumber}
        onNavigate={navigate}
      />
    );
  } else if (currentPath === '/disclaimer') {
    pageContent = (
      <LegalPage
        type="disclaimer"
        reraNumber={settings.reraNumber}
        onNavigate={navigate}
      />
    );
  } else if (currentPath === '/thank-you') {
    pageContent = (
      <ThankYouPage
        leadId={lastSubmittedLeadId}
        onNavigate={navigate}
        whatsappNumber={settings.whatsappNumber}
      />
    );
  } else {
    pageContent = (
      <NotFoundPage
        onNavigate={navigate}
        onOpenEnquiry={handleOpenEnquiry}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col font-sans selection:bg-[#0E4D92] selection:text-white">
      {/* Dynamic JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Sticky Luxury Header */}
      <Header
        activePath={currentPath}
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={navigate}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {pageContent}
      </main>

      {/* Global Modals */}
      <LeadModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        contextTitle={modalContext}
        defaultConfig={modalConfig}
        onSuccessRedirect={handleLeadSuccess}
      />

      <ExitIntentModal onOpenEnquiry={handleOpenEnquiry} />

      {/* Sticky Bottom Bar (Mobile/Responsive) */}
      <StickyBottomBar
        onOpenEnquiry={handleOpenEnquiry}
        phone={settings.phone}
        whatsappNumber={settings.whatsappNumber}
      />

      {/* Footer with Compliance Notices */}
      <Footer
        reraNumber={settings.reraNumber}
        onNavigate={navigate}
      />
    </div>
  );
}

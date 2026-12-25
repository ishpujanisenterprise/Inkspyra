import React, { Suspense, useState, useEffect, useCallback, useRef } from 'react';
import { GlobalFixedBackground } from './components/GlobalFixedBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ManufacturingCategories } from './components/ManufacturingCategories';
import { AcrylicCreations } from './components/AcrylicCreations';
import { HomeStats } from './components/HomeStats';
import { ManufacturingCapabilities } from './components/ManufacturingCapabilities';
import { PremiumGiftingShowcase } from './components/PremiumGiftingShowcase';
import { ClientIndustries } from './components/ClientIndustries';
import { WhyChooseUs } from './components/WhyChooseUs';
import { B2BInquiryForm } from './components/B2BInquiryForm';
import { Footer } from './components/Footer';
import { WhatsAppContact } from './components/WhatsAppContact';
import { parseProductRoute } from './utils/catalogRoutes';
import { BUSINESS_PHONE_E164 } from './utils/businessConstants';
import './App.css';

const loadAboutPage = () => import('./components/AboutPage/AboutPage');
const loadCatalogPage = () => import('./components/CatalogPage/CatalogPage');
const loadContactPage = () => import('./components/ContactPage/ContactPage');
const loadProductShowcasePage = () =>
  import('./components/ProductShowcase/ProductShowcasePage');
const loadQuoteModal = () => import('./components/QuoteModal');
const loadLegalModal = () => import('./components/LegalModal');

const AboutPage = React.lazy(() =>
  loadAboutPage().then((m) => ({ default: m.AboutPage }))
);
const CatalogPage = React.lazy(() =>
  loadCatalogPage().then((m) => ({ default: m.CatalogPage }))
);
const ContactPage = React.lazy(() =>
  loadContactPage().then((m) => ({ default: m.ContactPage }))
);
const ProductShowcasePage = React.lazy(() =>
  loadProductShowcasePage().then((m) => ({
    default: m.ProductShowcasePage,
  }))
);
const QuoteModal = React.lazy(() =>
  loadQuoteModal().then((m) => ({ default: m.QuoteModal }))
);
const LegalModal = React.lazy(() =>
  loadLegalModal().then((m) => ({ default: m.LegalModal }))
);

const prefetchedRoutes = new Set<string>();
function prefetchRoute(path: string): void {
  const normalized = path.split('?')[0].split('#')[0];
  if (prefetchedRoutes.has(normalized)) return;
  prefetchedRoutes.add(normalized);
  if (normalized === '/about') void loadAboutPage();
  else if (normalized === '/catalog') void loadCatalogPage();
  else if (normalized === '/contact') void loadContactPage();
  else if (normalized.startsWith('/catalog/')) void loadProductShowcasePage();
}

export function normalizeRoutePath(rawPath: string): string {
  if (!rawPath) return '/';
  const pathWithoutQuery = rawPath.split('?')[0].split('#')[0];
  const trimmed = pathWithoutQuery.replace(/\/+$/, '') || '/';

  // Valid dedicated product showcase route: /catalog/<category>/<product>
  const productMatch = parseProductRoute(trimmed);
  if (productMatch) {
    return `/catalog/${productMatch.categoryId}/${productMatch.productSlug}`;
  }

  // Collapse malformed/duplicate catalog routes (e.g. /catalog/catalog, /catalog/)
  if (trimmed === '/catalog' || trimmed.startsWith('/catalog/')) {
    return '/catalog';
  }
  if (trimmed === '/about' || trimmed.startsWith('/about/')) {
    return '/about';
  }
  if (trimmed === '/contact' || trimmed.startsWith('/contact/')) {
    return '/contact';
  }
  return '/';
}

const RouteFallback: React.FC = () => (
  <div style={{ minHeight: '60vh', background: '#FBF9F5' }} aria-busy="true" />
);

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizeRoutePath(window.location.pathname);
    }
    return '/';
  });
  const [currentSearch, setCurrentSearch] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.search || '';
    }
    return '';
  });

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Luxury Wedding Boxes');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const currentPathRef = useRef(currentPath);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    currentPathRef.current = currentPath;
  }, [currentPath]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  // Clean up any malformed duplicate route paths in address bar on initial load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const raw = window.location.pathname;
      const isValidProduct = Boolean(parseProductRoute(raw));
      if (raw.startsWith('/catalog/') && raw !== '/catalog' && !isValidProduct) {
        const cleanUrl = '/catalog' + (window.location.search || '') + (window.location.hash || '');
        window.history.replaceState({}, '', cleanUrl);
      } else if (raw.startsWith('/about/') && raw !== '/about') {
        const cleanUrl = '/about' + (window.location.search || '') + (window.location.hash || '');
        window.history.replaceState({}, '', cleanUrl);
      } else if (raw.startsWith('/contact/') && raw !== '/contact') {
        const cleanUrl = '/contact' + (window.location.search || '') + (window.location.hash || '');
        window.history.replaceState({}, '', cleanUrl);
      }
    }
  }, []);

  // Sync with browser back/forward buttons & initial hash links
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
      setCurrentSearch(window.location.search || '');
    };

    let hashTimer: number | null = null;
    let scrollToHash: (() => void) | null = null;
    if (window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      scrollToHash = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        }
      };
      hashTimer = window.setTimeout(scrollToHash, 150);
      window.addEventListener('load', scrollToHash, { once: true });
    }

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (hashTimer !== null) window.clearTimeout(hashTimer);
      if (scrollToHash) window.removeEventListener('load', scrollToHash);
    };
  }, []);

  const handleNavigate = useCallback((path: string, hash?: string) => {
    const [rawPath, targetSearch] = path.split('?');
    const targetPathname = normalizeRoutePath(rawPath);

    // Strictly validate hash: only accept if it begins with '#'
    const validHash = hash && hash.startsWith('#') ? hash : '';
    const queryString = targetSearch ? `?${targetSearch}` : '';

    const fullUrl =
      targetPathname === '/'
        ? validHash
          ? `/${validHash}`
          : queryString
          ? `/${queryString}`
          : '/'
        : `${targetPathname}${queryString}${validHash}`;

    if (targetPathname === currentPathRef.current) {
      if (targetSearch) {
        window.history.pushState({}, '', fullUrl);
        setCurrentSearch(queryString);
        return;
      }
      if (validHash && validHash !== '#home') {
        const el = document.getElementById(validHash.replace('#', ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', fullUrl);
    currentPathRef.current = targetPathname;
    setCurrentPath(targetPathname);
    setCurrentSearch(queryString);

    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }

    if (validHash && validHash !== '#home') {
      navTimerRef.current = window.setTimeout(() => {
        navTimerRef.current = null;
        const el = document.getElementById(validHash.replace('#', ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }, 70);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const handleOpenQuote = useCallback((category?: string) => {
    if (category) {
      setSelectedCategory(category);
    }
    void loadQuoteModal();
    setQuoteModalOpen(true);
  }, []);

  const handleOpenPrivacy = useCallback(() => {
    void loadLegalModal();
    setLegalModalType('privacy');
  }, []);

  const handleOpenTerms = useCallback(() => {
    void loadLegalModal();
    setLegalModalType('terms');
  }, []);

  const handleCloseQuote = useCallback(() => setQuoteModalOpen(false), []);
  const handleCloseLegal = useCallback(() => setLegalModalType(null), []);

  const handleScrollToForm = useCallback(
    (category?: string) => {
      if (currentPathRef.current !== '/') {
        handleNavigate('/', '#contact');
        if (category) setSelectedCategory(category);
        return;
      }

      if (category) {
        setSelectedCategory(category);
      }
      const formElement = document.getElementById('contact');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [handleNavigate]
  );

  const handleBookOrder = useCallback(
    () => handleScrollToForm('In-House Manufacturing'),
    [handleScrollToForm]
  );

  const handleExploreGifting = useCallback(
    () => handleNavigate('/catalog?category=corporate-gifting'),
    [handleNavigate]
  );

  const handleSelectIndustry = useCallback(
    (name?: string) => handleScrollToForm(`Industry: ${name}`),
    [handleScrollToForm]
  );

  // IntersectionObserver for homepage section scroll reveals
  useEffect(() => {
    if (currentPath !== '/') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const sectionElements = document.querySelectorAll(
      '#home, #categories, #acrylic, #manufacturing, #process, #industries, #why-us, #contact'
    );
    sectionElements.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, [currentPath]);

  const productRoute = parseProductRoute(currentPath);

  let mainContent: React.ReactNode;
  if (productRoute) {
    mainContent = (
      <main id="main-content" className="catalog-route-main" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <ProductShowcasePage
            categoryId={productRoute.categoryId}
            productSlug={productRoute.productSlug}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
            onOpenPrivacy={handleOpenPrivacy}
            onOpenTerms={handleOpenTerms}
          />
        </Suspense>
      </main>
    );
  } else if (currentPath === '/catalog') {
    mainContent = (
      <main id="main-content" className="catalog-route-main" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <CatalogPage
            routeSearch={currentSearch}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
            onOpenPrivacy={handleOpenPrivacy}
            onOpenTerms={handleOpenTerms}
            onPrefetchRoute={prefetchRoute}
          />
        </Suspense>
      </main>
    );
  } else if (currentPath === '/about') {
    mainContent = (
      <main id="main-content" className="about-route-main" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <AboutPage
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
            onOpenPrivacy={handleOpenPrivacy}
            onOpenTerms={handleOpenTerms}
          />
        </Suspense>
      </main>
    );
  } else if (currentPath === '/contact') {
    mainContent = (
      <main id="main-content" className="contact-route-main" tabIndex={-1}>
        <Suspense fallback={<RouteFallback />}>
          <ContactPage
            onNavigate={handleNavigate}
            onOpenPrivacy={handleOpenPrivacy}
            onOpenTerms={handleOpenTerms}
          />
        </Suspense>
      </main>
    );
  } else {
    mainContent = (
      <main id="main-content" tabIndex={-1}>
        <HeroSection
          onOpenQuote={handleOpenQuote}
          onNavigate={handleNavigate}
          onPrefetchRoute={prefetchRoute}
        />

        <div className="content-stack-flow">
          <ManufacturingCategories
            onSelectCategory={handleScrollToForm}
            onNavigate={handleNavigate}
          />

          <AcrylicCreations
            onSelectProduct={handleScrollToForm}
            onNavigate={handleNavigate}
          />

          <HomeStats />

          <ManufacturingCapabilities onBookOrder={handleBookOrder} />

          <PremiumGiftingShowcase onExploreCollection={handleExploreGifting} />

          <ClientIndustries onSelectIndustry={handleSelectIndustry} />

          <WhyChooseUs />

          <B2BInquiryForm initialCategory={selectedCategory} />

          <Footer
            onOpenPrivacy={handleOpenPrivacy}
            onOpenTerms={handleOpenTerms}
            onNavigate={handleNavigate}
            onPrefetchRoute={prefetchRoute}
          />
        </div>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {currentPath === '/' && <GlobalFixedBackground />}

      <Navbar
        onOpenQuote={handleOpenQuote}
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onPrefetchRoute={prefetchRoute}
      />

      {mainContent}

      {quoteModalOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={quoteModalOpen}
            onClose={handleCloseQuote}
            category={selectedCategory}
          />
        </Suspense>
      )}

      {legalModalType && (
        <Suspense fallback={null}>
          <LegalModal type={legalModalType} onClose={handleCloseLegal} />
        </Suspense>
      )}

      <WhatsAppContact phoneNumber={BUSINESS_PHONE_E164} />
    </div>
  );
}

export default App;

import React, { useState, useEffect, useRef } from 'react';
import { BrandLogo } from './BrandLogo';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenQuote: (category?: string) => void;
  currentPath?: string;
  onNavigate?: (path: string, hash?: string) => void;
  onPrefetchRoute?: (path: string) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const NAV_LINKS = [
  { label: 'Home', href: '/', path: '/', id: 'home' },
  { label: 'Catalog', href: '/catalog', path: '/catalog', id: 'catalog' },
  { label: 'About Us', href: '/about', path: '/about', id: 'about' },
  { label: 'Contact Us', href: '/contact', path: '/contact', id: 'contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = React.memo(({
  onOpenQuote,
  currentPath = '/',
  onNavigate,
  onPrefetchRoute,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const isCatalog = currentPath === '/catalog' || currentPath.startsWith('/catalog');
  const isAbout = currentPath === '/about' || currentPath.startsWith('/about');
  const isContact = currentPath === '/contact' || currentPath.startsWith('/contact');
  const isHome = !isCatalog && !isAbout && !isContact;

  // Lightweight rAF-throttled scroll check — zero getBoundingClientRect() forced reflows
  useEffect(() => {
    let ticking = false;
    const syncScroll = () => {
      ticking = false;
      const next = window.scrollY > 20;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncScroll);
      }
    };

    syncScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on resize to desktop breakpoint
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  // Keyboard trap, Escape dismissal, and focus restoration for mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
    firstLink?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      } else if (e.key === 'Tab' && drawerRef.current) {
        const focusables = [
          ...(toggleBtnRef.current ? [toggleBtnRef.current] : []),
          ...Array.from(drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)),
        ];
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.href = path;
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isNavItemActive = (id: string) => {
    if (id === 'catalog') return isCatalog;
    if (id === 'about') return isAbout;
    if (id === 'contact') return isContact;
    return isHome;
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-left-col">
          <BrandLogo onClick={handleLogoClick} />
        </div>

        <nav className="navbar-desktop-nav" aria-label="Main Navigation">
          <ul className="navbar-links-list">
            {NAV_LINKS.map((link) => {
              const isActive = isNavItemActive(link.id);
              return (
                <li key={link.id} className="navbar-item">
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.path)}
                    onMouseEnter={() => onPrefetchRoute?.(link.path)}
                    onFocus={() => onPrefetchRoute?.(link.path)}
                    className={`navbar-link ${isActive ? 'navbar-link-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar-right-col">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="navbar-cta-btn"
            id="nav-get-quote-btn"
            aria-label="Get B2B Quote"
          >
            <span>Get B2B Quote</span>
            <ArrowRight size={15} className="navbar-cta-arrow" />
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="navbar-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className="navbar-mobile-backdrop"
          aria-hidden="true"
          onClick={() => {
            setMobileMenuOpen(false);
            toggleBtnRef.current?.focus();
          }}
        />
      )}

      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          className="navbar-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="navbar-mobile-container">
            <ul className="navbar-mobile-links">
              {NAV_LINKS.map((link) => {
                const isActive = isNavItemActive(link.id);
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      onTouchStart={() => onPrefetchRoute?.(link.path)}
                      className={`navbar-mobile-link ${isActive ? 'navbar-mobile-link-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="navbar-mobile-actions">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="navbar-cta-btn navbar-mobile-cta"
              >
                <span>Get B2B Quote</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
});

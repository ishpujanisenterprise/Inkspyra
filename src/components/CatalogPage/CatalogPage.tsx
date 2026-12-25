import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_CRAFT_STEPS,
  type CatalogCategory,
  type CatalogProduct,
} from './catalogData';
import { Footer } from '../Footer';
import { getProductUrl } from '../../utils/catalogRoutes';
import { buildProductWhatsAppUrl } from '../../utils/inquiryWhatsApp';
import './CatalogPage.css';

interface CatalogPageProps {
  routeSearch?: string;
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onPrefetchRoute?: (path: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  routeSearch,
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
  onPrefetchRoute,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const queryCat = params.get('category');
      if (queryCat && CATALOG_CATEGORIES.some((c) => c.id === queryCat)) {
        return queryCat;
      }
    }
    return 'luxury-wedding';
  });

  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const collectionRef = useRef<HTMLElement>(null);
  const lookbookRef = useRef<HTMLElement>(null);
  const tabRailRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Sync active category with browser back/forward and query changes
  useEffect(() => {
    const handleUrlChange = () => {
      const params = new URLSearchParams(window.location.search);
      const queryCat = params.get('category');
      if (queryCat && CATALOG_CATEGORIES.some((c) => c.id === queryCat)) {
        setActiveCategoryId(queryCat);
      } else {
        setActiveCategoryId('luxury-wedding');
      }
    };

    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  // Sync when App navigates within /catalog?category=... without dispatching synthetic popstate
  useEffect(() => {
    if (routeSearch === undefined) return;
    const params = new URLSearchParams(routeSearch);
    const queryCat = params.get('category');
    if (queryCat && CATALOG_CATEGORIES.some((c) => c.id === queryCat)) {
      setActiveCategoryId(queryCat);
    } else if (!queryCat) {
      setActiveCategoryId('luxury-wedding');
    }
  }, [routeSearch]);

  // Update document title dynamically
  useEffect(() => {
    const currentCat = CATALOG_CATEGORIES.find((c) => c.id === activeCategoryId);
    const catName = currentCat ? currentCat.name : 'Collections';
    document.title = `${catName} — Product Catalog | INKSPYRA INDUSTRIES`;
  }, [activeCategoryId]);

  // Keep active tab comfortably visible in horizontal mobile rail
  useEffect(() => {
    const rail = tabRailRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLButtonElement>(
      `[data-cat-id="${activeCategoryId}"]`
    );
    if (!activeBtn) return;

    const railRect = rail.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const offsetLeft =
      btnRect.left - railRect.left + rail.scrollLeft - railRect.width / 2 + btnRect.width / 2;

    rail.scrollTo({
      left: Math.max(0, offsetLeft),
      behavior: 'smooth',
    });
  }, [activeCategoryId]);

  // Reveal observer — pure IntersectionObserver (zero scroll-linked getBoundingClientRect loops)
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>('[data-reveal]');

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    // One-time initial viewport check for elements already at or above scroll position
    const rafId = window.requestAnimationFrame(() => {
      const limit = window.innerHeight * 0.98;
      targets.forEach((el) => {
        if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top < limit) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const activeCategory: CatalogCategory =
    CATALOG_CATEGORIES.find((c) => c.id === activeCategoryId) || CATALOG_CATEGORIES[0];

  const handleCategorySelect = (categoryId: string, scrollToShowcase = false) => {
    if (categoryId === activeCategoryId && !scrollToShowcase) return;

    if (categoryId !== activeCategoryId) {
      setIsTransitioning(true);
      setActiveCategoryId(categoryId);

      const newUrl = `/catalog?category=${categoryId}`;
      window.history.pushState({ category: categoryId }, '', newUrl);

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
        transitionTimerRef.current = null;
      }, 240);
    }

    if (scrollToShowcase && collectionRef.current) {
      const top =
        collectionRef.current.getBoundingClientRect().top + window.scrollY - 126;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % CATALOG_CATEGORIES.length;
    if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + CATALOG_CATEGORIES.length) % CATALOG_CATEGORIES.length;
    if (e.key === 'Home') nextIndex = 0;
    if (e.key === 'End') nextIndex = CATALOG_CATEGORIES.length - 1;

    if (nextIndex >= 0) {
      e.preventDefault();
      const target = CATALOG_CATEGORIES[nextIndex];
      handleCategorySelect(target.id, false);
      const nextBtn = tabRailRef.current?.querySelector<HTMLButtonElement>(
        `[data-cat-id="${target.id}"]`
      );
      nextBtn?.focus();
    }
  };

  const handleProductClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: CatalogProduct
  ) => {
    e.preventDefault();
    onNavigate(getProductUrl(activeCategory.id, product.id));
  };

  const scrollToLookbook = () => {
    if (!lookbookRef.current) return;
    const top =
      lookbookRef.current.getBoundingClientRect().top + window.scrollY - 126;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  // Convenience references for the curated asymmetric 7-collection lookbook
  const [wedding, corporate, packaging, mdf, acrylic, signage, custom] = CATALOG_CATEGORIES;

  return (
    <div className="showroom-page" id="catalog-top" ref={pageRef}>
      {/* =========================================================================
          1. EDITORIAL SHOWROOM HERO — Atelier Monograph Opening Spread
          ========================================================================= */}
      <section className="showroom-hero" aria-label="Inkspyra Catalog Introduction">
        <div className="showroom-container sr-hero-shell">
          {/* Folio Top Strip */}
          <div className="sr-hero-folio">
            <span className="sr-hero-folio-brand">
              <span className="showroom-eyebrow-rule" aria-hidden="true" />
              <span>Inkspyra Atelier</span>
            </span>
            <span className="sr-hero-folio-mid">07 Curated Collections</span>
            <span className="sr-hero-folio-right">Bespoke Packaging &amp; Fabrication</span>
          </div>

          {/* Asymmetric Masthead */}
          <div className="sr-hero-masthead">
            <h1 className="sr-hero-title">
              Beyond Packaging.
              <br />
              <em>Built to Be Kept.</em>
            </h1>

            <div className="sr-hero-intro">
              <p className="sr-hero-lead">
                Bespoke rigid packaging, corporate and wedding gifting, precision MDF,
                cast acrylic, and architectural display solutions — engineered in-house
                and made to order.
              </p>

              <div className="sr-hero-actions">
                <button
                  type="button"
                  className="showroom-btn-primary"
                  onClick={scrollToLookbook}
                >
                  <span>Explore Collections</span>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  className="showroom-link-subtle"
                  onClick={() => onOpenQuote('Bespoke Catalog Consultation')}
                >
                  <span>Request a Custom Brief</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Stage with Subtle Champagne (#E9E1D4) Horizon Band */}
        <div className="sr-hero-stage">
          <div className="showroom-container">
            <div className="sr-hero-triptych">
              {/* Plate 01 — Dominant Anchor (3:2 natural ratio) */}
              <button
                type="button"
                className="sr-hero-plate sr-hero-plate-lead"
                onClick={() => handleCategorySelect('premium-packaging', true)}
                aria-label="Explore Premium Packaging collection"
              >
                <span className="sr-hero-plate-frame is-lead">
                  <img
                    src="/images/catalog-hero-atelier-ensemble.webp"
                    alt="Open deep ink-navy linen rigid presentation box with single magnetic flap, satin champagne-gold foil pinstripe border, and empty velvet cavities beside an ivory ribboned box and clear cast acrylic slab on travertine"
                    width={1248}
                    height={832}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </span>
                <span className="sr-hero-plate-meta">
                  <span className="sr-hero-plate-num">01</span>
                  <span className="sr-hero-plate-label">Rigid Packaging &amp; Presentation</span>
                  <ArrowUpRight className="sr-hero-plate-arrow" size={14} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </button>

              {/* Plate 02 — Wedding & Precision MDF (4:3 natural ratio) */}
              <button
                type="button"
                className="sr-hero-plate sr-hero-plate-second"
                onClick={() => handleCategorySelect('luxury-wedding', true)}
                aria-label="Explore Luxury Wedding Collections"
              >
                <span className="sr-hero-plate-frame is-side">
                  <img
                    src="/images/catalog-hero-wedding-mdf-craft.webp"
                    alt="Open warm-ivory matte-lacquer MDF wedding keepsake box with precision laser-cut geometric fretwork lid, burgundy velvet lining, blank cotton deckle-edge cards tied in champagne silk, and matching octagonal favor box"
                    width={1152}
                    height={864}
                    loading="eager"
                    decoding="async"
                  />
                </span>
                <span className="sr-hero-plate-meta">
                  <span className="sr-hero-plate-num">02</span>
                  <span className="sr-hero-plate-label">Wedding &amp; MDF Craft</span>
                  <ArrowUpRight className="sr-hero-plate-arrow" size={14} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </button>

              {/* Plate 03 — Acrylic & Illuminated Displays (4:3 natural ratio) */}
              <button
                type="button"
                className="sr-hero-plate sr-hero-plate-third"
                onClick={() => handleCategorySelect('displays-signage', true)}
                aria-label="Explore Displays & Signage collection"
              >
                <span className="sr-hero-plate-frame is-side">
                  <img
                    src="/images/catalog-hero-acrylic-display-plinth.webp"
                    alt="Illuminated satin-ice frosted cast-acrylic display plinth with brushed brass collar and deep navy base topped with clear and champagne-smoke beveled cast acrylic risers and a matte ivory ceramic sphere"
                    width={1152}
                    height={864}
                    loading="eager"
                    decoding="async"
                  />
                </span>
                <span className="sr-hero-plate-meta">
                  <span className="sr-hero-plate-num">03</span>
                  <span className="sr-hero-plate-label">Acrylic &amp; Display Plinths</span>
                  <ArrowUpRight className="sr-hero-plate-arrow" size={14} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Quiet Editorial Capabilities Index */}
            <dl className="sr-hero-index" aria-label="Catalog Overview">
              <div>
                <dt>Collections</dt>
                <dd>07 Curated Lines</dd>
              </div>
              <div>
                <dt>Materials</dt>
                <dd>Rigid &middot; MDF &middot; Cast Acrylic</dd>
              </div>
              <div>
                <dt>Execution</dt>
                <dd>In-House CAD to Dispatch</dd>
              </div>
              <div>
                <dt>Production</dt>
                <dd>Made to Order &middot; Pan-India</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2 & 3. COLLECTION SHELL — Scopes Sticky Rail to Active Collection Gallery
          (Releases naturally before Lookbook, Craftsmanship & Footer)
          ========================================================================= */}
      <div className="showroom-collection-shell">
        <nav
          className="showroom-sticky-nav"
          aria-label="Product Collections"
        >
          <div className="showroom-container showroom-sticky-inner">
            <div
              className="showroom-tab-rail"
              role="tablist"
              aria-label="Inkspyra Catalog Collections"
              ref={tabRailRef}
            >
              {CATALOG_CATEGORIES.map((cat, idx) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    data-cat-id={cat.id}
                    aria-selected={isActive}
                    aria-controls={`catalog-panel-${cat.id}`}
                    id={`catalog-tab-${cat.id}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`showroom-tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleCategorySelect(cat.id, true)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    <span className="showroom-tab-num">{cat.index}</span>
                    <span className="showroom-tab-label">{cat.shortName}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="showroom-rail-index-link"
              onClick={scrollToLookbook}
            >
              <span>Lookbook</span>
              <ArrowRight size={13} strokeWidth={1.8} />
            </button>
          </div>
        </nav>

        {/* =========================================================================
          3. ACTIVE COLLECTION SHOWCASE (Dynamic Editorial Gallery)
          ========================================================================= */}
        <section
          ref={collectionRef}
          id={`catalog-panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`catalog-tab-${activeCategory.id}`}
          className={`showroom-active-section ${isTransitioning ? 'is-fading' : 'is-visible'}`}
        >
          <div className="showroom-container">
            {/* Quiet Editorial Breadcrumb */}
            <nav className="showroom-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('/')}
                    className="showroom-crumb-link"
                  >
                    Home
                  </button>
                </li>
                <li aria-hidden="true" className="showroom-crumb-sep">
                  <ChevronRight size={12} />
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('luxury-wedding', true)}
                    className="showroom-crumb-link"
                  >
                    Catalog
                  </button>
                </li>
                <li aria-hidden="true" className="showroom-crumb-sep">
                  <ChevronRight size={12} />
                </li>
                <li aria-current="page" className="showroom-crumb-current">
                  {activeCategory.name}
                </li>
              </ol>
            </nav>

            {/* Editorial Spread Header */}
            <div className="showroom-collection-header">
              <div className="showroom-collection-meta">
                <span className="showroom-collection-num" aria-hidden="true">
                  {activeCategory.index}
                </span>
                <p className="showroom-eyebrow">
                  <span className="showroom-eyebrow-rule" aria-hidden="true" />
                  <span>{activeCategory.eyebrow}</span>
                </p>
                <h2 className="showroom-collection-title">
                  {activeCategory.headingPrefix}{' '}
                  <em>{activeCategory.headingHighlight}</em>
                </h2>
                <p className="showroom-collection-tagline">{activeCategory.tagline}</p>
                <p className="showroom-collection-desc">{activeCategory.description}</p>

                <div className="showroom-collection-actions">
                  <button
                    type="button"
                    className="showroom-btn-primary"
                    onClick={() => onOpenQuote(activeCategory.name)}
                  >
                    <span>Request Collection Quote</span>
                    <ArrowRight size={15} strokeWidth={1.8} />
                  </button>
                  <span className="showroom-collection-count">
                    {String(activeCategory.products.length).padStart(2, '0')} Pieces &middot;{' '}
                    {activeCategory.materialNote}
                  </span>
                </div>
              </div>
            </div>

            {/* Curated Gallery Monograph Plates */}
            <div
              className={`showroom-gallery-grid ${
                activeCategory.products.length === 6
                  ? 'is-six-up'
                  : activeCategory.products.length === 5
                    ? 'is-five-up'
                    : activeCategory.products.length === 7
                      ? 'is-seven-up'
                      : 'is-eight-up'
              }`}
            >
              {activeCategory.products.map((product, idx) => {
                const isEditorialWide =
                  activeCategory.products.length === 6
                    ? idx === 0 || idx === 3 || idx === 4
                    : activeCategory.products.length === 7
                      ? idx === 0 || idx === 6
                      : idx === 0;
                const productUrl = getProductUrl(activeCategory.id, product.id);
                return (
                  <a
                    key={product.id}
                    href={productUrl}
                    className={`showroom-plate ${isEditorialWide ? 'showroom-plate-wide' : ''}`}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    onClick={(e) => handleProductClick(e, product)}
                    onMouseEnter={() => onPrefetchRoute?.(productUrl)}
                    onFocus={() => onPrefetchRoute?.(productUrl)}
                    aria-label={`View ${product.title} showcase and gallery`}
                  >
                    <div className="showroom-plate-media">
                      <img
                        src={product.image}
                        alt={product.alt}
                        width={1200}
                        height={896}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div className="showroom-plate-body">
                      <div className="showroom-plate-toprow">
                        <span className="showroom-plate-index">
                          {String(idx + 1).padStart(2, '0')} &mdash; {product.categoryLabel}
                        </span>
                        <span className="showroom-plate-enquire" aria-hidden="true">
                          <span>View</span>
                          <ArrowUpRight size={14} strokeWidth={1.8} />
                        </span>
                      </div>
                      <h3 className="showroom-plate-title">{product.title}</h3>
                      <p className="showroom-plate-desc">{product.description}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </div>

          {/* =========================================================================
          4. THE SEVEN COLLECTIONS — Editorial Lookbook Directory (Linen Band)
          Asymmetrical magazine-inspired rhythm (no repetitive card grid)
          ========================================================================= */}
  <section
    className="showroom-lookbook"
    id="all-collections"
    ref={lookbookRef}
    aria-label="All Seven Inkspyra Collections"
  >
    <div className="showroom-container">
      <div className="showroom-lookbook-header" data-reveal>
        <div>
          <p className="showroom-eyebrow">
            <span className="showroom-eyebrow-rule" aria-hidden="true" />
            <span>Collection Index &middot; 01 &mdash; 07</span>
          </p>
          <h2 className="showroom-section-heading">
            Seven Expressions of <em>Craftsmanship</em>
          </h2>
        </div>
        <p className="showroom-lookbook-note">
          Each line is engineered and finished in-house — select any collection to
          inspect individual pieces or initiate a custom specification.
        </p>
      </div>

      {/* SPREAD 01: Luxury Wedding — Wide Horizontal Editorial Feature */}
      <article
        className={`lookbook-spread-wide ${activeCategoryId === wedding.id ? 'is-current' : ''}`}
        data-reveal
      >
        <div className="lookbook-spread-media">
          <img
            src={wedding.coverImage}
            alt={wedding.coverAlt}
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="lookbook-spread-copy">
          <span className="lookbook-index">{wedding.index}</span>
          <h3 className="lookbook-title">{wedding.name}</h3>
          <p className="lookbook-tagline">{wedding.tagline}</p>
          <p className="lookbook-desc">{wedding.description}</p>
          <button
            type="button"
            className="lookbook-cta"
            onClick={() => handleCategorySelect(wedding.id, true)}
          >
            <span>Explore Collection</span>
            <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>
      </article>

      {/* SPREAD 02 & 03: Corporate Gifting & Premium Packaging — Asymmetric Diptych */}
      <div className="lookbook-diptych" data-reveal>
        <article
          className={`lookbook-diptych-item is-wide ${activeCategoryId === corporate.id ? 'is-current' : ''}`}
        >
          <div className="lookbook-diptych-media">
            <img
              src={corporate.coverImage}
              alt={corporate.coverAlt}
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="lookbook-diptych-copy">
            <span className="lookbook-index">{corporate.index}</span>
            <h3 className="lookbook-title">{corporate.name}</h3>
            <p className="lookbook-tagline">{corporate.tagline}</p>
            <button
              type="button"
              className="lookbook-cta"
              onClick={() => handleCategorySelect(corporate.id, true)}
            >
              <span>Discover More</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </article>

        <article
          className={`lookbook-diptych-item is-tall ${activeCategoryId === packaging.id ? 'is-current' : ''}`}
        >
          <div className="lookbook-diptych-media">
            <img
              src={packaging.coverImage}
              alt={packaging.coverAlt}
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="lookbook-diptych-copy">
            <span className="lookbook-index">{packaging.index}</span>
            <h3 className="lookbook-title">{packaging.name}</h3>
            <p className="lookbook-tagline">{packaging.tagline}</p>
            <button
              type="button"
              className="lookbook-cta"
              onClick={() => handleCategorySelect(packaging.id, true)}
            >
              <span>Discover More</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </article>
      </div>

      {/* SPREAD 04: MDF Creations — Reversed Architectural Split */}
      <article
        className={`lookbook-spread-wide is-reversed ${activeCategoryId === mdf.id ? 'is-current' : ''}`}
        data-reveal
      >
        <div className="lookbook-spread-media">
          <img
            src={mdf.coverImage}
            alt={mdf.coverAlt}
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="lookbook-spread-copy">
          <span className="lookbook-index">{mdf.index}</span>
          <h3 className="lookbook-title">{mdf.name}</h3>
          <p className="lookbook-tagline">{mdf.tagline}</p>
          <p className="lookbook-desc">{mdf.description}</p>
          <button
            type="button"
            className="lookbook-cta"
            onClick={() => handleCategorySelect(mdf.id, true)}
          >
            <span>Explore Collection</span>
            <ArrowRight size={15} strokeWidth={1.75} />
          </button>
        </div>
      </article>

      {/* SPREAD 05 & 06: Acrylic Creations & Displays & Signage — Balanced Diptych */}
      <div className="lookbook-diptych is-flipped" data-reveal>
        <article
          className={`lookbook-diptych-item is-tall ${activeCategoryId === acrylic.id ? 'is-current' : ''}`}
        >
          <div className="lookbook-diptych-media">
            <img
              src={acrylic.coverImage}
              alt={acrylic.coverAlt}
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="lookbook-diptych-copy">
            <span className="lookbook-index">{acrylic.index}</span>
            <h3 className="lookbook-title">{acrylic.name}</h3>
            <p className="lookbook-tagline">{acrylic.tagline}</p>
            <button
              type="button"
              className="lookbook-cta"
              onClick={() => handleCategorySelect(acrylic.id, true)}
            >
              <span>Discover More</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </article>

        <article
          className={`lookbook-diptych-item is-wide ${activeCategoryId === signage.id ? 'is-current' : ''}`}
        >
          <div className="lookbook-diptych-media">
            <img
              src={signage.coverImage}
              alt={signage.coverAlt}
              width={1200}
              height={896}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="lookbook-diptych-copy">
            <span className="lookbook-index">{signage.index}</span>
            <h3 className="lookbook-title">{signage.name}</h3>
            <p className="lookbook-tagline">{signage.tagline}</p>
            <button
              type="button"
              className="lookbook-cta"
              onClick={() => handleCategorySelect(signage.id, true)}
            >
              <span>Discover More</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </article>
      </div>

      {/* SPREAD 07: Custom Solutions — Monumental Finale Plate */}
      <article
        className={`lookbook-spread-finale ${activeCategoryId === custom.id ? 'is-current' : ''}`}
        data-reveal
      >
        <div className="lookbook-finale-media">
          <img
            src={custom.coverImage}
            alt={custom.coverAlt}
            width={1200}
            height={896}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="lookbook-finale-copy">
          <span className="lookbook-index">{custom.index} &middot; Made to Order</span>
          <h3 className="lookbook-title">{custom.name}</h3>
          <p className="lookbook-tagline">{custom.tagline}</p>
          <p className="lookbook-desc">{custom.description}</p>
          <div className="lookbook-finale-actions">
            <button
              type="button"
              className="lookbook-cta"
              onClick={() => handleCategorySelect(custom.id, true)}
            >
              <span>Explore Custom Line</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              className="showroom-link-subtle"
              onClick={() => onOpenQuote('Custom Bespoke Project')}
            >
              <span>Start a Custom Brief</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>

  {/* =========================================================================
          5. CRAFTSMANSHIP & ATELIER STORYTELLING
          ========================================================================= */}
  <section className="showroom-craft" aria-label="Inkspyra Craftsmanship Process">
    <div className="showroom-container">
      <div className="showroom-craft-layout">
        <div className="showroom-craft-intro" data-reveal>
          <p className="showroom-eyebrow">
            <span className="showroom-eyebrow-rule" aria-hidden="true" />
            <span>Inside the Atelier</span>
          </p>
          <h2 className="showroom-section-heading">
            Precision at Every <em>Millimetre</em>
          </h2>
          <p className="showroom-craft-lead">
            Every box, plaque, hamper, and architectural fixture moves through our own
            floor — from CAD blueprint and laser joinery to hand assembly and final
            quality sign-off.
          </p>
          <p className="showroom-craft-hint" aria-hidden="true">
            Swipe to explore the studio &rarr;
          </p>
        </div>

        <div className="showroom-craft-grid" data-reveal>
          {CATALOG_CRAFT_STEPS.map((step) => (
            <figure key={step.index} className="showroom-craft-card">
              <div className="showroom-craft-img">
                <img
                  src={step.image}
                  alt={step.alt}
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="showroom-craft-caption">
                <span className="showroom-craft-num">{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  </section>

  {/* =========================================================================
          6. BESPOKE COMMISSIONS & CLOSING B2B CTA (Seamless Transition into Footer)
          ========================================================================= */}
  <section className="showroom-closing" aria-label="Bespoke Enquiries and B2B Quotations">
    <div className="showroom-container">
      <div className="showroom-closing-inner" data-reveal>
        <p className="showroom-eyebrow is-light">
          <span className="showroom-eyebrow-rule" aria-hidden="true" />
          <span>Bespoke &amp; Bulk Commissions</span>
        </p>
        <h2 className="showroom-closing-title">
          Have Something Specific in <em>Mind?</em>
        </h2>
        <p className="showroom-closing-copy">
          Share your dimensions, material preferences, branding, or occasion timeline.
          Our production desk turns bespoke concepts into finished collections ready
          for pan-India dispatch.
        </p>
        <div className="showroom-closing-actions">
          <button
            type="button"
            className="showroom-btn-light"
            id="catalog-discuss-custom-btn"
            onClick={() => onOpenQuote('Custom Bespoke Project')}
          >
            <span>Request a Bulk B2B Quote</span>
            <ArrowRight size={16} strokeWidth={1.8} />
          </button>
          <a
            href={buildProductWhatsAppUrl({
              productName: `${activeCategory.name} Collection`,
              categoryName: activeCategory.name,
              productUrl:
                typeof window !== 'undefined'
                  ? `${window.location.origin}/catalog?category=${activeCategory.id}`
                  : undefined,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="showroom-link-light"
          >
            <span>Speak on WhatsApp</span>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  </section>

  {/* Existing Global Footer (Preserved Intact) */ }
  <Footer
    onOpenPrivacy={onOpenPrivacy}
    onOpenTerms={onOpenTerms}
    onNavigate={onNavigate}
  />
      </div >
      );
};

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  EXECUTIVE_GIFT_SETS_ITEMS,
  EXECUTIVE_GIFT_SETS_BASE_PATH,
  getExecutiveGiftSetBySlug,
  getExecutiveGiftSetUrl,
  type ExecutiveGiftSetProduct,
} from '../../data/executiveGiftSets';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './ExecutiveGiftSetsView.css';

interface ExecutiveGiftSetsViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const ExecutiveGiftSetsView: React.FC<ExecutiveGiftSetsViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: ExecutiveGiftSetProduct | null = getExecutiveGiftSetBySlug(selectedSlug);

  useEffect(() => {
    const syncFromUrl = () => {
      setSelectedSlug(readDesignSlugFromUrl());
      setLightboxOpen(false);
    };

    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  useEffect(() => {
    document.title = activeProduct
      ? `${activeProduct.name} — Executive Gift Sets | INKSPYRA INDUSTRIES`
      : 'Executive Gift Sets — Corporate Gifting | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: ExecutiveGiftSetProduct
  ) => {
    e.preventDefault();
    const url = getExecutiveGiftSetUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', EXECUTIVE_GIFT_SETS_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about ${activeProduct.name} (Executive Gift Sets).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="egs-page">
      {/* Clean Breadcrumb Bar */}
      <div className="egs-topbar">
        <div className="egs-container egs-topbar-inner">
          <nav className="egs-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="egs-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="egs-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a
                  href="/catalog?category=corporate-gifting"
                  onClick={(e) => handleLinkNav(e, '/catalog?category=corporate-gifting')}
                >
                  Corporate Gifting
                </a>
              </li>
              <li aria-hidden="true" className="egs-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={EXECUTIVE_GIFT_SETS_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Executive Gift Sets
                    </a>
                  </li>
                  <li aria-hidden="true" className="egs-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="egs-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="egs-crumb-current">
                  Executive Gift Sets
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={EXECUTIVE_GIFT_SETS_BASE_PATH}
              onClick={returnToCollection}
              className="egs-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Executive Gift Sets</span>
            </a>
          ) : (
            <a
              href="/catalog?category=corporate-gifting"
              onClick={(e) => handleLinkNav(e, '/catalog?category=corporate-gifting')}
              className="egs-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Corporate Gifting</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Matches Existing Wedding Collections)
           =================================================================== */
        <section className="egs-detail-section" aria-label={activeProduct.name}>
          <div className="egs-container">
            <div className="egs-detail-grid">
              <div className="egs-detail-media">
                <button
                  type="button"
                  className="egs-detail-img-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View full-size photograph of ${activeProduct.name}`}
                >
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.alt}
                    width={1024}
                    height={1024}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <span className="egs-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="egs-detail-info">
                <p className="egs-detail-category">Executive Gift Sets</p>
                <h1 className="egs-detail-title">{activeProduct.name}</h1>
                <p className="egs-detail-intro">{activeProduct.shortLine}</p>
                <p className="egs-detail-desc">{activeProduct.description}</p>

                <dl
                  className="egs-detail-specs"
                  aria-label="Design, structure, branding and corporate gifting details"
                >
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="egs-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="egs-detail-actions">
                  <button
                    type="button"
                    className="egs-btn-primary"
                    onClick={() =>
                      onOpenQuote(`Corporate Gifting — ${activeProduct.name}`)
                    }
                  >
                    <span>Enquire About This Set</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="egs-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="egs-detail-note">
                  Custom-manufactured to order for corporate and bulk gifting briefs.
                  Dimensions, contents, finishes, and branding details are confirmed directly
                  on enquiry.
                </p>
              </div>
            </div>
          </div>

          <ProductLightbox
            images={[
              {
                src: activeProduct.image,
                alt: activeProduct.alt,
                title: activeProduct.name,
                caption: activeProduct.shortLine,
              },
            ]}
            activeIndex={lightboxOpen ? 0 : null}
            onClose={() => setLightboxOpen(false)}
            onChangeIndex={() => {}}
          />
        </section>
      ) : (
        /* ===================================================================
           E-COMMERCE PRODUCT LISTING VIEW (Immediate 4-Product Grid)
           =================================================================== */
        <section className="egs-listing-section" aria-label="Executive Gift Sets Collection">
          <div className="egs-container">
            <header className="egs-header">
              <h1 className="egs-title">Executive Gift Sets</h1>
              <p className="egs-subtitle">
                Curated corporate presentation boxes crafted for executive desks, employee onboarding, client appreciation, and leadership gifting.
              </p>
            </header>

            <div className="egs-grid">
              {EXECUTIVE_GIFT_SETS_ITEMS.map((item, idx) => (
                <article key={item.slug} className="egs-card">
                  <a
                    href={getExecutiveGiftSetUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="egs-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="egs-card-media">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={1024}
                        height={1024}
                        loading="eager"
                        fetchPriority={idx < 2 ? 'high' : 'auto'}
                        decoding="async"
                      />
                    </div>

                    <div className="egs-card-body">
                      <h2 className="egs-card-title">{item.name}</h2>
                      <p className="egs-card-desc">{item.shortLine}</p>
                      <span className="egs-card-cta">
                        <span>View Details</span>
                        <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Preserved Global Footer */}
      <Footer
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
        onNavigate={onNavigate}
      />
    </div>
  );
};

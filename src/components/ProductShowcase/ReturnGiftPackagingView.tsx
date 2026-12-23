import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  RETURN_GIFT_ITEMS,
  RETURN_GIFT_BASE_PATH,
  getReturnGiftBySlug,
  getReturnGiftUrl,
  type ReturnGiftProduct,
} from '../../data/returnGiftPackaging';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './ReturnGiftPackagingView.css';

interface ReturnGiftPackagingViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const ReturnGiftPackagingView: React.FC<ReturnGiftPackagingViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: ReturnGiftProduct | null = getReturnGiftBySlug(selectedSlug);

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
      ? `${activeProduct.name} — Return Gift Packaging | INKSPYRA INDUSTRIES`
      : 'Return Gift Packaging — Luxury Wedding Collections | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: ReturnGiftProduct
  ) => {
    e.preventDefault();
    const url = getReturnGiftUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', RETURN_GIFT_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about the ${activeProduct.name} (Return Gift Packaging).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="rgp-page">
      {/* Clean Breadcrumb Bar */}
      <div className="rgp-topbar">
        <div className="rgp-container rgp-topbar-inner">
          <nav className="rgp-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="rgp-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="rgp-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a
                  href="/catalog?category=luxury-wedding"
                  onClick={(e) => handleLinkNav(e, '/catalog?category=luxury-wedding')}
                >
                  Luxury Wedding Collections
                </a>
              </li>
              <li aria-hidden="true" className="rgp-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={RETURN_GIFT_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Return Gift Packaging
                    </a>
                  </li>
                  <li aria-hidden="true" className="rgp-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="rgp-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="rgp-crumb-current">
                  Return Gift Packaging
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={RETURN_GIFT_BASE_PATH}
              onClick={returnToCollection}
              className="rgp-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Return Gift Packaging</span>
            </a>
          ) : (
            <a
              href="/catalog?category=luxury-wedding"
              onClick={(e) => handleLinkNav(e, '/catalog?category=luxury-wedding')}
              className="rgp-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Wedding Collection</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Matches Existing Wedding Collections)
           =================================================================== */
        <section className="rgp-detail-section" aria-label={activeProduct.name}>
          <div className="rgp-container">
            <div className="rgp-detail-grid">
              <div className="rgp-detail-media">
                <button
                  type="button"
                  className="rgp-detail-img-btn"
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
                  <span className="rgp-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="rgp-detail-info">
                <p className="rgp-detail-category">Return Gift Packaging</p>
                <h1 className="rgp-detail-title">{activeProduct.name}</h1>
                <p className="rgp-detail-intro">{activeProduct.shortLine}</p>
                <p className="rgp-detail-desc">{activeProduct.description}</p>

                <dl className="rgp-detail-specs" aria-label="Design, material and customisation details">
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="rgp-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="rgp-detail-actions">
                  <button
                    type="button"
                    className="rgp-btn-primary"
                    onClick={() =>
                      onOpenQuote(`Luxury Wedding Collections — ${activeProduct.name}`)
                    }
                  >
                    <span>Enquire About This Box</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rgp-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="rgp-detail-note">
                  Custom-manufactured to order. Dimensions, finishes, linings, and
                  personalisation details are confirmed directly on enquiry.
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
        <section className="rgp-listing-section" aria-label="Return Gift Packaging Collection">
          <div className="rgp-container">
            <header className="rgp-header">
              <h1 className="rgp-title">Return Gift Packaging</h1>
              <p className="rgp-subtitle">
                Decorative return gift boxes and personalised gifting solutions with refined laser-cut designs.
              </p>
            </header>

            <div className="rgp-grid">
              {RETURN_GIFT_ITEMS.map((item, idx) => (
                <article key={item.slug} className="rgp-card">
                  <a
                    href={getReturnGiftUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="rgp-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="rgp-card-media">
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

                    <div className="rgp-card-body">
                      <h2 className="rgp-card-title">{item.name}</h2>
                      <p className="rgp-card-desc">{item.shortLine}</p>
                      <span className="rgp-card-cta">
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

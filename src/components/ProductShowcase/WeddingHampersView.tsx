import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  WEDDING_HAMPERS,
  WEDDING_HAMPER_BASE_PATH,
  getWeddingHamperBySlug,
  getWeddingHamperUrl,
  type WeddingHamperProduct,
} from '../../data/weddingHampers';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './WeddingHampersView.css';

interface WeddingHampersViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const WeddingHampersView: React.FC<WeddingHampersViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: WeddingHamperProduct | null = getWeddingHamperBySlug(selectedSlug);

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
      ? `${activeProduct.name} — Wedding Hampers | INKSPYRA INDUSTRIES`
      : 'Wedding Hampers — Luxury Wedding Collections | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: WeddingHamperProduct
  ) => {
    e.preventDefault();
    const url = getWeddingHamperUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', WEDDING_HAMPER_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about the ${activeProduct.name} (Wedding Hampers).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="wh-page">
      {/* Clean Breadcrumb Bar */}
      <div className="wh-topbar">
        <div className="wh-container wh-topbar-inner">
          <nav className="wh-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="wh-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="wh-crumb-sep">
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
              <li aria-hidden="true" className="wh-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={WEDDING_HAMPER_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Wedding Hampers
                    </a>
                  </li>
                  <li aria-hidden="true" className="wh-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="wh-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="wh-crumb-current">
                  Wedding Hampers
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={WEDDING_HAMPER_BASE_PATH}
              onClick={returnToCollection}
              className="wh-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Wedding Hampers</span>
            </a>
          ) : (
            <a
              href="/catalog?category=luxury-wedding"
              onClick={(e) => handleLinkNav(e, '/catalog?category=luxury-wedding')}
              className="wh-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Wedding Collection</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Matches Wedding Invitation Boxes)
           =================================================================== */
        <section className="wh-detail-section" aria-label={activeProduct.name}>
          <div className="wh-container">
            <div className="wh-detail-grid">
              <div className="wh-detail-media">
                <button
                  type="button"
                  className="wh-detail-img-btn"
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
                  <span className="wh-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="wh-detail-info">
                <p className="wh-detail-category">Wedding Hampers</p>
                <h1 className="wh-detail-title">{activeProduct.name}</h1>
                <p className="wh-detail-desc">{activeProduct.description}</p>

                <dl className="wh-detail-specs" aria-label="Design and material details">
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="wh-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="wh-detail-actions">
                  <button
                    type="button"
                    className="wh-btn-primary"
                    onClick={() =>
                      onOpenQuote(`Luxury Wedding Collections — ${activeProduct.name}`)
                    }
                  >
                    <span>Enquire About This Hamper</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wh-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="wh-detail-note">
                  Custom-manufactured to order. Dimensions, finishes, compartments, and
                  personalisation are confirmed directly on enquiry.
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
        <section className="wh-listing-section" aria-label="Wedding Hampers Collection">
          <div className="wh-container">
            <header className="wh-header">
              <h1 className="wh-title">Wedding Hampers</h1>
              <p className="wh-subtitle">
                Thoughtful gifts, beautifully presented for celebrations that matter.
              </p>
            </header>

            <div className="wh-grid">
              {WEDDING_HAMPERS.map((item, idx) => (
                <article key={item.slug} className="wh-card">
                  <a
                    href={getWeddingHamperUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="wh-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="wh-card-media">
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

                    <div className="wh-card-body">
                      <h2 className="wh-card-title">{item.name}</h2>
                      <p className="wh-card-desc">{item.shortLine}</p>
                      <span className="wh-card-cta">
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

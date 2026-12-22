import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  CEREMONIAL_TRAYS,
  CEREMONIAL_TRAYS_BASE_PATH,
  getCeremonialTrayBySlug,
  getCeremonialTrayUrl,
  type CeremonialTrayProduct,
} from '../../data/ceremonialTrays';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './CeremonialTraysView.css';

interface CeremonialTraysViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const CeremonialTraysView: React.FC<CeremonialTraysViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: CeremonialTrayProduct | null = getCeremonialTrayBySlug(selectedSlug);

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
      ? `${activeProduct.name} — Ceremonial Trays & Platters | INKSPYRA INDUSTRIES`
      : 'Ceremonial Trays & Platters — Luxury Wedding Collections | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: CeremonialTrayProduct
  ) => {
    e.preventDefault();
    const url = getCeremonialTrayUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', CEREMONIAL_TRAYS_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about the ${activeProduct.name} (Ceremonial Trays & Platters).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="ct-page">
      {/* Clean Breadcrumb Bar */}
      <div className="ct-topbar">
        <div className="ct-container ct-topbar-inner">
          <nav className="ct-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="ct-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="ct-crumb-sep">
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
              <li aria-hidden="true" className="ct-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={CEREMONIAL_TRAYS_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Ceremonial Trays &amp; Platters
                    </a>
                  </li>
                  <li aria-hidden="true" className="ct-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="ct-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="ct-crumb-current">
                  Ceremonial Trays &amp; Platters
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={CEREMONIAL_TRAYS_BASE_PATH}
              onClick={returnToCollection}
              className="ct-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Trays &amp; Platters</span>
            </a>
          ) : (
            <a
              href="/catalog?category=luxury-wedding"
              onClick={(e) => handleLinkNav(e, '/catalog?category=luxury-wedding')}
              className="ct-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Wedding Collection</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Matches Invitation Boxes & Hampers)
           =================================================================== */
        <section className="ct-detail-section" aria-label={activeProduct.name}>
          <div className="ct-container">
            <div className="ct-detail-grid">
              <div className="ct-detail-media">
                <button
                  type="button"
                  className="ct-detail-img-btn"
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
                  <span className="ct-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="ct-detail-info">
                <p className="ct-detail-category">Ceremonial Trays &amp; Platters</p>
                <h1 className="ct-detail-title">{activeProduct.name}</h1>
                <p className="ct-detail-desc">{activeProduct.description}</p>

                <dl className="ct-detail-specs" aria-label="Design and craftsmanship details">
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="ct-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="ct-detail-actions">
                  <button
                    type="button"
                    className="ct-btn-primary"
                    onClick={() =>
                      onOpenQuote(`Luxury Wedding Collections — ${activeProduct.name}`)
                    }
                  >
                    <span>Enquire About This Piece</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ct-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="ct-detail-note">
                  Custom-manufactured to order. Sizes, materials, finishes, and personalisation
                  are confirmed directly on enquiry.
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
        <section className="ct-listing-section" aria-label="Ceremonial Trays & Platters Collection">
          <div className="ct-container">
            <header className="ct-header">
              <h1 className="ct-title">Ceremonial Trays &amp; Platters</h1>
              <p className="ct-subtitle">
                Beautifully presented, meaningfully celebrated for every wedding ritual.
              </p>
            </header>

            <div className="ct-grid">
              {CEREMONIAL_TRAYS.map((item, idx) => (
                <article key={item.slug} className="ct-card">
                  <a
                    href={getCeremonialTrayUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="ct-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="ct-card-media">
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

                    <div className="ct-card-body">
                      <h2 className="ct-card-title">{item.name}</h2>
                      <p className="ct-card-desc">{item.shortLine}</p>
                      <span className="ct-card-cta">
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

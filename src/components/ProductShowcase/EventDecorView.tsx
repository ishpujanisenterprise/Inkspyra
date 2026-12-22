import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  EVENT_DECOR_ITEMS,
  EVENT_DECOR_BASE_PATH,
  getEventDecorBySlug,
  getEventDecorUrl,
  type EventDecorProduct,
} from '../../data/eventDecor';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './EventDecorView.css';

interface EventDecorViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const EventDecorView: React.FC<EventDecorViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: EventDecorProduct | null = getEventDecorBySlug(selectedSlug);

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
      ? `${activeProduct.name} — Event Décor & Table Elements | INKSPYRA INDUSTRIES`
      : 'Event Décor & Table Elements — Luxury Wedding Collections | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: EventDecorProduct
  ) => {
    e.preventDefault();
    const url = getEventDecorUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', EVENT_DECOR_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about ${activeProduct.name} (Event Décor & Table Elements).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="ed-page">
      {/* Clean Breadcrumb Bar */}
      <div className="ed-topbar">
        <div className="ed-container ed-topbar-inner">
          <nav className="ed-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="ed-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="ed-crumb-sep">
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
              <li aria-hidden="true" className="ed-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={EVENT_DECOR_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Event Décor &amp; Table Elements
                    </a>
                  </li>
                  <li aria-hidden="true" className="ed-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="ed-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="ed-crumb-current">
                  Event Décor &amp; Table Elements
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={EVENT_DECOR_BASE_PATH}
              onClick={returnToCollection}
              className="ed-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Event Décor &amp; Table Elements</span>
            </a>
          ) : (
            <a
              href="/catalog?category=luxury-wedding"
              onClick={(e) => handleLinkNav(e, '/catalog?category=luxury-wedding')}
              className="ed-back-link"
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
        <section className="ed-detail-section" aria-label={activeProduct.name}>
          <div className="ed-container">
            <div className="ed-detail-grid">
              <div className="ed-detail-media">
                <button
                  type="button"
                  className="ed-detail-img-btn"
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
                  <span className="ed-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="ed-detail-info">
                <p className="ed-detail-category">Event Décor &amp; Table Elements</p>
                <h1 className="ed-detail-title">{activeProduct.name}</h1>
                <p className="ed-detail-intro">{activeProduct.shortLine}</p>
                <p className="ed-detail-desc">{activeProduct.description}</p>

                <dl className="ed-detail-specs" aria-label="Design, material and event details">
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="ed-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="ed-detail-actions">
                  <button
                    type="button"
                    className="ed-btn-primary"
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
                    className="ed-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="ed-detail-note">
                  Custom-manufactured to order. Dimensions, finishes, engraving, and set
                  quantities are confirmed directly on enquiry.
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
        <section className="ed-listing-section" aria-label="Event Décor & Table Elements Collection">
          <div className="ed-container">
            <header className="ed-header">
              <h1 className="ed-title">Event Décor &amp; Table Elements</h1>
              <p className="ed-subtitle">
                Precision-crafted mirror, illuminated, and sculptural acrylic accents for luxury tablescapes.
              </p>
            </header>

            <div className="ed-grid">
              {EVENT_DECOR_ITEMS.map((item, idx) => (
                <article key={item.slug} className="ed-card">
                  <a
                    href={getEventDecorUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="ed-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="ed-card-media">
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

                    <div className="ed-card-body">
                      <h2 className="ed-card-title">{item.name}</h2>
                      <p className="ed-card-desc">{item.shortLine}</p>
                      <span className="ed-card-cta">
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

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  AWARDS_ITEMS,
  AWARDS_BASE_PATH,
  getAwardBySlug,
  getAwardUrl,
  type AwardProduct,
} from '../../data/awardsRecognitionGifts';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './AwardsRecognitionView.css';

interface AwardsRecognitionViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const AwardsRecognitionView: React.FC<AwardsRecognitionViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: AwardProduct | null = getAwardBySlug(selectedSlug);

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
      ? `${activeProduct.name} — Awards & Recognition Gifts | INKSPYRA INDUSTRIES`
      : 'Awards & Recognition Gifts — Corporate Gifting | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: AwardProduct
  ) => {
    e.preventDefault();
    const url = getAwardUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', AWARDS_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about the ${activeProduct.name} (Awards & Recognition Gifts).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="arg-page">
      {/* Clean Breadcrumb Bar */}
      <div className="arg-topbar">
        <div className="arg-container arg-topbar-inner">
          <nav className="arg-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="arg-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="arg-crumb-sep">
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
              <li aria-hidden="true" className="arg-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={AWARDS_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Awards &amp; Recognition Gifts
                    </a>
                  </li>
                  <li aria-hidden="true" className="arg-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="arg-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="arg-crumb-current">
                  Awards &amp; Recognition Gifts
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={AWARDS_BASE_PATH}
              onClick={returnToCollection}
              className="arg-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Awards &amp; Recognition</span>
            </a>
          ) : (
            <a
              href="/catalog?category=corporate-gifting"
              onClick={(e) => handleLinkNav(e, '/catalog?category=corporate-gifting')}
              className="arg-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Corporate Gifting</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Matches Executive Gift Sets & Desk)
           =================================================================== */
        <section className="arg-detail-section" aria-label={activeProduct.name}>
          <div className="arg-container">
            <div className="arg-detail-grid">
              <div className="arg-detail-media">
                <button
                  type="button"
                  className="arg-detail-img-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View full-size photograph of ${activeProduct.name}`}
                >
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.alt}
                    width={2304}
                    height={1728}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <span className="arg-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="arg-detail-info">
                <p className="arg-detail-category">Awards &amp; Recognition Gifts</p>
                <h1 className="arg-detail-title">{activeProduct.name}</h1>
                <p className="arg-detail-intro">{activeProduct.shortLine}</p>
                <p className="arg-detail-desc">{activeProduct.description}</p>

                <ul className="arg-highlights" aria-label="Key product highlights">
                  {activeProduct.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <dl
                  className="arg-detail-specs"
                  aria-label="Materials, finish, customisation and occasion details"
                >
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="arg-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="arg-detail-actions">
                  <button
                    type="button"
                    className="arg-btn-primary"
                    onClick={() =>
                      onOpenQuote(`Corporate Gifting — ${activeProduct.name}`)
                    }
                  >
                    <span>Enquire About This Award</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arg-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="arg-detail-note">
                  Custom-manufactured to order for corporate recognition programmes.
                  Sample engraving shown in photographs is illustrative; dimensions,
                  materials, finishes, and artwork are confirmed directly on enquiry.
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
           E-COMMERCE PRODUCT LISTING VIEW (Balanced 3-Product Grid)
           =================================================================== */
        <section className="arg-listing-section" aria-label="Awards and Recognition Gifts Collection">
          <div className="arg-container">
            <header className="arg-header">
              <h1 className="arg-title">Awards &amp; Recognition Gifts</h1>
              <p className="arg-subtitle">
                Custom corporate trophies, layered milestone awards, and walnut-finish recognition plaques personalised for leadership and team honours.
              </p>
            </header>

            <div className="arg-grid">
              {AWARDS_ITEMS.map((item, idx) => (
                <article key={item.slug} className="arg-card">
                  <a
                    href={getAwardUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="arg-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="arg-card-media">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={2304}
                        height={1728}
                        loading="eager"
                        fetchPriority={idx < 2 ? 'high' : 'auto'}
                        decoding="async"
                      />
                    </div>

                    <div className="arg-card-body">
                      <h2 className="arg-card-title">{item.name}</h2>
                      <p className="arg-card-meta">{item.materialLine}</p>
                      <p className="arg-card-desc">{item.shortLine}</p>
                      <span className="arg-card-cta">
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

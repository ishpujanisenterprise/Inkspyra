import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  DESK_ACCESSORIES_ITEMS,
  DESK_ACCESSORIES_BASE_PATH,
  getDeskAccessoryBySlug,
  getDeskAccessoryUrl,
  type DeskAccessoryProduct,
} from '../../data/personalisedDeskAccessories';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './PersonalisedDeskAccessoriesView.css';

interface PersonalisedDeskAccessoriesViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const PersonalisedDeskAccessoriesView: React.FC<PersonalisedDeskAccessoriesViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: DeskAccessoryProduct | null = getDeskAccessoryBySlug(selectedSlug);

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
      ? `${activeProduct.name} — Personalised Desk Accessories | INKSPYRA INDUSTRIES`
      : 'Personalised Desk Accessories — Corporate Gifting | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: DeskAccessoryProduct
  ) => {
    e.preventDefault();
    const url = getDeskAccessoryUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', DESK_ACCESSORIES_BASE_PATH);
    setSelectedSlug(null);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about the ${activeProduct.name} (Personalised Desk Accessories).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="pda-page">
      {/* Clean Breadcrumb Bar */}
      <div className="pda-topbar">
        <div className="pda-container pda-topbar-inner">
          <nav className="pda-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="pda-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="pda-crumb-sep">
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
              <li aria-hidden="true" className="pda-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={DESK_ACCESSORIES_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Personalised Desk Accessories
                    </a>
                  </li>
                  <li aria-hidden="true" className="pda-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="pda-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="pda-crumb-current">
                  Personalised Desk Accessories
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={DESK_ACCESSORIES_BASE_PATH}
              onClick={returnToCollection}
              className="pda-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Desk Accessories</span>
            </a>
          ) : (
            <a
              href="/catalog?category=corporate-gifting"
              onClick={(e) => handleLinkNav(e, '/catalog?category=corporate-gifting')}
              className="pda-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Corporate Gifting</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Matches Executive Gift Sets)
           =================================================================== */
        <section className="pda-detail-section" aria-label={activeProduct.name}>
          <div className="pda-container">
            <div className="pda-detail-grid">
              <div className="pda-detail-media">
                <button
                  type="button"
                  className="pda-detail-img-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View full-size photograph of ${activeProduct.name}`}
                >
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.alt}
                    data-slug={activeProduct.slug}
                    width={2304}
                    height={1728}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <span className="pda-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>
              </div>

              <div className="pda-detail-info">
                <p className="pda-detail-category">Personalised Desk Accessories</p>
                <h1 className="pda-detail-title">{activeProduct.name}</h1>
                <p className="pda-detail-intro">{activeProduct.shortLine}</p>
                <p className="pda-detail-desc">{activeProduct.description}</p>

                <dl
                  className="pda-detail-specs"
                  aria-label="Design, material, functional and customisation details"
                >
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="pda-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="pda-detail-actions">
                  <button
                    type="button"
                    className="pda-btn-primary"
                    onClick={() =>
                      onOpenQuote(`Corporate Gifting — ${activeProduct.name}`)
                    }
                  >
                    <span>Enquire About This Accessory</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pda-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="pda-detail-note">
                  Custom-manufactured to order for corporate workspaces and gifting briefs.
                  Dimensions, materials, finishes, and branding options are confirmed directly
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
           E-COMMERCE PRODUCT LISTING VIEW (Balanced 3-Product Grid)
           =================================================================== */
        <section className="pda-listing-section" aria-label="Personalised Desk Accessories Collection">
          <div className="pda-container">
            <header className="pda-header">
              <h1 className="pda-title">Personalised Desk Accessories</h1>
              <p className="pda-subtitle">
                Refined desk organisers, layered acrylic nameplates, and modular desktop sets crafted for executive cabins and contemporary workspaces.
              </p>
            </header>

            <div className="pda-grid">
              {DESK_ACCESSORIES_ITEMS.map((item, idx) => (
                <article key={item.slug} className="pda-card">
                  <a
                    href={getDeskAccessoryUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="pda-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="pda-card-media">
                      <img
                        src={item.image}
                        alt={item.alt}
                        data-slug={item.slug}
                        width={2304}
                        height={1728}
                        loading="eager"
                        fetchPriority={idx < 2 ? 'high' : 'auto'}
                        decoding="async"
                      />
                    </div>

                    <div className="pda-card-body">
                      <h2 className="pda-card-title">{item.name}</h2>
                      <p className="pda-card-desc">{item.shortLine}</p>
                      <span className="pda-card-cta">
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

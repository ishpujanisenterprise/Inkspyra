import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  WEDDING_INVITATION_BOXES,
  WEDDING_INVITATION_BOX_BASE_PATH,
  getWeddingInvitationBoxBySlug,
  getWeddingInvitationBoxUrl,
  type WeddingInvitationBoxProduct,
} from '../../data/weddingInvitationBoxes';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './WeddingInvitationBoxesView.css';

interface WeddingInvitationBoxesViewProps {
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const WeddingInvitationBoxesView: React.FC<WeddingInvitationBoxesViewProps> = ({
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct: WeddingInvitationBoxProduct | null =
    getWeddingInvitationBoxBySlug(selectedSlug);

  const galleryImages = activeProduct
    ? activeProduct.gallery && activeProduct.gallery.length > 0
      ? activeProduct.gallery.map((item) => ({
          src: item.src,
          alt: item.alt,
          title: `${activeProduct.name} — ${item.label}`,
          label: item.label,
          caption: item.caption || activeProduct.shortLine,
        }))
      : [
          {
            src: activeProduct.image,
            alt: activeProduct.alt,
            title: activeProduct.name,
            label: 'Product View',
            caption: activeProduct.shortLine,
          },
        ]
    : [];

  const safeImageIndex =
    galleryImages.length > 0 ? Math.min(activeImageIndex, galleryImages.length - 1) : 0;
  const currentImage = galleryImages[safeImageIndex] ?? null;

  useEffect(() => {
    const syncFromUrl = () => {
      setSelectedSlug(readDesignSlugFromUrl());
      setActiveImageIndex(0);
      setLightboxOpen(false);
    };

    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  useEffect(() => {
    document.title = activeProduct
      ? `${activeProduct.name} — Wedding Invitation Boxes | INKSPYRA INDUSTRIES`
      : 'Wedding Invitation Boxes — Luxury Wedding Collections | INKSPYRA INDUSTRIES';
  }, [activeProduct]);

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const openProductDetail = (
    e: React.MouseEvent<HTMLAnchorElement>,
    product: WeddingInvitationBoxProduct
  ) => {
    e.preventDefault();
    const url = getWeddingInvitationBoxUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setActiveImageIndex(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', WEDDING_INVITATION_BOX_BASE_PATH);
    setSelectedSlug(null);
    setActiveImageIndex(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const whatsappHref = activeProduct
    ? `https://wa.me/919058885998?text=${encodeURIComponent(
        `Hello Inkspyra Industries, I would like to enquire about the ${activeProduct.name} (Wedding Invitation Boxes).`
      )}`
    : 'https://wa.me/919058885998';

  return (
    <div className="wib-page">
      {/* Clean Breadcrumb Bar */}
      <div className="wib-topbar">
        <div className="wib-container wib-topbar-inner">
          <nav className="wib-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="wib-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="wib-crumb-sep">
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
              <li aria-hidden="true" className="wib-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a
                      href={WEDDING_INVITATION_BOX_BASE_PATH}
                      onClick={returnToCollection}
                    >
                      Wedding Invitation Boxes
                    </a>
                  </li>
                  <li aria-hidden="true" className="wib-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="wib-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="wib-crumb-current">
                  Wedding Invitation Boxes
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a
              href={WEDDING_INVITATION_BOX_BASE_PATH}
              onClick={returnToCollection}
              className="wib-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Invitation Boxes</span>
            </a>
          ) : (
            <a
              href="/catalog?category=luxury-wedding"
              onClick={(e) => handleLinkNav(e, '/catalog?category=luxury-wedding')}
              className="wib-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>Back to Wedding Collection</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        /* ===================================================================
           INDIVIDUAL PRODUCT DETAIL VIEW (Clean & Product-Focused)
           =================================================================== */
        <section className="wib-detail-section" aria-label={activeProduct.name}>
          <div className="wib-container">
            <div className="wib-detail-grid">
              <div className="wib-detail-media">
                <button
                  type="button"
                  className="wib-detail-img-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View full-size photograph of ${currentImage ? currentImage.title : activeProduct.name}`}
                >
                  <img
                    src={currentImage ? currentImage.src : activeProduct.image}
                    alt={currentImage ? currentImage.alt : activeProduct.alt}
                    width={1024}
                    height={1024}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <span className="wib-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>

                {galleryImages.length > 1 && (
                  <div className="wib-detail-thumbs" role="group" aria-label="Product photographs">
                    {galleryImages.map((img, idx) => {
                      const isActive = idx === safeImageIndex;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          className={`wib-detail-thumb ${isActive ? 'is-active' : ''}`}
                          onClick={() => setActiveImageIndex(idx)}
                          aria-pressed={isActive}
                          aria-label={`Show ${img.label} of ${activeProduct.name}`}
                        >
                          <span className="wib-detail-thumb-img">
                            <img src={img.src} alt="" width={104} height={104} loading="eager" />
                          </span>
                          <span className="wib-detail-thumb-label">{img.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="wib-detail-info">
                <p className="wib-detail-category">Wedding Invitation Boxes</p>
                <h1 className="wib-detail-title">{activeProduct.name}</h1>
                <p className="wib-detail-desc">{activeProduct.description}</p>

                <dl className="wib-detail-specs" aria-label="Design and material details">
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="wib-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="wib-detail-actions">
                  <button
                    type="button"
                    className="wib-btn-primary"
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
                    className="wib-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="wib-detail-note">
                  Custom-manufactured to order. Dimensions, finishes, and personalisation
                  are confirmed directly on enquiry.
                </p>
              </div>
            </div>
          </div>

          <ProductLightbox
            images={galleryImages}
            activeIndex={lightboxOpen ? safeImageIndex : null}
            onClose={() => setLightboxOpen(false)}
            onChangeIndex={(nextIndex) => setActiveImageIndex(nextIndex)}
          />
        </section>
      ) : (
        /* ===================================================================
           E-COMMERCE PRODUCT LISTING VIEW (Immediate 5-Product Grid)
           =================================================================== */
        <section className="wib-listing-section" aria-label="Wedding Invitation Boxes Collection">
          <div className="wib-container">
            <header className="wib-header">
              <h1 className="wib-title">Wedding Invitation Boxes</h1>
              <p className="wib-subtitle">
                Thoughtfully crafted invitation boxes for unforgettable celebrations.
              </p>
            </header>

            <div className="wib-grid">
              {WEDDING_INVITATION_BOXES.map((item, idx) => (
                <article key={item.slug} className="wib-card">
                  <a
                    href={getWeddingInvitationBoxUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="wib-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="wib-card-media">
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

                    <div className="wib-card-body">
                      <h2 className="wib-card-title">{item.name}</h2>
                      <p className="wib-card-desc">{item.shortLine}</p>
                      <span className="wib-card-cta">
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

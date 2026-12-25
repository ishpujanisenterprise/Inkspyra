import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Maximize2 } from 'lucide-react';
import { buildProductWhatsAppUrl } from '../../utils/inquiryWhatsApp';
import { BUSINESS_WEBSITE_URL } from '../../utils/businessConstants';
import { ProductLightbox } from './ProductLightbox';
import { Footer } from '../Footer';
import './CollectionView.css';

export interface CollectionDetailRow {
  label: string;
  value: string;
}

export interface CollectionGalleryItem {
  src: string;
  thumbSrc?: string;
  alt: string;
  label: string;
  caption?: string;
}

export interface CollectionItem {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: CollectionDetailRow[];
  materialLine?: string;
  highlights?: string[];
  gallery?: CollectionGalleryItem[];
}

export interface CollectionViewConfig {
  categoryId: string;
  categoryLabel: string;
  collectionName: string;
  backLabel: string;
  allItemsLabel: string;
  ctaLabel: string;
  heading: string;
  subtitle: string;
  basePath: string;
  detailNote: string;
  specsAriaLabel: string;
  items: CollectionItem[];
  aspectRatio?: '1 / 1' | '4 / 3';
  columnsMode?: 'three' | 'four' | 'five';
  detailAlign?: 'center' | 'start';
  showDetailIntro?: boolean;
  imgWidth?: number;
  imgHeight?: number;
}

interface CollectionViewProps {
  config: CollectionViewConfig;
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

function readDesignSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('design');
}

export const CollectionView: React.FC<CollectionViewProps> = React.memo(({
  config,
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => readDesignSlugFromUrl());
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const activeProduct = selectedSlug
    ? config.items.find((item) => item.slug === selectedSlug) || null
    : null;

  const galleryImages = activeProduct
    ? activeProduct.gallery && activeProduct.gallery.length > 0
      ? activeProduct.gallery.map((g) => ({
          src: g.src,
          thumbSrc: g.thumbSrc || g.src,
          alt: g.alt,
          title: `${activeProduct.name} — ${g.label}`,
          label: g.label,
          caption: g.caption || activeProduct.shortLine,
        }))
      : [
          {
            src: activeProduct.image,
            thumbSrc: activeProduct.image,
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

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const getProductDesignUrl = (slug: string) =>
    `${config.basePath}?design=${encodeURIComponent(slug)}`;

  const openProductDetail = (e: React.MouseEvent<HTMLAnchorElement>, product: CollectionItem) => {
    e.preventDefault();
    const url = getProductDesignUrl(product.slug);
    window.history.pushState({ design: product.slug }, '', url);
    setSelectedSlug(product.slug);
    setActiveImageIndex(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const returnToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, '', config.basePath);
    setSelectedSlug(null);
    setActiveImageIndex(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const activeProductUrl = activeProduct
    ? typeof window !== 'undefined' && window.location?.origin
      ? `${window.location.origin}${getProductDesignUrl(activeProduct.slug)}`
      : `${BUSINESS_WEBSITE_URL}${getProductDesignUrl(activeProduct.slug)}`
    : undefined;

  const whatsappHref = activeProduct
    ? buildProductWhatsAppUrl({
        productName: activeProduct.name,
        categoryName: `${config.categoryLabel} — ${config.collectionName}`,
        productUrl: activeProductUrl,
      })
    : buildProductWhatsAppUrl({
        productName: config.collectionName,
        categoryName: config.categoryLabel,
        productUrl:
          typeof window !== 'undefined' && window.location?.origin
            ? `${window.location.origin}${config.basePath}`
            : `${BUSINESS_WEBSITE_URL}${config.basePath}`,
      });

  const aspect = config.aspectRatio || '1 / 1';
  const columnsClass = `is-cols-${config.columnsMode || 'four'}`;
  const alignClass = config.detailAlign === 'start' ? 'is-align-start' : '';
  const imgW = config.imgWidth || (aspect === '4 / 3' ? 1440 : 1024);
  const imgH = config.imgHeight || (aspect === '4 / 3' ? 1080 : 1024);
  const categoryBackUrl = `/catalog?category=${encodeURIComponent(config.categoryId)}`;

  return (
    <div className="colv-page" style={{ '--colv-aspect': aspect } as React.CSSProperties}>
      <div className="colv-topbar">
        <div className="colv-container colv-topbar-inner">
          <nav className="colv-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="colv-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="colv-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href={categoryBackUrl} onClick={(e) => handleLinkNav(e, categoryBackUrl)}>
                  {config.categoryLabel}
                </a>
              </li>
              <li aria-hidden="true" className="colv-crumb-sep">
                <ChevronRight size={12} />
              </li>
              {activeProduct ? (
                <>
                  <li>
                    <a href={config.basePath} onClick={returnToCollection}>
                      {config.collectionName}
                    </a>
                  </li>
                  <li aria-hidden="true" className="colv-crumb-sep">
                    <ChevronRight size={12} />
                  </li>
                  <li aria-current="page" className="colv-crumb-current">
                    {activeProduct.name}
                  </li>
                </>
              ) : (
                <li aria-current="page" className="colv-crumb-current">
                  {config.collectionName}
                </li>
              )}
            </ol>
          </nav>

          {activeProduct ? (
            <a href={config.basePath} onClick={returnToCollection} className="colv-back-link">
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>{config.allItemsLabel}</span>
            </a>
          ) : (
            <a
              href={categoryBackUrl}
              onClick={(e) => handleLinkNav(e, categoryBackUrl)}
              className="colv-back-link"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>{config.backLabel}</span>
            </a>
          )}
        </div>
      </div>

      {activeProduct ? (
        <section className="colv-detail-section" aria-label={activeProduct.name}>
          <div className="colv-container">
            <div className={`colv-detail-grid ${alignClass}`}>
              <div className="colv-detail-media">
                <button
                  type="button"
                  className="colv-detail-img-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`View full-size photograph of ${
                    currentImage ? currentImage.title : activeProduct.name
                  }`}
                >
                  <img
                    src={currentImage ? currentImage.src : activeProduct.image}
                    alt={currentImage ? currentImage.alt : activeProduct.alt}
                    width={imgW}
                    height={imgH}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <span className="colv-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                    <span>Enlarge</span>
                  </span>
                </button>

                {galleryImages.length > 1 && (
                  <div className="colv-detail-thumbs" role="group" aria-label="Product photographs">
                    {galleryImages.map((img, idx) => {
                      const isActive = idx === safeImageIndex;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          className={`colv-detail-thumb ${isActive ? 'is-active' : ''}`}
                          onClick={() => setActiveImageIndex(idx)}
                          aria-pressed={isActive}
                          aria-label={`Show ${img.label} of ${activeProduct.name}`}
                        >
                          <span className="colv-detail-thumb-img">
                            <img
                              src={img.thumbSrc}
                              alt=""
                              width={104}
                              height={104}
                              loading="lazy"
                              decoding="async"
                            />
                          </span>
                          <span className="colv-detail-thumb-label">{img.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="colv-detail-info">
                <p className="colv-detail-category">{config.collectionName}</p>
                <h1 className="colv-detail-title">{activeProduct.name}</h1>
                {config.showDetailIntro !== false && (
                  <p className="colv-detail-intro">{activeProduct.shortLine}</p>
                )}
                <p className="colv-detail-desc">{activeProduct.description}</p>

                {activeProduct.highlights && activeProduct.highlights.length > 0 && (
                  <ul className="colv-highlights" aria-label="Key product highlights">
                    {activeProduct.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                <dl className="colv-detail-specs" aria-label={config.specsAriaLabel}>
                  {activeProduct.details.map((row) => (
                    <div key={row.label} className="colv-spec-row">
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="colv-detail-actions">
                  <button
                    type="button"
                    className="colv-btn-primary"
                    onClick={() =>
                      onOpenQuote(`${config.categoryLabel} — ${activeProduct.name}`)
                    }
                  >
                    <span>{config.ctaLabel}</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="colv-btn-whatsapp"
                  >
                    <span>WhatsApp Enquiry</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} />
                  </a>
                </div>

                <p className="colv-detail-note">{config.detailNote}</p>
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
        <section className="colv-listing-section" aria-label={`${config.collectionName} Collection`}>
          <div className="colv-container">
            <header className="colv-header">
              <h1 className="colv-title">{config.heading}</h1>
              <p className="colv-subtitle">{config.subtitle}</p>
            </header>

            <div className={`colv-grid ${columnsClass}`}>
              {config.items.map((item, idx) => (
                <article key={item.slug} className="colv-card">
                  <a
                    href={getProductDesignUrl(item.slug)}
                    onClick={(e) => openProductDetail(e, item)}
                    className="colv-card-link"
                    aria-label={`View details for ${item.name}`}
                  >
                    <div className="colv-card-media">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={imgW}
                        height={imgH}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        decoding="async"
                      />
                    </div>

                    <div className="colv-card-body">
                      <h2 className="colv-card-title">{item.name}</h2>
                      {item.materialLine && <p className="colv-card-meta">{item.materialLine}</p>}
                      <p className="colv-card-desc">{item.shortLine}</p>
                      <span className="colv-card-cta">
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

      <Footer
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
        onNavigate={onNavigate}
      />
    </div>
  );
});

import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import {
  getRelatedProductShowcases,
  getProductUrl,
  type ProductShowcase,
} from '../../data/productShowcases';
import { ProductLightbox } from './ProductLightbox';
import { WeddingInvitationBoxesView } from './WeddingInvitationBoxesView';
import { WeddingHampersView } from './WeddingHampersView';
import { CeremonialTraysView } from './CeremonialTraysView';
import { EventDecorView } from './EventDecorView';
import { ReturnGiftPackagingView } from './ReturnGiftPackagingView';
import { ExecutiveGiftSetsView } from './ExecutiveGiftSetsView';
import { PersonalisedDeskAccessoriesView } from './PersonalisedDeskAccessoriesView';
import { AwardsRecognitionView } from './AwardsRecognitionView';
import { Footer } from '../Footer';
import './ProductShowcasePage.css';

interface ProductShowcasePageProps {
  product: ProductShowcase;
  onOpenQuote: (productOrCategory?: string) => void;
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const ProductShowcasePage: React.FC<ProductShowcasePageProps> = ({
  product,
  onOpenQuote,
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const gallerySectionRef = useRef<HTMLElement>(null);

  const isWeddingInvitationBoxes =
    product.categoryId === 'luxury-wedding' && product.slug === 'wedding-invitation-boxes';
  const isWeddingHampers =
    product.categoryId === 'luxury-wedding' && product.slug === 'wedding-hampers';
  const isCeremonialTrays =
    product.categoryId === 'luxury-wedding' && product.slug === 'ceremonial-trays-platters';
  const isEventDecor =
    product.categoryId === 'luxury-wedding' && product.slug === 'event-decor-table-elements';
  const isReturnGiftPackaging =
    product.categoryId === 'luxury-wedding' && product.slug === 'return-gift-packaging';
  const isExecutiveGiftSets =
    product.categoryId === 'corporate-gifting' && product.slug === 'executive-gift-sets';
  const isPersonalisedDeskAccessories =
    product.categoryId === 'corporate-gifting' && product.slug === 'personalised-desk-accessories';
  const isAwardsRecognition =
    product.categoryId === 'corporate-gifting' && product.slug === 'awards-recognition-gifts';
  const isDedicatedCollection =
    isWeddingInvitationBoxes ||
    isWeddingHampers ||
    isCeremonialTrays ||
    isEventDecor ||
    isReturnGiftPackaging ||
    isExecutiveGiftSets ||
    isPersonalisedDeskAccessories ||
    isAwardsRecognition;

  const related = getRelatedProductShowcases(product, 3);

  // Sync document title & reset lightbox on product change
  useEffect(() => {
    if (isDedicatedCollection) return;
    document.title = `${product.name} — ${product.categoryName} | INKSPYRA INDUSTRIES`;
    setLightboxIndex(null);
  }, [product, isDedicatedCollection]);

  // Subtle editorial scroll reveals (safe against anchor jumps)
  useEffect(() => {
    if (isDedicatedCollection) return;
    const root = pageRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>('[data-ps-reveal]');
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealVisibleOrPassed = () => {
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.98) {
          el.classList.add('is-revealed');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    revealVisibleOrPassed();
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleOrPassed);
    };
  }, [product.slug, isDedicatedCollection]);

  if (isWeddingInvitationBoxes) {
    return (
      <WeddingInvitationBoxesView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isWeddingHampers) {
    return (
      <WeddingHampersView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isCeremonialTrays) {
    return (
      <CeremonialTraysView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isEventDecor) {
    return (
      <EventDecorView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isReturnGiftPackaging) {
    return (
      <ReturnGiftPackagingView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isExecutiveGiftSets) {
    return (
      <ExecutiveGiftSetsView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isPersonalisedDeskAccessories) {
    return (
      <PersonalisedDeskAccessoriesView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  if (isAwardsRecognition) {
    return (
      <AwardsRecognitionView
        onOpenQuote={onOpenQuote}
        onNavigate={onNavigate}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
      />
    );
  }

  const scrollToGallery = () => {
    if (!gallerySectionRef.current) return;
    const top =
      gallerySectionRef.current.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const handleLinkNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  // Gallery list ensures hero image opens seamlessly inside lightbox
  const lightboxImages =
    product.gallery.length > 0
      ? product.gallery
      : [
          {
            src: product.mainImage,
            alt: product.mainImageAlt,
            title: product.name,
            caption: product.shortDescription,
          },
        ];

  return (
    <div className="ps-page" ref={pageRef}>
      {/* =====================================================================
          BREADCRUMB & BACK NAVIGATION
          ===================================================================== */}
      <div className="ps-top-bar">
        <div className="ps-container ps-top-bar-inner">
          <nav className="ps-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="/" onClick={(e) => handleLinkNav(e, '/')}>
                  Home
                </a>
              </li>
              <li aria-hidden="true" className="ps-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a href="/catalog" onClick={(e) => handleLinkNav(e, '/catalog')}>
                  Catalog
                </a>
              </li>
              <li aria-hidden="true" className="ps-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li>
                <a
                  href={`/catalog?category=${product.categoryId}`}
                  onClick={(e) =>
                    handleLinkNav(e, `/catalog?category=${product.categoryId}`)
                  }
                >
                  {product.categoryName}
                </a>
              </li>
              <li aria-hidden="true" className="ps-crumb-sep">
                <ChevronRight size={12} />
              </li>
              <li aria-current="page" className="ps-crumb-current">
                {product.name}
              </li>
            </ol>
          </nav>

          <a
            href={`/catalog?category=${product.categoryId}`}
            onClick={(e) => handleLinkNav(e, `/catalog?category=${product.categoryId}`)}
            className="ps-back-link"
          >
            <ArrowLeft size={14} strokeWidth={1.75} />
            <span>Back to {product.categoryName}</span>
          </a>
        </div>
      </div>

      {/* =====================================================================
          SECTION A — PRODUCT HERO
          ===================================================================== */}
      <section className="ps-hero" aria-label={`${product.name} Overview`}>
        <div className="ps-container">
          <div className="ps-hero-grid">
            <div className="ps-hero-copy">
              <p className="ps-eyebrow">
                <span className="ps-eyebrow-rule" aria-hidden="true" />
                <span>
                  {product.categoryIndex} &middot; {product.categoryName}
                </span>
              </p>

              <h1 className="ps-hero-title">{product.name}</h1>

              <p className="ps-hero-tagline">{product.tagline}</p>

              <p className="ps-hero-desc">{product.description}</p>

              <div className="ps-hero-actions">
                <button
                  type="button"
                  className="ps-btn-primary"
                  onClick={scrollToGallery}
                >
                  <span>Explore Our Work</span>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  className="ps-link-subtle"
                  onClick={() => onOpenQuote(`${product.categoryName} — ${product.name}`)}
                >
                  <span>Enquire About This Product</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <figure className="ps-hero-media">
              <button
                type="button"
                className="ps-hero-img-btn"
                onClick={() => setLightboxIndex(0)}
                aria-label={`Open full-size view of ${product.name}`}
              >
                <img
                  src={product.mainImage}
                  alt={product.mainImageAlt}
                  width={1200}
                  height={896}
                  loading="eager"
                  fetchPriority="high"
                />
                <span className="ps-zoom-hint" aria-hidden="true">
                  <Maximize2 size={14} strokeWidth={1.75} />
                  <span>View Full Size</span>
                </span>
              </button>
              <figcaption className="ps-hero-caption">
                <span>Reference Plate 01</span>
                <span>Made to Order &middot; Custom Specifications</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION B — EXPLORE OUR WORK (Asymmetrical Editorial Gallery)
          ===================================================================== */}
      <section
        className="ps-gallery-section"
        ref={gallerySectionRef}
        id="explore-work"
        aria-label={`Explore ${product.name} examples`}
      >
        <div className="ps-container">
          <div className="ps-section-header" data-ps-reveal>
            <div>
              <p className="ps-eyebrow">
                <span className="ps-eyebrow-rule" aria-hidden="true" />
                <span>Explore Our Work</span>
              </p>
              <h2 className="ps-section-title">
                Form, Finish &amp; <em>Presentation</em>
              </h2>
            </div>
            <p className="ps-section-note">
              Curated visual references showcasing design direction and finish possibilities.
              Tap any photograph to inspect full size.
            </p>
          </div>

          <div
            className={`ps-gallery-grid count-${Math.min(lightboxImages.length, 4)}`}
            data-ps-reveal
          >
            {lightboxImages.map((img, idx) => (
              <figure
                key={`${img.src}-${idx}`}
                className={`ps-gallery-item ${idx === 0 ? 'is-featured' : ''}`}
              >
                <button
                  type="button"
                  className="ps-gallery-img-btn"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${img.title} in full-screen gallery`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={896}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                  />
                  <span className="ps-gallery-expand" aria-hidden="true">
                    <Maximize2 size={14} strokeWidth={1.75} />
                  </span>
                </button>
                <figcaption className="ps-gallery-caption">
                  <div className="ps-gallery-meta">
                    <span className="ps-gallery-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="ps-gallery-title">{img.title}</h3>
                  </div>
                  {img.caption && <p className="ps-gallery-text">{img.caption}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION C — PRODUCT VARIATIONS (Soft Linen Editorial Band)
          ===================================================================== */}
      {product.variations.length > 0 && (
        <section
          className="ps-variations-section"
          id="variations"
          aria-label={`${product.name} Variations`}
        >
          <div className="ps-container">
            <div className="ps-section-header" data-ps-reveal>
              <div>
                <p className="ps-eyebrow">
                  <span className="ps-eyebrow-rule" aria-hidden="true" />
                  <span>Styles &amp; Applications</span>
                </p>
                <h2 className="ps-section-title">
                  Explore Possible <em>Variations</em>
                </h2>
              </div>
              <p className="ps-section-note">
                Every creation can be adapted in structure, proportion, and finish to align
                with your brand or occasion.
              </p>
            </div>

            <div className="ps-variations-grid" data-ps-reveal>
              {product.variations.map((v) => (
                <article key={v.index} className="ps-variation-item">
                  <span className="ps-variation-num">{v.index}</span>
                  <h3 className="ps-variation-title">{v.title}</h3>
                  <p className="ps-variation-desc">{v.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION D — SIZES & CUSTOMIZATION (Architectural Specification Ledger)
          ===================================================================== */}
      {product.sizesAndCustomization.length > 0 && (
        <section
          className="ps-specs-section"
          id="customization"
          aria-label={`${product.name} Sizes and Customization`}
        >
          <div className="ps-container">
            <div className="ps-specs-layout">
              <div className="ps-specs-intro" data-ps-reveal>
                <p className="ps-eyebrow">
                  <span className="ps-eyebrow-rule" aria-hidden="true" />
                  <span>Sizes &amp; Customization</span>
                </p>
                <h2 className="ps-section-title">
                  Tailored Around <em>Your Brief</em>
                </h2>
                <p className="ps-specs-lead">
                  Because each Inkspyra piece is made to order, dimensions, materials, and
                  branding details are confirmed directly with our production desk before
                  batch manufacturing.
                </p>
              </div>

              <dl className="ps-specs-ledger" data-ps-reveal>
                {product.sizesAndCustomization.map((field) => (
                  <div key={field.label} className="ps-specs-row">
                    <dt>{field.label}</dt>
                    <dd>{field.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          RELATED CREATIONS
          ===================================================================== */}
      {related.length > 0 && (
        <section
          className="ps-related-section"
          aria-label={`More from ${product.categoryName}`}
        >
          <div className="ps-container">
            <div className="ps-section-header" data-ps-reveal>
              <div>
                <p className="ps-eyebrow">
                  <span className="ps-eyebrow-rule" aria-hidden="true" />
                  <span>Continue Exploring</span>
                </p>
                <h2 className="ps-section-title">
                  More in <em>{product.categoryName}</em>
                </h2>
              </div>
              <a
                href={`/catalog?category=${product.categoryId}`}
                onClick={(e) => handleLinkNav(e, `/catalog?category=${product.categoryId}`)}
                className="ps-link-subtle"
              >
                <span>View All in Category</span>
                <ArrowRight size={14} strokeWidth={1.75} />
              </a>
            </div>

            <div className="ps-related-grid" data-ps-reveal>
              {related.map((item) => (
                <a
                  key={item.slug}
                  href={getProductUrl(item.categoryId, item.slug)}
                  onClick={(e) =>
                    handleLinkNav(e, getProductUrl(item.categoryId, item.slug))
                  }
                  className="ps-related-card"
                >
                  <div className="ps-related-media">
                    <img
                      src={item.mainImage}
                      alt={item.mainImageAlt}
                      width={1200}
                      height={896}
                      loading="lazy"
                    />
                  </div>
                  <div className="ps-related-body">
                    <span className="ps-related-label">{item.categoryName}</span>
                    <h3>{item.name}</h3>
                    <span className="ps-related-cta" aria-hidden="true">
                      <span>View Showcase</span>
                      <ArrowUpRight size={14} strokeWidth={1.8} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          SECTION E — CUSTOM ENQUIRY (Seamless Midnight Navy Anchor into Footer)
          ===================================================================== */}
      <section className="ps-closing" aria-label="Custom Enquiry">
        <div className="ps-container">
          <div className="ps-closing-inner" data-ps-reveal>
            <p className="ps-eyebrow is-light">
              <span className="ps-eyebrow-rule" aria-hidden="true" />
              <span>Custom Enquiry</span>
            </p>
            <h2 className="ps-closing-title">
              Have Something Unique in Mind?
              <br />
              <em>Let&apos;s Create Something Exceptional.</em>
            </h2>
            <p className="ps-closing-copy">
              Share your preferred style, approximate dimensions, quantity, or occasion
              timeline for <strong>{product.name}</strong>. Our desk will follow up with
              material guidance and a tailored quotation.
            </p>
            <div className="ps-closing-actions">
              <button
                type="button"
                className="ps-btn-light"
                id="ps-enquire-product-btn"
                onClick={() => onOpenQuote(`${product.categoryName} — ${product.name}`)}
              >
                <span>Enquire About This Product</span>
                <ArrowRight size={16} strokeWidth={1.8} />
              </button>
              <a
                href="https://wa.me/919058885998"
                target="_blank"
                rel="noopener noreferrer"
                className="ps-link-light"
              >
                <span>Speak on WhatsApp</span>
                <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Viewer */}
      <ProductLightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      {/* Preserved Global Footer */}
      <Footer
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
        onNavigate={onNavigate}
      />
    </div>
  );
};

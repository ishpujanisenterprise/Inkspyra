import React, { useEffect, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { B2BInquiryForm } from '../B2BInquiryForm';
import { Footer } from '../Footer';
import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  BUSINESS_WHATSAPP_DIGITS,
} from '../../utils/businessConstants';
import './ContactPage.css';

interface ContactPageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

const BUSINESS_ADDRESS =
  'First Floor, T-35/2, Gud Mandi, Gole Market, Rudrapur, Uttarakhand, 263153';

// Verified Inkspyra Studio location configuration — preserved verbatim
const INKSPYRA_STUDIO_LOCATION = {
  name: 'Inkspyra Studio',
  placeId: 'ChIJq5o304h_oDkRceiII3KZBmw',
  featureId: '0x39a07f88d3379aab:0x6c0699722388e871',
  latitude: 28.9752471,
  longitude: 79.3970996,
  expandedGoogleMapsUrl:
    'https://www.google.com/maps/dir/29.0439165,79.2563908/Inkspyra+Studio,+First+Floor,+Gur+Mandi,+Gole+Market,+T-35%2F2,+Rudrapur,+Uttarakhand+263153/@29.009482,79.2431314,12z/data=!3m2!4b1!5s0x39a07feca851c3e1:0x58c77b3bdf7da9b2!4m9!4m8!1m1!4e1!1m5!1m1!1s0x39a07f88d3379aab:0x6c0699722388e871!2m2!1d79.3970996!2d28.9752471?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
} as const;

const MAPS_OPEN_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(INKSPYRA_STUDIO_LOCATION.name) +
  '&query_place_id=' +
  encodeURIComponent(INKSPYRA_STUDIO_LOCATION.placeId);

const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(INKSPYRA_STUDIO_LOCATION.name) +
  '&destination_place_id=' +
  encodeURIComponent(INKSPYRA_STUDIO_LOCATION.placeId);

const MAPS_EMBED_URL =
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1745!2d${INKSPYRA_STUDIO_LOCATION.longitude}!3d${INKSPYRA_STUDIO_LOCATION.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${encodeURIComponent(INKSPYRA_STUDIO_LOCATION.featureId)}!2s${encodeURIComponent(INKSPYRA_STUDIO_LOCATION.name)}!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`;

const WHATSAPP_PREFILL =
  'Hello Inkspyra Industries, I would like to enquire about your products and customised solutions.';
const WHATSAPP_URL = `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`;

const WhatsAppIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.894.525 3.667 1.438 5.182L2 22l4.949-1.404a9.95 9.95 0 0 0 5.055 1.412C17.522 22.008 22 17.522 22 12.004 22 6.486 17.522 2 12.004 2zm0 18.234a8.2 8.2 0 0 1-4.185-1.147l-.3-.178-3.071.871.883-2.992-.195-.308a8.21 8.21 0 0 1-1.262-4.476c0-4.539 3.693-8.23 8.23-8.23 4.539 0 8.23 3.691 8.23 8.23 0 4.537-3.691 8.23-8.23 8.23z" />
  </svg>
);

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  // Page-level SEO title & meta description
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const prevTitle = document.title;
    document.title = 'Contact Us — Inkspyra Industries | Bespoke Packaging & Custom Gifting';

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact Inkspyra Industries in Rudrapur, Uttarakhand for bespoke luxury packaging, wedding hampers, corporate gifting, custom acrylic & MDF creations, and B2B enquiries.'
      );
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  // Pure IntersectionObserver scroll reveals — zero scroll-linked getBoundingClientRect loops
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>('[data-cp-reveal]');

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    const rafId = window.requestAnimationFrame(() => {
      const limit = window.innerHeight * 0.96;
      targets.forEach((el) => {
        if (!el.classList.contains('is-revealed') && el.getBoundingClientRect().top < limit) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const scrollToInquiryForm = () => {
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (focusTimerRef.current !== null) window.clearTimeout(focusTimerRef.current);
      focusTimerRef.current = window.setTimeout(() => {
        focusTimerRef.current = null;
        const firstInput = document.getElementById('inquiry-fullName');
        firstInput?.focus({ preventScroll: true });
      }, 480);
    }
  };

  return (
    <div className="contact-page" id="contact-top" ref={pageRef}>
      {/* =====================================================================
          01. EDITORIAL CONTACT HERO — Asymmetric Magazine Spread + Diptych
          ===================================================================== */}
      <section className="cp-hero" aria-labelledby="cp-hero-heading">
        <div className="cp-container">
          <div className="cp-hero-folio">
            <span className="cp-folio-brand">
              <span className="cp-eyebrow-rule" aria-hidden="true" />
              <span>Inkspyra Industries &middot; Enquiries</span>
            </span>
            <span className="cp-folio-loc">Rudrapur, Uttarakhand &middot; Pan-India</span>
          </div>

          <div className="cp-hero-spread">
            <div className="cp-hero-copy">
              <h1 className="cp-hero-title" id="cp-hero-heading">
                Every Great Creation
                <br />
                <em>Starts With a Conversation.</em>
              </h1>

              <p className="cp-hero-lead">
                Whether you are commissioning bespoke wedding hampers, signature rigid
                packaging, corporate gifts, or custom acrylic and MDF pieces &mdash; our
                studio desk is ready to shape your brief into finished craft.
              </p>

              <div className="cp-hero-actions">
                <button
                  type="button"
                  onClick={scrollToInquiryForm}
                  className="cp-btn-primary"
                >
                  <span>Start Your Inquiry</span>
                  <ArrowDown size={15} strokeWidth={1.85} aria-hidden="true" />
                </button>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-link-quiet"
                >
                  <WhatsAppIcon size={16} />
                  <span>Quick Chat on WhatsApp</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>

              <dl className="cp-hero-ledger" aria-label="Studio Overview">
                <div>
                  <dt>Collections</dt>
                  <dd>Packaging &middot; Hampers &middot; Acrylic</dd>
                </div>
                <div>
                  <dt>Production</dt>
                  <dd>Made to Order &middot; Custom &amp; Bulk</dd>
                </div>
                <div>
                  <dt>Direct Desk</dt>
                  <dd>{BUSINESS_PHONE_DISPLAY}</dd>
                </div>
              </dl>
            </div>

            <div className="cp-hero-visuals" aria-hidden="false">
              <figure className="cp-hero-plate cp-hero-plate-main">
                <img
                  src="/images/catalog-hero-atelier-ensemble.webp"
                  alt="Open deep-navy linen magnetic rigid box with champagne-gold pinstripe beside an ivory ribboned box and clear cast-acrylic display plaque on travertine"
                  width={1248}
                  height={832}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </figure>

              <figure className="cp-hero-plate cp-hero-plate-inset">
                <img
                  src="/images/about-inkspyra-brand-studio.webp"
                  alt="Craftsman fitting a laser-cut geometric wood filigree lid onto a matte navy rigid box beside ribbon spools, brass clasps, and material swatches"
                  width={1024}
                  height={1024}
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="cp-hero-plate-cap">
                  In-House Atelier &middot; Bespoke Craft
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. DIRECT CONTACT STRIP — Hairline Editorial Channels
          ===================================================================== */}
      <section className="cp-channels-section" aria-label="Direct Contact Channels">
        <div className="cp-container">
          <div className="cp-channels-grid" data-cp-reveal>
            <a
              href={`tel:${BUSINESS_PHONE_E164}`}
              className="cp-channel"
              aria-label={`Call Inkspyra Industries on ${BUSINESS_PHONE_DISPLAY}`}
            >
              <div className="cp-channel-top">
                <span className="cp-channel-num">01</span>
                <span className="cp-channel-icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.65} />
                </span>
              </div>
              <span className="cp-channel-label">Call Us</span>
              <span className="cp-channel-value">{BUSINESS_PHONE_DISPLAY}</span>
              <span className="cp-channel-meta">
                <span>Speak directly with our studio desk</span>
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </a>

            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="cp-channel"
              aria-label={`Email Inkspyra Industries at ${BUSINESS_EMAIL}`}
            >
              <div className="cp-channel-top">
                <span className="cp-channel-num">02</span>
                <span className="cp-channel-icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={1.65} />
                </span>
              </div>
              <span className="cp-channel-label">Email Us</span>
              <span className="cp-channel-value">{BUSINESS_EMAIL}</span>
              <span className="cp-channel-meta">
                <span>Send specifications, briefs &amp; artwork</span>
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cp-channel cp-channel-whatsapp"
              aria-label={`Chat with Inkspyra Industries on WhatsApp at ${BUSINESS_PHONE_DISPLAY}`}
            >
              <div className="cp-channel-top">
                <span className="cp-channel-num">03</span>
                <span className="cp-channel-icon is-wa" aria-hidden="true">
                  <WhatsAppIcon size={18} />
                </span>
              </div>
              <span className="cp-channel-label">WhatsApp</span>
              <span className="cp-channel-value">{BUSINESS_PHONE_DISPLAY}</span>
              <span className="cp-channel-meta">
                <span>Fast replies &amp; reference photo sharing</span>
                <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. B2B INQUIRY FORM — Exact Shared Component & Backend Workflow
          ===================================================================== */}
      <B2BInquiryForm
        variant="contact"
        sectionId="enquiry-form"
        source="contact-page-b2b-form"
        eyebrowText="Project Inquiry"
        headingText="Let's Create Something Exceptional"
        supportingText="Share your product category, estimated quantity, customization details, and target timeline. Our team reviews every brief carefully and prepares a tailored quotation."
        asideImageSrc="/images/about-modern-vision-studio.webp"
        asideImageAlt="Inkspyra design studio table displaying packaging dieline prototypes, wood and acrylic swatches, brass hardware, and caliper tools"
        asideCaption="Confidential B2B & Custom Quotations"
      />

      {/* =====================================================================
          04. FIND US / OUR LOCATION — Preserved Verified Inkspyra Studio Map
          ===================================================================== */}
      <section className="cp-location-section" aria-labelledby="cp-location-heading">
        <div className="cp-container">
          <div className="cp-location-grid" data-cp-reveal>
            <div className="cp-location-info">
              <p className="cp-eyebrow">
                <span className="cp-eyebrow-rule" aria-hidden="true" />
                <span>Our Location</span>
              </p>

              <h2 className="cp-location-title" id="cp-location-heading">
                Find <em>Us</em>
              </h2>

              <div className="cp-location-card">
                <span className="cp-location-pin-badge" aria-hidden="true">
                  <MapPin size={16} strokeWidth={1.75} />
                  <span>{INKSPYRA_STUDIO_LOCATION.name}</span>
                </span>

                <address className="cp-location-address">
                  <strong>Inkspyra Industries</strong>
                  {BUSINESS_ADDRESS}
                </address>
              </div>

              <div className="cp-location-actions">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-btn-directions"
                >
                  <span>Get Directions</span>
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>

                <a
                  href={MAPS_OPEN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-link-maps"
                >
                  <span>Open in Maps</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="cp-map-stage">
              <div className="cp-map-frame">
                <iframe
                  title="Inkspyra Studio location map — Rudrapur, Uttarakhand"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="cp-map-iframe"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. CHAT WITH US ON WHATSAPP — Editorial Midnight Navy Finale
          ===================================================================== */}
      <section className="cp-whatsapp-band" aria-labelledby="cp-whatsapp-heading">
        <div className="cp-container">
          <div className="cp-whatsapp-grid" data-cp-reveal>
            <figure className="cp-wa-media">
              <img
                src="/images/catalog-hero-wedding-mdf-craft.webp"
                alt="Open warm-ivory laser-cut jaali wedding keepsake box with deep burgundy velvet interior and deckle-edge cards tied in champagne silk ribbon"
                width={1152}
                height={864}
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="cp-wa-copy">
              <p className="cp-eyebrow cp-eyebrow-light">
                <span className="cp-eyebrow-rule" aria-hidden="true" />
                <span>Direct Conversation</span>
              </p>

              <h2 className="cp-wa-title" id="cp-whatsapp-heading">
                Chat With Us on <em>WhatsApp</em>
              </h2>

              <p className="cp-wa-desc">
                Have a reference photo, preferred dimensions, or a quick question before
                sending a full brief? Reach our desk directly on WhatsApp for prompt,
                personal guidance.
              </p>

              <p className="cp-wa-number">
                <span>Official Studio Desk</span>
                <strong>{BUSINESS_PHONE_DISPLAY}</strong>
              </p>

              <div className="cp-wa-actions">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-btn-wa-primary"
                >
                  <WhatsAppIcon size={19} />
                  <span>Chat With Us on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToInquiryForm}
                  className="cp-wa-secondary-link"
                >
                  <span>Or Complete the Inquiry Form</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preserved Global Footer */}
      <Footer
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
        onNavigate={onNavigate}
      />
    </div>
  );
};

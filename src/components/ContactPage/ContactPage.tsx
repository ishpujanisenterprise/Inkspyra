import React, { useEffect, useState, useRef } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Info,
} from 'lucide-react';
import { Footer } from '../Footer';
import './ContactPage.css';

interface ContactPageProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

interface ContactFormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  interestedIn: string;
  message: string;
}

interface ContactFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  interestedIn?: string;
  message?: string;
}

const BUSINESS_PHONE_DISPLAY = '9058885998';
const BUSINESS_PHONE_E164 = '+919058885998';
const BUSINESS_EMAIL = 'dev@inkspyra.in';
const BUSINESS_ADDRESS =
  'First Floor, T-35/2, Gud Mandi, Gole Market, Rudrapur, Uttarakhand, 263153';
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
const WHATSAPP_URL = `https://wa.me/919058885998?text=${encodeURIComponent(WHATSAPP_PREFILL)}`;

const INTEREST_OPTIONS = [
  'Wedding Collections',
  'Corporate Gifting',
  'Premium Packaging',
  'Custom Product Packaging',
  'Premium Dry Fruit Boxes',
  'Acrylic Creations',
  'MDF Creations',
  'Display Signage',
  'Custom Solutions',
  'Other',
];

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  interestedIn: '',
  message: '',
};

const FORM_ENDPOINT = (import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '').trim();

const WhatsAppIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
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
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'error' | 'handoff'
  >('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Page-level SEO title and meta description
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const prevTitle = document.title;
    document.title = 'Contact Us — Inkspyra Industries | Bespoke Packaging & Custom Gifting';

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact Inkspyra Industries in Rudrapur, Uttarakhand for bespoke luxury packaging, corporate gifting, custom acrylic & MDF creations, and B2B enquiries.'
      );
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  const validateField = (name: keyof ContactFormValues, val: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!val.trim()) return 'Please enter your full name.';
        if (val.trim().length < 2) return 'Full name must be at least 2 characters.';
        return undefined;
      case 'email':
        if (!val.trim()) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
          return 'Please enter a valid email address.';
        }
        return undefined;
      case 'phone': {
        const digits = val.replace(/\D/g, '');
        if (!val.trim()) return 'Please enter your phone or WhatsApp number.';
        if (digits.length < 7 || digits.length > 15) {
          return 'Please enter a valid phone number (7–15 digits).';
        }
        return undefined;
      }
      case 'interestedIn':
        if (!val.trim()) return 'Please select what you are interested in.';
        return undefined;
      case 'message':
        if (!val.trim()) return 'Please share your project details or message.';
        if (val.trim().length < 10) {
          return 'Please provide at least 10 characters so we can assist you properly.';
        }
        return undefined;
      default:
        return undefined;
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof ContactFormValues;
    setValues((prev) => ({ ...prev, [key]: value }));

    if (submitState === 'error' || submitState === 'handoff') {
      setSubmitState('idle');
    }

    if (touched[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof ContactFormValues;
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
  };

  const buildFormattedMessage = () => {
    const lines = [
      'Hello Inkspyra Industries,',
      '',
      `Name: ${values.fullName.trim()}`,
      values.company.trim() ? `Company: ${values.company.trim()}` : null,
      `Email: ${values.email.trim()}`,
      `Phone / WhatsApp: ${values.phone.trim()}`,
      `Interested In: ${values.interestedIn}`,
      '',
      'Project Details:',
      values.message.trim(),
    ].filter((line) => line !== null);
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredKeys: (keyof ContactFormErrors)[] = [
      'fullName',
      'email',
      'phone',
      'interestedIn',
      'message',
    ];
    const nextErrors: ContactFormErrors = {};
    requiredKeys.forEach((key) => {
      const msg = validateField(key, values[key]);
      if (msg) nextErrors[key] = msg;
    });

    setTouched({
      fullName: true,
      email: true,
      phone: true,
      interestedIn: true,
      message: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidKey = requiredKeys.find((k) => Boolean(nextErrors[k]));
      if (firstInvalidKey) {
        const el = document.getElementById(`contact-${firstInvalidKey}`);
        el?.focus();
      }
      return;
    }

    // No backend endpoint configured — never show a fake submission success.
    // Present honest handoff with pre-filled WhatsApp and Email actions.
    if (!FORM_ENDPOINT) {
      setSubmitState('handoff');
      return;
    }

    setSubmitState('submitting');
    setSubmitErrorMsg('');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          interestedIn: values.interestedIn,
          message: values.message.trim(),
          source: 'inkspyra-contact-page',
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (HTTP ${response.status}).`);
      }

      setSubmitState('success');
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch {
      setSubmitState('error');
      setSubmitErrorMsg(
        'We could not submit your enquiry right now. Please try again or reach us directly on WhatsApp or email.'
      );
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 450);
    }
  };

  const prefilledEmailUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
    `Enquiry: ${values.interestedIn || 'Inkspyra Industries'} — ${values.fullName.trim()}`
  )}&body=${encodeURIComponent(buildFormattedMessage())}`;

  const prefilledWhatsAppUrl = `https://wa.me/919058885998?text=${encodeURIComponent(
    buildFormattedMessage()
  )}`;

  return (
    <div className="contact-page" id="contact-top">
      {/* =====================================================================
          A. HERO SECTION
          ===================================================================== */}
      <section className="cp-hero" aria-label="Contact Inkspyra Industries">
        <div className="cp-container">
          <div className="cp-hero-grid">
            <div className="cp-hero-copy">
              <p className="cp-eyebrow">
                <span className="cp-eyebrow-rule" aria-hidden="true" />
                <span>Inkspyra Industries &middot; Enquiries</span>
              </p>
              <h1 className="cp-hero-title">
                Let&rsquo;s Create Something <em>Exceptional.</em>
              </h1>
              <p className="cp-hero-lead">
                Have a project in mind? Looking for bespoke packaging, premium gifting solutions,
                or customised creative products? We&rsquo;d love to hear from you.
              </p>
            </div>

            <dl className="cp-hero-meta" aria-label="Quick Studio Details">
              <div>
                <dt>Studio &amp; Dispatch</dt>
                <dd>Rudrapur, Uttarakhand &middot; Pan-India</dd>
              </div>
              <div>
                <dt>Direct Desk</dt>
                <dd>+91 {BUSINESS_PHONE_DISPLAY}</dd>
              </div>
              <div>
                <dt>Capabilities</dt>
                <dd>Packaging &middot; Gifting &middot; Acrylic &amp; MDF</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* =====================================================================
          B. MAIN CONTACT INFORMATION & ENQUIRY FORM (+ C. WHATSAPP)
          ===================================================================== */}
      <section className="cp-main-section" aria-label="Contact Details and Enquiry Form">
        <div className="cp-container">
          <div className="cp-main-grid">
            {/* LEFT SIDE — Contact Details */}
            <div className="cp-info-col">
              <div>
                <p className="cp-brand-label">Inkspyra Industries</p>
              </div>

              <div>
                <h2 className="cp-section-title">Direct Contact</h2>
                <p className="cp-info-intro">
                  Reach our team directly for custom commissions, bulk manufacturing quotes,
                  material consultations, or wedding and corporate gifting briefs.
                </p>
              </div>

              <ul className="cp-contact-list">
                <li className="cp-contact-item">
                  <span className="cp-contact-icon" aria-hidden="true">
                    <Phone size={18} strokeWidth={1.75} />
                  </span>
                  <div className="cp-contact-content">
                    <span className="cp-contact-label">Phone</span>
                    <a href={`tel:${BUSINESS_PHONE_E164}`} className="cp-contact-link">
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </li>

                <li className="cp-contact-item">
                  <span className="cp-contact-icon" aria-hidden="true">
                    <Mail size={18} strokeWidth={1.75} />
                  </span>
                  <div className="cp-contact-content">
                    <span className="cp-contact-label">Email</span>
                    <a href={`mailto:${BUSINESS_EMAIL}`} className="cp-contact-link">
                      {BUSINESS_EMAIL}
                    </a>
                  </div>
                </li>

                <li className="cp-contact-item">
                  <span className="cp-contact-icon" aria-hidden="true">
                    <MapPin size={18} strokeWidth={1.75} />
                  </span>
                  <div className="cp-contact-content">
                    <span className="cp-contact-label">Address</span>
                    <a
                      href={MAPS_OPEN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cp-contact-link cp-contact-link-address"
                    >
                      {BUSINESS_ADDRESS}
                    </a>
                  </div>
                </li>
              </ul>

              {/* C. Prominent WhatsApp Contact Card */}
              <div className="cp-whatsapp-card">
                <div className="cp-whatsapp-card-head">
                  <span style={{ color: '#1C7C46', display: 'inline-flex' }}>
                    <WhatsAppIcon size={22} />
                  </span>
                  <h3 className="cp-whatsapp-card-title">Prefer a Quick Conversation?</h3>
                </div>
                <p className="cp-whatsapp-card-text">
                  Message our team directly on WhatsApp for quick enquiries, reference sharing,
                  or custom order discussions.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-btn-whatsapp"
                >
                  <WhatsAppIcon size={18} />
                  <span>Chat With Us on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* RIGHT SIDE — Enquiry Form */}
            <div className="cp-form-panel" id="enquiry-form">
              <div className="cp-form-header">
                <h2 className="cp-form-title">Start an Enquiry</h2>
                <p className="cp-form-subtitle">
                  Share a few details about your requirement and our team will respond with
                  tailored options and next steps.
                </p>
              </div>

              {submitState === 'success' ? (
                <div className="cp-status-banner cp-status-success" role="status">
                  <div className="cp-status-head">
                    <CheckCircle2 size={20} />
                    <span>Enquiry Submitted Successfully</span>
                  </div>
                  <p className="cp-status-body">
                    Thank you for contacting Inkspyra Industries. Your enquiry has been received
                    and our team will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    className="cp-reset-btn"
                    onClick={() => setSubmitState('idle')}
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form className="cp-form" onSubmit={handleSubmit} noValidate>
                  <div className="cp-form-row">
                    <div className="cp-field">
                      <label htmlFor="contact-fullName" className="cp-label">
                        Full Name <span className="cp-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={values.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                        className={`cp-input ${errors.fullName ? 'cp-input-error' : ''}`}
                      />
                      {errors.fullName && (
                        <span id="error-fullName" className="cp-field-error" role="alert">
                          <AlertCircle size={13} aria-hidden="true" />
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="cp-field">
                      <label htmlFor="contact-company" className="cp-label">
                        Company / Organisation
                        <span className="cp-optional">(Optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Your company or brand"
                        value={values.company}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="cp-input"
                      />
                    </div>
                  </div>

                  <div className="cp-form-row">
                    <div className="cp-field">
                      <label htmlFor="contact-email" className="cp-label">
                        Email Address <span className="cp-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`cp-input ${errors.email ? 'cp-input-error' : ''}`}
                      />
                      {errors.email && (
                        <span id="error-email" className="cp-field-error" role="alert">
                          <AlertCircle size={13} aria-hidden="true" />
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="cp-field">
                      <label htmlFor="contact-phone" className="cp-label">
                        Phone / WhatsApp Number{' '}
                        <span className="cp-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={values.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className={`cp-input ${errors.phone ? 'cp-input-error' : ''}`}
                      />
                      {errors.phone && (
                        <span id="error-phone" className="cp-field-error" role="alert">
                          <AlertCircle size={13} aria-hidden="true" />
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="cp-field">
                    <label htmlFor="contact-interestedIn" className="cp-label">
                      Interested In <span className="cp-required" aria-hidden="true">*</span>
                    </label>
                    <div className="cp-select-wrap">
                      <select
                        id="contact-interestedIn"
                        name="interestedIn"
                        value={values.interestedIn}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.interestedIn)}
                        aria-describedby={errors.interestedIn ? 'error-interestedIn' : undefined}
                        className={`cp-select ${errors.interestedIn ? 'cp-select-error' : ''}`}
                      >
                        <option value="">Select a product or service</option>
                        {INTEREST_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={17} className="cp-select-chevron" aria-hidden="true" />
                    </div>
                    {errors.interestedIn && (
                      <span id="error-interestedIn" className="cp-field-error" role="alert">
                        <AlertCircle size={13} aria-hidden="true" />
                        {errors.interestedIn}
                      </span>
                    )}
                  </div>

                  <div className="cp-field">
                    <label htmlFor="contact-message" className="cp-label">
                      Project Details / Message{' '}
                      <span className="cp-required" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your project, preferred materials, estimated quantity, or timeline..."
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`cp-textarea ${errors.message ? 'cp-textarea-error' : ''}`}
                    />
                    {errors.message && (
                      <span id="error-message" className="cp-field-error" role="alert">
                        <AlertCircle size={13} aria-hidden="true" />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {submitState === 'error' && (
                    <div className="cp-status-banner cp-status-error" role="alert">
                      <div className="cp-status-head">
                        <AlertCircle size={18} />
                        <span>Submission Could Not Be Completed</span>
                      </div>
                      <p className="cp-status-body">{submitErrorMsg}</p>
                      <div className="cp-status-actions">
                        <a
                          href={prefilledWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cp-handoff-btn cp-handoff-whatsapp"
                        >
                          <WhatsAppIcon size={16} />
                          <span>Send via WhatsApp</span>
                        </a>
                        <a href={prefilledEmailUrl} className="cp-handoff-btn cp-handoff-email">
                          <Mail size={16} />
                          <span>Send via Email</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {submitState === 'handoff' && (
                    <div className="cp-status-banner cp-status-handoff" role="status">
                      <div className="cp-status-head">
                        <Info size={18} />
                        <span>Your Enquiry Is Ready to Send</span>
                      </div>
                      <p className="cp-status-body">
                        Direct automated form delivery is not yet connected on this server. To
                        ensure your enquiry reaches us immediately without delay, please send your
                        completed details via WhatsApp or your email app below.
                      </p>
                      <div className="cp-status-actions">
                        <a
                          href={prefilledWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cp-handoff-btn cp-handoff-whatsapp"
                        >
                          <WhatsAppIcon size={16} />
                          <span>Send via WhatsApp</span>
                        </a>
                        <a href={prefilledEmailUrl} className="cp-handoff-btn cp-handoff-email">
                          <Mail size={16} />
                          <span>Send via Email App</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="cp-btn-submit"
                    disabled={submitState === 'submitting'}
                  >
                    {submitState === 'submitting' ? (
                      <>
                        <Loader2 size={17} className="cp-spinner" aria-hidden="true" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <p className="cp-form-footnote">
                    Fields marked with <span className="cp-required">*</span> are required. Your
                    details are used solely to respond to your enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          D. LOCATION SECTION — FIND US
          ===================================================================== */}
      <section className="cp-location-section" aria-label="Inkspyra Industries Location">
        <div className="cp-container">
          <div className="cp-location-grid">
            <div className="cp-location-info">
              <p className="cp-eyebrow">
                <span className="cp-eyebrow-rule" aria-hidden="true" />
                <span>Our Location</span>
              </p>
              <h2 className="cp-section-title">Find Us</h2>
              <address className="cp-location-address">
                <strong>Inkspyra Industries</strong>
                First Floor, T-35/2, Gud Mandi,
                <br />
                Gole Market, Rudrapur,
                <br />
                Uttarakhand, 263153
              </address>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cp-directions-link"
              >
                <span>Get Directions</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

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
      </section>

      {/* =====================================================================
          E. FINAL CALL-TO-ACTION SECTION
          ===================================================================== */}
      <section className="cp-cta-section" aria-label="Start a Project With Inkspyra Industries">
        <div className="cp-container">
          <div className="cp-cta-inner">
            <p className="cp-eyebrow cp-eyebrow-light">
              <span className="cp-eyebrow-rule" aria-hidden="true" />
              <span>Bespoke Manufacturing</span>
            </p>
            <h2 className="cp-cta-title">Your Next Great Idea Starts Here.</h2>
            <p className="cp-cta-text">
              From bespoke packaging to thoughtfully crafted gifting solutions, let&rsquo;s bring
              your vision to life.
            </p>
            <div className="cp-cta-actions">
              <button type="button" onClick={scrollToForm} className="cp-cta-btn-light">
                <span>Send an Enquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cp-cta-btn-outline"
              >
                <WhatsAppIcon size={17} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reuse Existing Global Footer */}
      <Footer
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
        onNavigate={onNavigate}
      />
    </div>
  );
};

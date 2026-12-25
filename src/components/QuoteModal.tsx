import React, { useRef, useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, Shield, AlertCircle, MessageCircle } from 'lucide-react';
import {
  BUSINESS_EMAIL_ADDRESS,
  BUSINESS_WHATSAPP_NUMBER_DISPLAY,
  buildB2BWhatsAppFallbackMessage,
  buildB2BWhatsAppFallbackUrl,
  buildB2BWhatsAppUrl,
  buildMailtoUrl,
} from '../utils/inquiryWhatsApp';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
}

interface QuoteModalResult {
  referenceId: string;
  email: string;
  category: string;
  whatsappUrl: string;
  confirmationEmailAccepted: boolean;
}

type ModalErrors = Partial<
  Record<'fullName' | 'companyName' | 'workEmail' | 'phone' | 'category' | 'quantity', string>
>;

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const EMAIL_REGEX =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

const STANDARD_CATEGORIES = [
  'Luxury Wedding Boxes',
  'Festive Packaging',
  'Corporate Hampers',
  'Acrylic Products',
  'Signage & Displays',
  'Custom MDF Products',
  'Other / Custom Project',
];

function makeIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `qm-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, category = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: category || 'Luxury Wedding Boxes',
    quantity: '101–500 units',
    notes: '',
    website: '', // Honeypot
  });

  const [errors, setErrors] = useState<ModalErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedResult, setSubmittedResult] = useState<QuoteModalResult | null>(null);

  const inFlightRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const formStartedAtRef = useRef<number>(Date.now());
  const idemKeyRef = useRef<string>(makeIdempotencyKey());

  useEffect(() => {
    if (category) {
      setFormData((prev) => ({ ...prev, category }));
    }
  }, [category]);

  useEffect(() => {
    if (!isOpen) return;
    formStartedAtRef.current = Date.now();
    idemKeyRef.current = makeIdempotencyKey();

    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (inFlightRef.current) return;
        e.preventDefault();
        setSubmittedResult(null);
        setSubmitError('');
        setErrors({});
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateClient = (): ModalErrors => {
    const next: ModalErrors = {};
    if (formData.name.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (formData.company.trim().length < 2) {
      next.companyName = 'Please enter your company or brand name.';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      next.workEmail = 'Please enter a valid email address.';
    }
    const phone = formData.phone.trim();
    const digits = phone.replace(/\D/g, '');
    if (
      !/^\+?[\d\s\-()]{7,24}$/.test(phone) ||
      /[+\-()]{3,}/.test(phone) ||
      digits.length < 7 ||
      digits.length > 15 ||
      /^(\d)\1+$/.test(digits)
    ) {
      next.phone = 'Please enter a valid phone or WhatsApp number (7–15 digits).';
    }
    return next;
  };

  const handleClose = () => {
    if (isSubmitting || inFlightRef.current) return;
    if (submittedResult) {
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        category: category || 'Luxury Wedding Boxes',
        quantity: '101–500 units',
        notes: '',
        website: '',
      });
    }
    setSubmittedResult(null);
    setSubmitError('');
    setErrors({});
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isSubmitting) return;

    setSubmitError('');
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const firstKey = Object.keys(clientErrors)[0];
      document.getElementById(`modal-${firstKey}`)?.focus();
      return;
    }

    setErrors({});
    inFlightRef.current = true;
    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30_000);

    try {
      const response = await fetch('/api/b2b-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          fullName: formData.name.trim(),
          companyName: formData.company.trim(),
          workEmail: formData.email.trim(),
          phone: formData.phone.trim(),
          category: formData.category,
          quantity: formData.quantity,
          requirements: formData.notes.trim(),
          website: formData.website,
          formStartedAt: String(formStartedAtRef.current),
          idempotencyKey: idemKeyRef.current,
          source: 'quote-modal',
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        errors?: ModalErrors;
        businessEmailAccepted?: boolean;
        confirmationEmailAccepted?: boolean;
      } | null;

      if (!response.ok || !result?.ok || !result.businessEmailAccepted || !result.referenceId) {
        if (result?.errors && Object.keys(result.errors).length > 0) {
          setErrors(result.errors);
          const firstKey = Object.keys(result.errors)[0];
          document.getElementById(`modal-${firstKey}`)?.focus();
        }
        setSubmitError(
          result?.message ||
            'Could not send your quote request right now. Please try again or reach us directly on WhatsApp or email.'
        );
        return;
      }

      const whatsappUrl = buildB2BWhatsAppUrl({
        referenceId: result.referenceId,
        fullName: formData.name.trim(),
        companyName: formData.company.trim(),
        workEmail: formData.email.trim(),
        phone: formData.phone.trim(),
        category: formData.category,
        quantity: formData.quantity,
        requirements: formData.notes.trim(),
      });

      setSubmittedResult({
        referenceId: result.referenceId,
        email: formData.email.trim(),
        category: formData.category,
        whatsappUrl,
        confirmationEmailAccepted: Boolean(result.confirmationEmailAccepted),
      });
    } catch (err) {
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      setSubmitError(
        isTimeout
          ? 'The request timed out. Please check your connection and try again, or contact us directly via WhatsApp.'
          : 'A network error occurred while submitting your request. Please check your connection and try again.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const fallbackPayload = {
    fullName: formData.name,
    companyName: formData.company,
    workEmail: formData.email,
    phone: formData.phone,
    category: formData.category,
    quantity: formData.quantity,
    requirements: formData.notes,
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div
        ref={dialogRef}
        className="modal-container card-premium"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-quote-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          className="modal-close-btn"
          aria-label="Close quote modal"
        >
          <X size={20} />
        </button>

        {submittedResult ? (
          <div className="modal-success-body" role="status" aria-live="polite">
            <CheckCircle2 size={44} className="modal-success-icon" />
            <h3 className="modal-title" id="modal-quote-title">
              Inquiry Submitted Successfully
            </h3>
            <p className="modal-desc">
              Your inquiry for <strong>{submittedResult.category}</strong> has been received by Inkspyra Industries.
              Reference: <strong>{submittedResult.referenceId}</strong>.{' '}
              {submittedResult.confirmationEmailAccepted
                ? `A confirmation email was queued for ${submittedResult.email}.`
                : `Our team will reply to ${submittedResult.email}.`}
            </p>
            <div className="inquiry-success-actions" style={{ marginTop: '1.25rem' }}>
              <a
                href={submittedResult.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inquiry-whatsapp-cta"
              >
                <MessageCircle size={16} />
                <span>Continue to WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="btn btn-secondary inquiry-return-btn"
              >
                Return to Website
              </button>
            </div>
            <p className="inquiry-whatsapp-note">
              Opening WhatsApp does not send a message automatically. Review your details and press Send inside WhatsApp.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="modal-form">
            <span className="eyebrow">FAST B2B QUOTATION</span>
            <h3 className="modal-title" id="modal-quote-title">
              Request Project Estimate
            </h3>
            <p className="modal-subtitle">
              Get direct factory pricing, batch lead times, and customization specifications.
            </p>

            {/* Hidden honeypot */}
            <div className="form-honeypot-field" aria-hidden="true">
              <label htmlFor="modal-website">Website</label>
              <input
                type="text"
                id="modal-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>

            {submitError && (
              <div className="form-submit-error-banner" role="alert">
                <AlertCircle size={18} className="form-submit-error-icon" />
                <div className="form-submit-error-body">
                  <p>{submitError}</p>
                  <div className="form-submit-error-links">
                    <a
                      href={buildB2BWhatsAppFallbackUrl(fallbackPayload)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp {BUSINESS_WHATSAPP_NUMBER_DISPLAY}
                    </a>
                    <a
                      href={buildMailtoUrl(
                        BUSINESS_EMAIL_ADDRESS,
                        `B2B Inquiry${formData.company.trim() ? ` | ${formData.company.trim()}` : ''}`,
                        buildB2BWhatsAppFallbackMessage(fallbackPayload)
                      )}
                    >
                      Email {BUSINESS_EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="modal-form-grid">
              <div className="form-group">
                <label htmlFor="modal-fullName" className="form-label">
                  Full Name *
                </label>
                <input
                  id="modal-fullName"
                  type="text"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder="Your Name"
                  className={`form-input ${errors.fullName ? 'form-input-error' : ''}`}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'modal-fullName-err' : undefined}
                  value={formData.name}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                />
                {errors.fullName && (
                  <span id="modal-fullName-err" className="form-error-msg">
                    <AlertCircle size={13} /> {errors.fullName}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="modal-companyName" className="form-label">
                  Company Name *
                </label>
                <input
                  id="modal-companyName"
                  type="text"
                  required
                  maxLength={160}
                  autoComplete="organization"
                  placeholder="Company / Agency"
                  className={`form-input ${errors.companyName ? 'form-input-error' : ''}`}
                  aria-invalid={Boolean(errors.companyName)}
                  aria-describedby={errors.companyName ? 'modal-companyName-err' : undefined}
                  value={formData.company}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setFormData({ ...formData, company: e.target.value });
                    if (errors.companyName) setErrors({ ...errors, companyName: undefined });
                  }}
                />
                {errors.companyName && (
                  <span id="modal-companyName-err" className="form-error-msg">
                    <AlertCircle size={13} /> {errors.companyName}
                  </span>
                )}
              </div>
            </div>

            <div className="modal-form-grid">
              <div className="form-group">
                <label htmlFor="modal-workEmail" className="form-label">
                  Email Address *
                </label>
                <input
                  id="modal-workEmail"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="name@company.com"
                  className={`form-input ${errors.workEmail ? 'form-input-error' : ''}`}
                  aria-invalid={Boolean(errors.workEmail)}
                  aria-describedby={errors.workEmail ? 'modal-workEmail-err' : undefined}
                  value={formData.email}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.workEmail) setErrors({ ...errors, workEmail: undefined });
                  }}
                />
                {errors.workEmail && (
                  <span id="modal-workEmail-err" className="form-error-msg">
                    <AlertCircle size={13} /> {errors.workEmail}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="modal-phone" className="form-label">
                  Phone / WhatsApp *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  maxLength={24}
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className={`form-input ${errors.phone ? 'form-input-error' : ''}`}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'modal-phone-err' : undefined}
                  value={formData.phone}
                  disabled={isSubmitting}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                />
                {errors.phone && (
                  <span id="modal-phone-err" className="form-error-msg">
                    <AlertCircle size={13} /> {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="modal-form-grid">
              <div className="form-group">
                <label htmlFor="modal-category" className="form-label">
                  Category
                </label>
                <select
                  id="modal-category"
                  className="form-select"
                  value={formData.category}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {formData.category && !STANDARD_CATEGORIES.includes(formData.category) && (
                    <option value={formData.category}>{formData.category}</option>
                  )}
                  {STANDARD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="modal-quantity" className="form-label">
                  Estimated Volume
                </label>
                <select
                  id="modal-quantity"
                  className="form-select"
                  value={formData.quantity}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                >
                  <option value="50–100 units">50–100 units</option>
                  <option value="101–500 units">101–500 units</option>
                  <option value="501–1,000 units">501–1,000 units</option>
                  <option value="1,000+ units">1,000+ units</option>
                  <option value="Not decided yet">Not decided yet</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="modal-notes" className="form-label">
                Project Requirements (Optional)
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                maxLength={4000}
                placeholder="Mention dimensions, materials, or special artwork requirements..."
                className="form-textarea"
                value={formData.notes}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            <div className="modal-footer">
              <div className="modal-privacy-tag">
                <Shield size={14} />
                <span>Confidential B2B Inquiry</span>
              </div>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Submit Quote Request'}</span>
                {!isSubmitting && <ArrowRight size={15} />}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { X, ArrowRight, CheckCircle2, Shield, AlertCircle, MessageCircle } from 'lucide-react';
import {
  BUSINESS_EMAIL_ADDRESS,
  BUSINESS_WHATSAPP_NUMBER_DISPLAY,
  buildB2BWhatsAppFallbackMessage,
  buildB2BWhatsAppFallbackUrl,
  buildB2BWhatsAppUrl,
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

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedResult, setSubmittedResult] = useState<QuoteModalResult | null>(null);
  const inFlightRef = useRef(false);

  React.useEffect(() => {
    if (category) {
      setFormData((prev) => ({ ...prev, category }));
    }
  }, [category]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmittedResult(null);
        setSubmitError('');
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isSubmitting) return;

    setSubmitError('');
    inFlightRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/b2b-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.name.trim(),
          companyName: formData.company.trim(),
          workEmail: formData.email.trim(),
          phone: formData.phone.trim(),
          category: formData.category,
          quantity: formData.quantity,
          requirements: formData.notes.trim(),
          website: formData.website,
          source: 'quote-modal',
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        referenceId?: string;
        businessEmailAccepted?: boolean;
        confirmationEmailAccepted?: boolean;
      } | null;

      if (!response.ok || !result?.ok || !result.businessEmailAccepted || !result.referenceId) {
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
    } catch {
      setSubmitError(
        'A network error occurred while submitting your request. Please check your connection and try again.'
      );
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmittedResult(null);
    setSubmitError('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div
        className="modal-container card-premium"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-quote-title"
      >
        <button
          type="button"
          onClick={handleClose}
          className="modal-close-btn"
          aria-label="Close quote modal"
        >
          <X size={20} />
        </button>

        {submittedResult ? (
          <div className="modal-success-body" role="status" aria-live="polite">
            <CheckCircle2 size={44} className="modal-success-icon" />
            <h3 className="modal-title">Inquiry Submitted Successfully</h3>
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
          <form onSubmit={handleSubmit} className="modal-form">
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
                      href={buildB2BWhatsAppFallbackUrl({
                        fullName: formData.name,
                        companyName: formData.company,
                        workEmail: formData.email,
                        phone: formData.phone,
                        category: formData.category,
                        quantity: formData.quantity,
                        requirements: formData.notes,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp {BUSINESS_WHATSAPP_NUMBER_DISPLAY}
                    </a>
                    <a
                      href={`mailto:${BUSINESS_EMAIL_ADDRESS}?subject=${encodeURIComponent(
                        `B2B Inquiry${formData.company.trim() ? ` | ${formData.company.trim()}` : ''}`
                      )}&body=${encodeURIComponent(
                        buildB2BWhatsAppFallbackMessage({
                          fullName: formData.name,
                          companyName: formData.company,
                          workEmail: formData.email,
                          phone: formData.phone,
                          category: formData.category,
                          quantity: formData.quantity,
                          requirements: formData.notes,
                        })
                      )}`}
                    >
                      Email {BUSINESS_EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="modal-form-grid">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="form-input"
                  value={formData.name}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Company / Agency"
                  className="form-input"
                  value={formData.company}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
            </div>

            <div className="modal-form-grid">
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="form-input"
                  value={formData.email}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="form-input"
                  value={formData.phone}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="modal-form-grid">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={formData.category}
                  disabled={isSubmitting}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {formData.category &&
                    ![
                      'Luxury Wedding Boxes',
                      'Festive Packaging',
                      'Corporate Hampers',
                      'Acrylic Products',
                      'Signage & Displays',
                      'Custom MDF Products',
                      'Other / Custom Project',
                    ].includes(formData.category) && (
                      <option value={formData.category}>{formData.category}</option>
                    )}
                  <option value="Luxury Wedding Boxes">Luxury Wedding Boxes</option>
                  <option value="Festive Packaging">Festive Packaging</option>
                  <option value="Corporate Hampers">Corporate Hampers</option>
                  <option value="Acrylic Products">Acrylic Products</option>
                  <option value="Signage & Displays">Signage &amp; Displays</option>
                  <option value="Custom MDF Products">Custom MDF Products</option>
                  <option value="Other / Custom Project">Other / Custom Project</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Estimated Volume</label>
                <select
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
              <label className="form-label">Project Requirements (Optional)</label>
              <textarea
                rows={2}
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

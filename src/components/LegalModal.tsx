import React, { useEffect, useRef } from 'react';
import { X, Shield, FileText } from 'lucide-react';
import { BUSINESS_EMAIL } from '../utils/businessConstants';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!type) return;

    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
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
  }, [type, onClose]);

  if (!type) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal-container legal-modal-container card-premium"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Close legal modal"
        >
          <X size={20} />
        </button>

        <div className="legal-modal-header">
          {type === 'privacy' ? (
            <Shield size={24} className="legal-icon" />
          ) : (
            <FileText size={24} className="legal-icon" />
          )}
          <h3 className="modal-title" id="legal-modal-title">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
          </h3>
        </div>

        <div className="legal-modal-body">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>Effective Date:</strong> 2026
              </p>
              <h4>1. Information Collection</h4>
              <p>
                Inkspyra Industries collects contact information (name, company name, corporate email address, and telephone number) submitted voluntarily via our B2B quotation inquiry forms solely for preparing commercial estimates and coordinating custom manufacturing projects.
              </p>
              <h4>2. Non-Disclosure &amp; Confidentiality</h4>
              <p>
                All proprietary design files, brand vectors, packaging blueprints, and dimensions uploaded or transmitted to Inkspyra Industries are treated with strict commercial confidentiality. We do not sell, rent, or transfer customer specifications to third parties.
              </p>
              <h4>3. Data Security</h4>
              <p>
                We apply standard administrative and technical protocols to protect your submitted business information against unauthorized access, alteration, or disclosure.
              </p>
              <h4>4. Inquiries</h4>
              <p>
                For privacy or data inquiries, contact our desk at <strong>{BUSINESS_EMAIL}</strong>.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Effective Date:</strong> 2026
              </p>
              <h4>1. Quotation &amp; Project Estimates</h4>
              <p>
                All estimates and quotations issued by Inkspyra Industries are based on confirmed raw material specifications, batch quantities, tooling setups, and delivery destinations.
              </p>
              <h4>2. Custom Manufacturing &amp; Tolerances</h4>
              <p>
                Laser cutting, acrylic fabrication, and rigid box assembly are carried out within industry-standard manufacturing tolerances. Pre-production physical samples or digital approval proofs are coordinated before bulk batch runs.
              </p>
              <h4>3. Payment &amp; Production Schedules</h4>
              <p>
                Production commences upon confirmation of approved artwork and agreed order commercial terms. Delivery timelines reflect factory scheduling and transit arrangements agreed in the purchase contract.
              </p>
              <h4>4. Contact</h4>
              <p>
                For business terms queries, contact our operations desk at <strong>{BUSINESS_EMAIL}</strong>.
              </p>
            </>
          )}
        </div>

        <div className="legal-modal-footer">
          <button type="button" onClick={onClose} className="btn btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

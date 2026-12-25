import React, { useState, useRef } from 'react';
import {
  CheckCircle2,
  UploadCloud,
  X,
  ArrowRight,
  Shield,
  Check,
  AlertCircle,
  MessageCircle,
  Mail,
  RefreshCw,
} from 'lucide-react';
import {
  ALLOWED_INQUIRY_FILE_ACCEPT,
  BUSINESS_EMAIL_ADDRESS,
  BUSINESS_WHATSAPP_NUMBER_DISPLAY,
  MAX_INQUIRY_FILE_SIZE_BYTES,
  buildB2BWhatsAppFallbackMessage,
  buildB2BWhatsAppFallbackUrl,
  buildB2BWhatsAppUrl,
  buildMailtoUrl,
  containsForbiddenSvgOrHtmlPrefix,
  formatFileSize,
  isAllowedInquiryFileName,
  isSvgLikeFileName,
  isTodayOrFutureDate,
  isValidCalendarDate,
} from '../utils/inquiryWhatsApp';

interface B2BInquiryFormProps {
  initialCategory?: string;
  variant?: 'default' | 'contact';
  sectionId?: string;
  source?: string;
  asideImageSrc?: string;
  asideImageAlt?: string;
  asideCaption?: string;
  eyebrowText?: string;
  headingText?: string;
  supportingText?: string;
}

interface FormDataState {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  category: string;
  quantity: string;
  deliveryDate: string;
  requirements: string;
  website: string; // Honeypot field (hidden from real users)
}

interface FormErrors {
  fullName?: string;
  companyName?: string;
  workEmail?: string;
  phone?: string;
  category?: string;
  quantity?: string;
  deliveryDate?: string;
  file?: string;
}

interface SubmittedSnapshot {
  referenceId: string;
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  category: string;
  quantity: string;
  deliveryDate: string;
  requirements: string;
  fileName?: string;
  fileReceived: boolean;
  fileAttachedToEmail: boolean;
  confirmationEmailAccepted: boolean;
  whatsappUrl: string;
}

interface ApiResponsePayload {
  ok?: boolean;
  code?: string;
  message?: string;
  errors?: Record<string, string>;
  referenceId?: string;
  businessEmailAccepted?: boolean;
  confirmationEmailAccepted?: boolean;
  fileReceived?: boolean;
  fileAttachedToEmail?: boolean;
}

const INITIAL_FORM_STATE: FormDataState = {
  fullName: '',
  companyName: '',
  workEmail: '',
  phone: '',
  category: '',
  quantity: '',
  deliveryDate: '',
  requirements: '',
  website: '',
};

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

function getTodayIST(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return '';
  }
}

function makeIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `b2b-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export const B2BInquiryForm: React.FC<B2BInquiryFormProps> = ({
  initialCategory = '',
  variant = 'default',
  sectionId = 'contact',
  source = 'homepage-b2b-form',
  asideImageSrc = '/images/hero-luxury-boxes.jpg',
  asideImageAlt = 'Luxury packaging sample arrangement',
  asideCaption = 'NDA & Confidential B2B Quotations',
  eyebrowText = 'INQUIRE NOW',
  headingText = "Let's Create Something Exceptional",
  supportingText = 'Tell us about your project, quantity, customization requirements, and expected timeline. Our engineering and design team will review your brief and prepare a comprehensive manufacturing proposal.',
}) => {
  const [formData, setFormData] = useState<FormDataState>({
    ...INITIAL_FORM_STATE,
    category: initialCategory || '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [submittedData, setSubmittedData] = useState<SubmittedSnapshot | null>(null);

  const inFlightRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const successViewRef = useRef<HTMLDivElement>(null);
  const formStartedAtRef = useRef<number>(Date.now());
  const idemKeyRef = useRef<string>(makeIdempotencyKey());
  const minDeliveryDate = getTodayIST();

  React.useEffect(() => {
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, category: initialCategory }));
    }
  }, [initialCategory]);

  React.useEffect(() => {
    if (submittedData && successViewRef.current) {
      successViewRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submittedData]);

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full Name is required.';
        if (value.trim().length < 2) return 'Please enter at least 2 characters.';
        return undefined;
      case 'companyName':
        if (!value.trim()) return 'Company or Brand Name is required.';
        if (value.trim().length < 2) return 'Please enter at least 2 characters.';
        return undefined;
      case 'workEmail':
        if (!value.trim()) return 'Work Email is required.';
        if (!EMAIL_REGEX.test(value.trim())) {
          return 'Please enter a valid email address.';
        }
        return undefined;
      case 'phone': {
        const trimmed = value.trim();
        if (!trimmed) return 'Phone or WhatsApp number is required.';
        const digits = trimmed.replace(/\D/g, '');
        if (
          !/^\+?[\d\s\-()]{7,24}$/.test(trimmed) ||
          /[+\-()]{3,}/.test(trimmed) ||
          digits.length < 7 ||
          digits.length > 15 ||
          /^(\d)\1+$/.test(digits)
        ) {
          return 'Please enter a valid phone number (7–15 digits).';
        }
        return undefined;
      }
      case 'category':
        if (!value) return 'Please select a product category.';
        return undefined;
      case 'quantity':
        if (!value) return 'Please select an estimated quantity.';
        return undefined;
      case 'deliveryDate':
        if (value) {
          if (!isValidCalendarDate(value)) return 'Please select a valid calendar date.';
          if (!isTodayOrFutureDate(value)) return 'Delivery date cannot be in the past.';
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
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError('');

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isSvgLikeFileName(file.name) || file.type.toLowerCase().includes('svg')) {
      setSelectedFile(null);
      setErrors((prev) => ({
        ...prev,
        file: 'SVG files are not permitted for security reasons. Please upload PDF, PNG, JPG, WEBP, DOC, DOCX, AI, CDR, or DXF.',
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (!isAllowedInquiryFileName(file.name)) {
      setSelectedFile(null);
      setErrors((prev) => ({
        ...prev,
        file: 'Unsupported file type. Allowed: PDF, PNG, JPG, JPEG, WEBP, DOC, DOCX, AI, CDR, DXF (no SVG).',
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size === 0) {
      setSelectedFile(null);
      setErrors((prev) => ({ ...prev, file: 'The selected file is empty.' }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_INQUIRY_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setErrors((prev) => ({
        ...prev,
        file: 'File size exceeds the 8 MB limit. Please compress or share a smaller file.',
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // Client-side SVG/HTML signature check (server repeats authoritative magic-byte check)
    const isActiveMarkup = await containsForbiddenSvgOrHtmlPrefix(file);
    if (isActiveMarkup) {
      setSelectedFile(null);
      setErrors((prev) => ({
        ...prev,
        file: 'This file contains disallowed SVG or HTML markup and cannot be uploaded.',
      }));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setErrors((prev) => ({ ...prev, file: undefined }));
    setSelectedFile(file);
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setErrors((prev) => ({ ...prev, file: undefined }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isSubmitting) return;

    setSubmitError('');

    const validationErrors: FormErrors = {};
    const fieldsToValidate: (keyof FormErrors)[] = [
      'fullName',
      'companyName',
      'workEmail',
      'phone',
      'category',
      'quantity',
      'deliveryDate',
    ];

    fieldsToValidate.forEach((field) => {
      if (field === 'file') return;
      const error = validateField(field, formData[field]);
      if (error) validationErrors[field] = error;
    });

    if (errors.file) {
      validationErrors.file = errors.file;
    }

    setTouched({
      fullName: true,
      companyName: true,
      workEmail: true,
      phone: true,
      category: true,
      quantity: true,
      deliveryDate: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      document.getElementById(`inquiry-${firstErrorKey}`)?.focus();
      return;
    }

    inFlightRef.current = true;
    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 30_000);

    try {
      const payload = new FormData();
      payload.append('fullName', formData.fullName.trim());
      payload.append('companyName', formData.companyName.trim());
      payload.append('workEmail', formData.workEmail.trim());
      payload.append('phone', formData.phone.trim());
      payload.append('category', formData.category);
      payload.append('quantity', formData.quantity);
      payload.append('deliveryDate', formData.deliveryDate);
      payload.append('requirements', formData.requirements.trim());
      payload.append('website', formData.website);
      payload.append('formStartedAt', String(formStartedAtRef.current));
      payload.append('idempotencyKey', idemKeyRef.current);
      payload.append('source', source);

      if (selectedFile) {
        payload.append('file', selectedFile, selectedFile.name);
      }

      const response = await fetch('/api/b2b-inquiry', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: payload,
      });

      const result = (await response.json().catch(() => null)) as ApiResponsePayload | null;

      if (!response.ok || !result?.ok || !result.businessEmailAccepted || !result.referenceId) {
        if (result?.errors && Object.keys(result.errors).length > 0) {
          setErrors((prev) => ({ ...prev, ...(result.errors as FormErrors) }));
        }
        setSubmitError(
          result?.message ||
            'We could not submit your inquiry right now. Please try again or reach us directly on WhatsApp or email.'
        );
        return;
      }

      const snapshotBase = {
        referenceId: result.referenceId,
        fullName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        workEmail: formData.workEmail.trim(),
        phone: formData.phone.trim(),
        category: formData.category,
        quantity: formData.quantity,
        deliveryDate: formData.deliveryDate,
        requirements: formData.requirements.trim(),
        fileName: result.fileReceived ? selectedFile?.name : undefined,
        fileReceived: Boolean(result.fileReceived),
        fileAttachedToEmail: Boolean(result.fileAttachedToEmail),
        confirmationEmailAccepted: Boolean(result.confirmationEmailAccepted),
      };

      setSubmittedData({
        ...snapshotBase,
        whatsappUrl: buildB2BWhatsAppUrl(snapshotBase),
      });
    } catch (err) {
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      setSubmitError(
        isTimeout
          ? 'The submission timed out. Please check your connection and try again, or contact us directly via WhatsApp or email.'
          : 'A network error occurred while submitting your inquiry. Please check your connection and try again, or contact us directly via WhatsApp or email.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setSelectedFile(null);
    setErrors({});
    setTouched({});
    setSubmitError('');
    setSubmittedData(null);
    formStartedAtRef.current = Date.now();
    idemKeyRef.current = makeIdempotencyKey();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const fallbackPayload = {
    fullName: formData.fullName,
    companyName: formData.companyName,
    workEmail: formData.workEmail,
    phone: formData.phone,
    category: formData.category,
    quantity: formData.quantity,
    deliveryDate: formData.deliveryDate,
    requirements: formData.requirements,
    fileName: selectedFile?.name,
  };

  const directFallbackMailto = buildMailtoUrl(
    BUSINESS_EMAIL_ADDRESS,
    `B2B Inquiry${formData.companyName.trim() ? ` | ${formData.companyName.trim()}` : ''}`,
    buildB2BWhatsAppFallbackMessage(fallbackPayload)
  );

  const directFallbackWhatsApp = buildB2BWhatsAppFallbackUrl(fallbackPayload);

  return (
    <section
      className={`section section-soft inquiry-section${
        variant === 'contact' ? ' inquiry-section--contact' : ''
      }`}
      id={sectionId}
    >
      <div className="container">
        <div className="inquiry-grid">
          <div className="inquiry-context">
            <span className="eyebrow">{eyebrowText}</span>
            <h2 className="section-title">{headingText}</h2>
            <p className="inquiry-supporting-text">{supportingText}</p>

            <div className="inquiry-trust-list">
              <div className="inquiry-trust-item">
                <div className="inquiry-trust-icon">
                  <Check size={16} />
                </div>
                <div>
                  <strong>Custom Manufacturing</strong>
                  <span>Engineered to your brand&apos;s specifications</span>
                </div>
              </div>
              <div className="inquiry-trust-item">
                <div className="inquiry-trust-icon">
                  <Check size={16} />
                </div>
                <div>
                  <strong>Bulk Order Inquiries</strong>
                  <span>Volume manufacturing rates for registered businesses</span>
                </div>
              </div>
              <div className="inquiry-trust-item">
                <div className="inquiry-trust-icon">
                  <Check size={16} />
                </div>
                <div>
                  <strong>Personalized Solutions</strong>
                  <span>Laser engraving, acrylic bending, luxury box inserts</span>
                </div>
              </div>
            </div>

            <div className="inquiry-showcase-card card-premium">
              <img
                src={asideImageSrc}
                alt={asideImageAlt}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="inquiry-showcase-img"
              />
              <div className="inquiry-showcase-overlay">
                <Shield size={16} className="inquiry-shield-icon" />
                <span>{asideCaption}</span>
              </div>
            </div>
          </div>

          <div className="inquiry-form-card card-premium">
            {submittedData ? (
              <div
                ref={successViewRef}
                className="inquiry-success-view"
                role="status"
                aria-live="polite"
              >
                <div className="inquiry-success-icon-wrap">
                  <CheckCircle2 size={48} className="inquiry-success-icon" />
                </div>
                <h3 className="inquiry-success-title">Inquiry Submitted Successfully</h3>
                <p className="inquiry-success-desc">
                  Your inquiry has been received by Inkspyra Industries. Thank you,{' '}
                  <strong>{submittedData.fullName}</strong> ({submittedData.companyName}).
                </p>

                <div className="inquiry-ticket-box">
                  <span className="ticket-label">Your Reference Number</span>
                  <span className="ticket-number">{submittedData.referenceId}</span>
                  <p className="ticket-note">
                    {submittedData.category} &middot; {submittedData.quantity}
                  </p>
                </div>

                <div className="inquiry-next-steps">
                  <p>
                    <strong>What happens next:</strong>
                  </p>
                  <ul>
                    <li>
                      Your inquiry details have been forwarded to{' '}
                      <strong>{BUSINESS_EMAIL_ADDRESS}</strong>.
                    </li>
                    <li>
                      {submittedData.confirmationEmailAccepted
                        ? `A confirmation email has been queued for ${submittedData.workEmail}.`
                        : `Our team will review your brief and reply to ${submittedData.workEmail}.`}
                    </li>
                    {submittedData.fileName && submittedData.fileReceived && (
                      <li>
                        Uploaded file <strong>{submittedData.fileName}</strong> was{' '}
                        {submittedData.fileAttachedToEmail
                          ? 'attached to your inquiry email.'
                          : 'received with your inquiry.'}
                      </li>
                    )}
                    <li>
                      Optional: Tap <strong>Continue to WhatsApp</strong> below to open a pre-filled message for{' '}
                      <strong>{BUSINESS_WHATSAPP_NUMBER_DISPLAY}</strong> — press Send in WhatsApp to start a fast chat.
                    </li>
                  </ul>
                </div>

                <div className="inquiry-success-actions">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn inquiry-whatsapp-cta"
                    id="continue-to-whatsapp-btn"
                  >
                    <MessageCircle size={17} />
                    <span>Continue to WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn btn-secondary inquiry-return-btn"
                  >
                    <RefreshCw size={15} />
                    <span>Return to Website</span>
                  </button>
                </div>

                <p className="inquiry-whatsapp-note">
                  Opening WhatsApp does not send a message automatically. You can review your details and press Send directly inside WhatsApp.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="inquiry-form" id="b2b-inquiry-form">
                <div className="form-header">
                  <h3 className="form-title">Submit Your B2B Inquiry</h3>
                  <p className="form-subtitle">Complete the details below for a prompt quotation.</p>
                </div>

                <div className="form-honeypot-field" aria-hidden="true">
                  <label htmlFor="inquiry-website">Website</label>
                  <input
                    type="text"
                    id="inquiry-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                {submitError && (
                  <div className="form-submit-error-banner" role="alert">
                    <AlertCircle size={18} className="form-submit-error-icon" />
                    <div className="form-submit-error-body">
                      <p>{submitError}</p>
                      <div className="form-submit-error-links">
                        <a
                          href={directFallbackWhatsApp}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle size={14} /> WhatsApp {BUSINESS_WHATSAPP_NUMBER_DISPLAY}
                        </a>
                        <a href={directFallbackMailto}>
                          <Mail size={14} /> Email {BUSINESS_EMAIL_ADDRESS}
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="inquiry-fullName" className="form-label">
                      Full Name <span className="required-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="inquiry-fullName"
                      name="fullName"
                      maxLength={120}
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Vikram Mehta"
                      className={`form-input ${touched.fullName && errors.fullName ? 'form-input-error' : ''}`}
                      aria-invalid={Boolean(touched.fullName && errors.fullName)}
                      aria-describedby={touched.fullName && errors.fullName ? 'inquiry-fullName-err' : undefined}
                      required
                      disabled={isSubmitting}
                    />
                    {touched.fullName && errors.fullName && (
                      <span id="inquiry-fullName-err" className="form-error-msg">
                        <AlertCircle size={13} /> {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-companyName" className="form-label">
                      Company / Brand Name <span className="required-star">*</span>
                    </label>
                    <input
                      type="text"
                      id="inquiry-companyName"
                      name="companyName"
                      maxLength={160}
                      autoComplete="organization"
                      value={formData.companyName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Elegance Events Pvt Ltd"
                      className={`form-input ${touched.companyName && errors.companyName ? 'form-input-error' : ''}`}
                      aria-invalid={Boolean(touched.companyName && errors.companyName)}
                      aria-describedby={touched.companyName && errors.companyName ? 'inquiry-companyName-err' : undefined}
                      required
                      disabled={isSubmitting}
                    />
                    {touched.companyName && errors.companyName && (
                      <span id="inquiry-companyName-err" className="form-error-msg">
                        <AlertCircle size={13} /> {errors.companyName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="inquiry-workEmail" className="form-label">
                      Work Email <span className="required-star">*</span>
                    </label>
                    <input
                      type="email"
                      id="inquiry-workEmail"
                      name="workEmail"
                      maxLength={254}
                      autoComplete="email"
                      value={formData.workEmail}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="vikram@company.com"
                      className={`form-input ${touched.workEmail && errors.workEmail ? 'form-input-error' : ''}`}
                      aria-invalid={Boolean(touched.workEmail && errors.workEmail)}
                      aria-describedby={touched.workEmail && errors.workEmail ? 'inquiry-workEmail-err' : undefined}
                      required
                      disabled={isSubmitting}
                    />
                    {touched.workEmail && errors.workEmail && (
                      <span id="inquiry-workEmail-err" className="form-error-msg">
                        <AlertCircle size={13} /> {errors.workEmail}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-phone" className="form-label">
                      Phone / WhatsApp Number <span className="required-star">*</span>
                    </label>
                    <input
                      type="tel"
                      id="inquiry-phone"
                      name="phone"
                      maxLength={24}
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+91 98765 43210"
                      className={`form-input ${touched.phone && errors.phone ? 'form-input-error' : ''}`}
                      aria-invalid={Boolean(touched.phone && errors.phone)}
                      aria-describedby={touched.phone && errors.phone ? 'inquiry-phone-err' : undefined}
                      required
                      disabled={isSubmitting}
                    />
                    {touched.phone && errors.phone && (
                      <span id="inquiry-phone-err" className="form-error-msg">
                        <AlertCircle size={13} /> {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="inquiry-category" className="form-label">
                      Product Category <span className="required-star">*</span>
                    </label>
                    <select
                      id="inquiry-category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`form-select ${touched.category && errors.category ? 'form-input-error' : ''}`}
                      aria-invalid={Boolean(touched.category && errors.category)}
                      aria-describedby={touched.category && errors.category ? 'inquiry-category-err' : undefined}
                      required
                      disabled={isSubmitting}
                    >
                      <option value="">Select Category</option>
                      {formData.category && !STANDARD_CATEGORIES.includes(formData.category) && (
                        <option value={formData.category}>{formData.category}</option>
                      )}
                      {STANDARD_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    {touched.category && errors.category && (
                      <span id="inquiry-category-err" className="form-error-msg">
                        <AlertCircle size={13} /> {errors.category}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-quantity" className="form-label">
                      Estimated Quantity <span className="required-star">*</span>
                    </label>
                    <select
                      id="inquiry-quantity"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`form-select ${touched.quantity && errors.quantity ? 'form-input-error' : ''}`}
                      aria-invalid={Boolean(touched.quantity && errors.quantity)}
                      aria-describedby={touched.quantity && errors.quantity ? 'inquiry-quantity-err' : undefined}
                      required
                      disabled={isSubmitting}
                    >
                      <option value="">Select Quantity Range</option>
                      <option value="50–100 units">50–100 units</option>
                      <option value="101–500 units">101–500 units</option>
                      <option value="501–1,000 units">501–1,000 units</option>
                      <option value="1,000+ units">1,000+ units</option>
                      <option value="Not decided yet">Not decided yet</option>
                    </select>
                    {touched.quantity && errors.quantity && (
                      <span id="inquiry-quantity-err" className="form-error-msg">
                        <AlertCircle size={13} /> {errors.quantity}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="inquiry-deliveryDate" className="form-label">
                    Required Delivery Date <span className="form-label-optional">(Optional)</span>
                  </label>
                  <input
                    type="date"
                    id="inquiry-deliveryDate"
                    name="deliveryDate"
                    min={minDeliveryDate || undefined}
                    value={formData.deliveryDate}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`form-input ${touched.deliveryDate && errors.deliveryDate ? 'form-input-error' : ''}`}
                    aria-invalid={Boolean(touched.deliveryDate && errors.deliveryDate)}
                    aria-describedby={touched.deliveryDate && errors.deliveryDate ? 'inquiry-deliveryDate-err' : undefined}
                    disabled={isSubmitting}
                  />
                  {touched.deliveryDate && errors.deliveryDate && (
                    <span id="inquiry-deliveryDate-err" className="form-error-msg">
                      <AlertCircle size={13} /> {errors.deliveryDate}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="inquiry-requirements" className="form-label">
                    Customization Requirements &amp; Project Details
                  </label>
                  <textarea
                    id="inquiry-requirements"
                    name="requirements"
                    rows={3}
                    maxLength={4000}
                    value={formData.requirements}
                    onChange={handleChange}
                    placeholder="Describe dimensions, branding details, box compartments, material preference, or special packaging needs..."
                    className="form-textarea"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="inquiry-file" className="form-label">
                    Artwork or Reference File <span className="form-label-optional">(Optional, Max 8 MB)</span>
                  </label>
                  <div className="file-upload-box">
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="inquiry-file"
                      onChange={handleFileUpload}
                      accept={ALLOWED_INQUIRY_FILE_ACCEPT}
                      className="file-input-sr"
                      aria-invalid={Boolean(errors.file)}
                      aria-describedby={errors.file ? 'inquiry-file-err' : undefined}
                      disabled={isSubmitting}
                    />
                    <div className={`file-upload-label ${errors.file ? 'form-input-error' : ''}`}>
                      <label htmlFor="inquiry-file" className="file-upload-trigger">
                        <UploadCloud size={20} className="file-upload-icon" />
                        <div>
                          {selectedFile ? (
                            <span className="file-selected-name">
                              {selectedFile.name}{' '}
                              <span className="file-selected-size">
                                ({formatFileSize(selectedFile.size)})
                              </span>
                            </span>
                          ) : (
                            <span>
                              Upload file (PDF, PNG, JPG, JPEG, WEBP, DOC, DOCX, AI, CDR, DXF — no SVG)
                            </span>
                          )}
                        </div>
                      </label>
                      {(selectedFile || errors.file) && !isSubmitting && (
                        <button
                          type="button"
                          onClick={clearSelectedFile}
                          className="file-remove-btn"
                          aria-label={selectedFile ? 'Remove selected file' : 'Clear file error'}
                        >
                          <X size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                  {errors.file && (
                    <span id="inquiry-file-err" className="form-error-msg">
                      <AlertCircle size={13} /> {errors.file}
                    </span>
                  )}
                </div>

                <div className="form-action-row">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary form-submit-btn"
                    id="submit-b2b-inquiry-btn"
                  >
                    {isSubmitting ? (
                      <span>Sending Inquiry...</span>
                    ) : (
                      <>
                        <span>Request My B2B Quote</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>

                <p className="form-privacy-notice">
                  Your information is kept strictly confidential and used solely for fulfilling your quotation request. No spam.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

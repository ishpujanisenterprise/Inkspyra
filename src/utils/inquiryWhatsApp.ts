export interface B2BInquiryWhatsAppData {
  referenceId: string;
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  category: string;
  quantity: string;
  deliveryDate?: string;
  requirements?: string;
  fileName?: string;
  fileReceived?: boolean;
}

export const BUSINESS_WHATSAPP_NUMBER_DISPLAY = '+91 9058885998';
export const BUSINESS_WHATSAPP_DIGITS = '919058885998';
export const BUSINESS_EMAIL_ADDRESS = 'dev@inkspyra.in';

export const ALLOWED_INQUIRY_FILE_EXTENSIONS = [
  '.pdf',
  '.ai',
  '.cdr',
  '.dxf',
  '.png',
  '.jpg',
  '.jpeg',
  '.svg',
] as const;

export const MAX_INQUIRY_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const MAX_WHATSAPP_REQUIREMENTS_LENGTH = 1500;

function trimForWhatsApp(text: string): string {
  const cleaned = text.trim();
  if (cleaned.length <= MAX_WHATSAPP_REQUIREMENTS_LENGTH) return cleaned;
  return cleaned.slice(0, MAX_WHATSAPP_REQUIREMENTS_LENGTH).trimEnd() + '... (truncated)';
}

export function buildB2BWhatsAppMessage(data: B2BInquiryWhatsAppData): string {
  const deliveryLine = data.deliveryDate?.trim()
    ? data.deliveryDate.trim()
    : 'Not Provided';
  const requirementsBlock = data.requirements?.trim()
    ? trimForWhatsApp(data.requirements)
    : 'Not Provided';

  const lines: string[] = [
    'Hello Inkspyra Industries Team,',
    '',
    'I have successfully submitted a B2B inquiry through your website.',
    '',
    `Inquiry Reference: ${data.referenceId.trim()}`,
    '',
    'Customer Details',
    `Name: ${data.fullName.trim()}`,
    `Company: ${data.companyName.trim()}`,
    `Email: ${data.workEmail.trim()}`,
    `Phone: ${data.phone.trim()}`,
    '',
    'Project Requirements',
    `Product Category: ${data.category.trim()}`,
    `Required Quantity: ${data.quantity.trim()}`,
    `Expected Delivery: ${deliveryLine}`,
  ];

  if (data.fileName?.trim()) {
    lines.push(
      `Artwork / Reference File: ${data.fileName.trim()}${
        data.fileReceived ? ' (included with email submission)' : ''
      }`
    );
  }

  lines.push(
    '',
    'Additional Requirements:',
    requirementsBlock,
    '',
    'I would like to discuss my project requirements and receive further information.',
    '',
    'Thank you.'
  );

  return lines.join('\n');
}

export function buildB2BWhatsAppFallbackMessage(
  data: Omit<B2BInquiryWhatsAppData, 'referenceId'>
): string {
  const deliveryLine = data.deliveryDate?.trim()
    ? data.deliveryDate.trim()
    : 'Not Provided';
  const requirementsBlock = data.requirements?.trim()
    ? trimForWhatsApp(data.requirements)
    : 'Not Provided';

  const lines: string[] = [
    'Hello Inkspyra Industries Team,',
    '',
    'I am reaching out regarding a B2B inquiry (automated email submission was unavailable on the website).',
    '',
    'Customer Details',
    `Name: ${data.fullName.trim() || 'Not Provided'}`,
    `Company: ${data.companyName.trim() || 'Not Provided'}`,
    `Email: ${data.workEmail.trim() || 'Not Provided'}`,
    `Phone: ${data.phone.trim() || 'Not Provided'}`,
    '',
    'Project Requirements',
    `Product Category: ${data.category.trim() || 'Not Provided'}`,
    `Required Quantity: ${data.quantity.trim() || 'Not Provided'}`,
    `Expected Delivery: ${deliveryLine}`,
  ];

  if (data.fileName?.trim()) {
    lines.push(`Reference File (please attach in WhatsApp): ${data.fileName.trim()}`);
  }

  lines.push(
    '',
    'Additional Requirements:',
    requirementsBlock,
    '',
    'Thank you.'
  );

  return lines.join('\n');
}

export function buildB2BWhatsAppUrl(data: B2BInquiryWhatsAppData): string {
  const message = buildB2BWhatsAppMessage(data);
  return `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function buildB2BWhatsAppFallbackUrl(
  data: Omit<B2BInquiryWhatsAppData, 'referenceId'>
): string {
  const message = buildB2BWhatsAppFallbackMessage(data);
  return `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function isAllowedInquiryFileName(fileName: string): boolean {
  const lower = fileName.trim().toLowerCase();
  return ALLOWED_INQUIRY_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

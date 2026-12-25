import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_WEBSITE_URL,
  BUSINESS_WHATSAPP_DIGITS,
} from './businessConstants';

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

export interface ProductWhatsAppParams {
  productName: string;
  categoryName: string;
  productUrl?: string;
  customization?: string;
}

export const BUSINESS_WHATSAPP_NUMBER_DISPLAY = BUSINESS_PHONE_DISPLAY;
export const BUSINESS_WHATSAPP_DIGITS_VALUE = BUSINESS_WHATSAPP_DIGITS;
export { BUSINESS_WHATSAPP_DIGITS };
export const BUSINESS_EMAIL_ADDRESS = BUSINESS_EMAIL;

/**
 * SVG / SVGZ uploads are completely prohibited for security reasons.
 * Maximum upload size is 8 MB so inline email attachments (~10.67 MB base64)
 * stay safely within Cloudflare Workers 128 MB isolate RAM and Resend/SMTP limits.
 */
export const ALLOWED_INQUIRY_FILE_EXTENSIONS = [
  '.pdf',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.doc',
  '.docx',
  '.ai',
  '.cdr',
  '.dxf',
] as const;

export const ALLOWED_INQUIRY_FILE_ACCEPT = [
  ...ALLOWED_INQUIRY_FILE_EXTENSIONS,
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
].join(',');

export const MAX_INQUIRY_FILE_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB

const MAX_WHATSAPP_REQUIREMENTS_LENGTH = 900;
const MAX_ENCODED_WHATSAPP_URL_LENGTH = 3600;
const MAX_MAILTO_BODY_LENGTH = 1200;

const BLOCKED_DOUBLE_EXTENSIONS = [
  '.svg',
  '.svgz',
  '.html',
  '.htm',
  '.xhtml',
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.php',
  '.exe',
  '.dll',
  '.bat',
  '.cmd',
  '.sh',
  '.ps1',
  '.vbs',
  '.scr',
  '.com',
  '.msi',
  '.jar',
  '.zip',
  '.xml',
];

function trimText(text: string, maxLen: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen).trimEnd() + '... (truncated)';
}

function buildSafeWhatsAppUrl(message: string): string {
  const base = `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=`;
  const encoded = encodeURIComponent(message);
  if (base.length + encoded.length <= MAX_ENCODED_WHATSAPP_URL_LENGTH) {
    return base + encoded;
  }

  // Binary-search safe Unicode code-point truncation so non-ASCII/emoji never split
  const chars = Array.from(message);
  let lo = 0;
  let hi = chars.length;
  let best = '';
  const suffix = encodeURIComponent('\n... (truncated)');
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const candidate = encodeURIComponent(chars.slice(0, mid).join(''));
    if (base.length + candidate.length + suffix.length <= MAX_ENCODED_WHATSAPP_URL_LENGTH) {
      best = candidate + suffix;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return base + best;
}

export function buildMailtoUrl(email: string, subject: string, body: string): string {
  const safeSubject = trimText(subject, 160);
  const safeBody = trimText(body, MAX_MAILTO_BODY_LENGTH);
  return `mailto:${email}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
}

export function buildProductWhatsAppMessage(params: ProductWhatsAppParams): string {
  const lines: string[] = [
    'Hello Inkspyra Team,',
    'I am interested in the following product:',
    `Product: ${params.productName.trim()}`,
    `Category: ${params.categoryName.trim()}`,
  ];

  const resolvedUrl =
    params.productUrl?.trim() ||
    (typeof window !== 'undefined' && window.location?.href
      ? window.location.href
      : BUSINESS_WEBSITE_URL);

  if (resolvedUrl) {
    lines.push(`Product Link: ${resolvedUrl}`);
  }

  if (params.customization?.trim()) {
    lines.push(`Customisation / Notes: ${trimText(params.customization, 400)}`);
  }

  lines.push(
    'I would like to know more about pricing, customisation options, and bulk order availability.',
    'Please share the details.'
  );

  return lines.join('\n');
}

export function buildProductWhatsAppUrl(params: ProductWhatsAppParams): string {
  return buildSafeWhatsAppUrl(buildProductWhatsAppMessage(params));
}

export function buildB2BWhatsAppMessage(data: B2BInquiryWhatsAppData): string {
  const deliveryLine = data.deliveryDate?.trim()
    ? data.deliveryDate.trim()
    : 'Not Provided';
  const requirementsBlock = data.requirements?.trim()
    ? trimText(data.requirements, MAX_WHATSAPP_REQUIREMENTS_LENGTH)
    : 'Not Provided';

  const lines: string[] = [
    'Hello Inkspyra Industries Team,',
    '',
    'I have successfully submitted a B2B inquiry through your website.',
    '',
    `Inquiry Reference: ${trimText(data.referenceId, 60)}`,
    '',
    'Customer Details',
    `Name: ${trimText(data.fullName, 120)}`,
    `Company: ${trimText(data.companyName, 160)}`,
    `Email: ${trimText(data.workEmail, 254)}`,
    `Phone: ${trimText(data.phone, 24)}`,
    '',
    'Project Requirements',
    `Product Category: ${trimText(data.category, 120)}`,
    `Required Quantity: ${trimText(data.quantity, 80)}`,
    `Expected Delivery: ${deliveryLine}`,
  ];

  if (data.fileName?.trim()) {
    lines.push(
      `Artwork / Reference File: ${trimText(data.fileName, 120)}${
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
    ? trimText(data.requirements, MAX_WHATSAPP_REQUIREMENTS_LENGTH)
    : 'Not Provided';

  const lines: string[] = [
    'Hello Inkspyra Industries Team,',
    '',
    'I am reaching out regarding a B2B inquiry (automated email submission was unavailable on the website).',
    '',
    'Customer Details',
    `Name: ${trimText(data.fullName || 'Not Provided', 120)}`,
    `Company: ${trimText(data.companyName || 'Not Provided', 160)}`,
    `Email: ${trimText(data.workEmail || 'Not Provided', 254)}`,
    `Phone: ${trimText(data.phone || 'Not Provided', 24)}`,
    '',
    'Project Requirements',
    `Product Category: ${trimText(data.category || 'Not Provided', 120)}`,
    `Required Quantity: ${trimText(data.quantity || 'Not Provided', 80)}`,
    `Expected Delivery: ${deliveryLine}`,
  ];

  if (data.fileName?.trim()) {
    lines.push(`Reference File (please attach in WhatsApp): ${trimText(data.fileName, 120)}`);
  }

  lines.push('', 'Additional Requirements:', requirementsBlock, '', 'Thank you.');

  return lines.join('\n');
}

export function buildB2BWhatsAppUrl(data: B2BInquiryWhatsAppData): string {
  return buildSafeWhatsAppUrl(buildB2BWhatsAppMessage(data));
}

export function buildB2BWhatsAppFallbackUrl(
  data: Omit<B2BInquiryWhatsAppData, 'referenceId'>
): string {
  return buildSafeWhatsAppUrl(buildB2BWhatsAppFallbackMessage(data));
}

export function isSvgLikeFileName(fileName: string): boolean {
  const lower = fileName.trim().toLowerCase();
  return lower.endsWith('.svg') || lower.endsWith('.svgz') || lower.includes('.svg.');
}

export function hasBlockedDoubleExtension(fileName: string): boolean {
  const base = fileName.trim().split(/[\\/]/).pop()?.toLowerCase() || '';
  const parts = base.split('.');
  if (parts.length <= 2) return false;
  // Check any inner extension segment before the final allowed extension
  for (let i = 1; i < parts.length - 1; i++) {
    const ext = '.' + parts[i];
    if (BLOCKED_DOUBLE_EXTENSIONS.includes(ext)) return true;
  }
  return false;
}

export function isAllowedInquiryFileName(fileName: string): boolean {
  const base = fileName.trim().split(/[\\/]/).pop() || '';
  if (!base || base.startsWith('.') || base.includes('..')) return false;
  const lower = base.toLowerCase();
  if (isSvgLikeFileName(lower) || hasBlockedDoubleExtension(lower)) return false;
  return ALLOWED_INQUIRY_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

/**
 * Lightweight client-side SVG/HTML sniff before sending file over the wire.
 * The server always performs authoritative magic-byte verification independently.
 */
export async function containsForbiddenSvgOrHtmlPrefix(file: File): Promise<boolean> {
  try {
    const slice = file.slice(0, Math.min(file.size, 4096));
    const bytes = new Uint8Array(await slice.arrayBuffer());
    const text = new TextDecoder('utf-8', { fatal: false }).decode(bytes).toLowerCase();
    return (
      /<svg[\s>/]/.test(text) ||
      /<!doctype\s+html/.test(text) ||
      /<html[\s>/]/.test(text) ||
      /<script[\s>/]/.test(text) ||
      /xmlns\s*=\s*["']http:\/\/www\.w3\.org\/2000\/svg["']/.test(text)
    );
  } catch {
    return false;
  }
}

export function isValidCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [yStr, mStr, dStr] = value.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  if (y < 2020 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function isTodayOrFutureDate(value: string): boolean {
  if (!isValidCalendarDate(value)) return false;
  const todayIst = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  return value >= todayIst;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

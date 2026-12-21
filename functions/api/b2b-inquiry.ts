/**
 * Cloudflare Pages Function: POST /api/b2b-inquiry
 *
 * Secure server-side handler for Inkspyra Industries B2B inquiries.
 * - Validates fields, formats, honeypot, rate limit, and optional file uploads.
 * - Generates a collision-resistant server reference ID (INK-YYYYMMDD-XXXXXX).
 * - Sends business notification email to BUSINESS_INQUIRY_EMAIL (default: dev@inkspyra.in)
 *   via Resend REST API with Reply-To set to the customer's workEmail.
 * - Sends customer confirmation email after business email acceptance.
 * - Optionally stores uploaded file privately in R2 (INQUIRY_FILES_BUCKET binding)
 *   and attaches file bytes directly to the business email (up to 10 MB).
 * - Optionally persists inquiry metadata in D1 (INQUIRY_DB binding).
 *
 * Zero secrets are hardcoded or exposed to the browser.
 */

interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | Uint8Array | string,
    options?: {
      httpMetadata?: { contentType?: string; contentDisposition?: string };
      customMetadata?: Record<string, string>;
    }
  ): Promise<unknown>;
}

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<unknown>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface B2BInquiryEnv {
  RESEND_API_KEY?: string;
  EMAIL_FROM?: string;
  BUSINESS_INQUIRY_EMAIL?: string;
  ALLOWED_ORIGIN?: string;
  INQUIRY_FILES_BUCKET?: R2BucketLike;
  INQUIRY_DB?: D1DatabaseLike;
}

interface PagesFunctionContext {
  request: Request;
  env: B2BInquiryEnv;
}

interface ValidatedInquiry {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  category: string;
  quantity: string;
  deliveryDate: string;
  requirements: string;
  source: string;
}

interface UploadedFileData {
  originalName: string;
  safeName: string;
  contentType: string;
  size: number;
  bytes: Uint8Array;
}

const DEFAULT_BUSINESS_EMAIL = 'dev@inkspyra.in';
const DEFAULT_BUSINESS_WHATSAPP = '+91 9058885998';
const DEFAULT_WEBSITE_URL = 'https://inkspyra.in';
const RESEND_API_URL = 'https://api.resend.com/emails';
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_EXTENSIONS = [
  '.pdf',
  '.ai',
  '.cdr',
  '.dxf',
  '.png',
  '.jpg',
  '.jpeg',
  '.svg',
];

const BLOCKED_CONTENT_TYPES = new Set([
  'text/html',
  'application/xhtml+xml',
  'application/javascript',
  'text/javascript',
  'application/x-msdownload',
  'application/x-sh',
  'application/x-php',
]);

// Best-effort per-isolate rate limiter (use Cloudflare WAF Rate Limiting for global enforcement)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRateBuckets = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:'"]+@[^\s@<>()[\]\\,;:'"]+\.[^\s@<>()[\]\\,;:'"]{2,}$/;
const PHONE_CHARS_REGEX = /^[\d\s+\-()]{7,18}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function stripControlChars(input: string): string {
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
}

function sanitizeSingleLine(input: string, maxLength: number): string {
  return stripControlChars(input).replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiline(input: string, maxLength: number): string {
  return stripControlChars(input).replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFileName(rawName: string): string {
  const base = rawName.split(/[\\/]/).pop() || 'attachment';
  const cleaned = stripControlChars(base)
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/^\.+/, '');
  return (cleaned || 'attachment').slice(0, 120);
}

function hasAllowedExtension(fileName: string): boolean {
  const lower = fileName.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function generateReferenceId(now: Date): string {
  const istParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const year = istParts.find((p) => p.type === 'year')?.value || String(now.getUTCFullYear());
  const month = istParts.find((p) => p.type === 'month')?.value || String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = istParts.find((p) => p.type === 'day')?.value || String(now.getUTCDate()).padStart(2, '0');

  const randBytes = new Uint8Array(3);
  crypto.getRandomValues(randBytes);
  const suffix = Array.from(randBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

  return `INK-${year}${month}${day}-${suffix}`;
}

function formatSubmissionDateIST(now: Date): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
      hour12: true,
    }).format(now) + ' IST'
  );
}

function uint8ToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function checkRateLimit(clientKey: string, nowMs: number): boolean {
  const windowStart = nowMs - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRateBuckets.get(clientKey) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRateBuckets.set(clientKey, recent);
    return false;
  }

  recent.push(nowMs);
  ipRateBuckets.set(clientKey, recent);

  // Prevent unbounded map growth inside long-lived isolates
  if (ipRateBuckets.size > 500) {
    for (const [key, timestamps] of ipRateBuckets.entries()) {
      const alive = timestamps.filter((ts) => ts > windowStart);
      if (alive.length === 0) {
        ipRateBuckets.delete(key);
      } else {
        ipRateBuckets.set(key, alive);
      }
    }
  }

  return true;
}

function validateInquiryFields(raw: Record<string, string>): {
  errors: Record<string, string>;
  data?: ValidatedInquiry;
} {
  const errors: Record<string, string> = {};

  const fullName = sanitizeSingleLine(raw.fullName || '', 120);
  const companyName = sanitizeSingleLine(raw.companyName || '', 160);
  const workEmail = sanitizeSingleLine(raw.workEmail || '', 254).toLowerCase();
  const phone = sanitizeSingleLine(raw.phone || '', 24);
  const category = sanitizeSingleLine(raw.category || '', 120);
  const quantity = sanitizeSingleLine(raw.quantity || '', 80);
  const deliveryDate = sanitizeSingleLine(raw.deliveryDate || '', 20);
  const requirements = sanitizeMultiline(raw.requirements || '', 4000);
  const source = sanitizeSingleLine(raw.source || 'homepage-b2b-form', 60);

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!companyName || companyName.length < 2) {
    errors.companyName = 'Please enter your company or brand name.';
  }
  if (!workEmail || !EMAIL_REGEX.test(workEmail)) {
    errors.workEmail = 'Please enter a valid work email address.';
  }
  const digitsCount = phone.replace(/\D/g, '').length;
  if (!phone || !PHONE_CHARS_REGEX.test(phone) || digitsCount < 7 || digitsCount > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!category) {
    errors.category = 'Please select a product category.';
  }
  if (!quantity) {
    errors.quantity = 'Please select an estimated quantity.';
  }
  if (deliveryDate && !DATE_REGEX.test(deliveryDate)) {
    errors.deliveryDate = 'Please provide a valid delivery date (YYYY-MM-DD).';
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return {
    errors,
    data: {
      fullName,
      companyName,
      workEmail,
      phone,
      category,
      quantity,
      deliveryDate,
      requirements,
      source,
    },
  };
}

function buildBusinessEmailHtml(params: {
  referenceId: string;
  submittedAt: string;
  data: ValidatedInquiry;
  file?: UploadedFileData;
  fileStorageKey?: string;
  fileAttached: boolean;
}): string {
  const { referenceId, submittedAt, data, file, fileStorageKey, fileAttached } = params;

  const row = (label: string, valueHtml: string) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #EAE5DC;font-size:13px;font-weight:600;color:#475467;width:36%;vertical-align:top;">${label}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #EAE5DC;font-size:14px;color:#0F274A;vertical-align:top;word-break:break-word;">${valueHtml}</td>
    </tr>`;

  const requirementsHtml = data.requirements
    ? escapeHtml(data.requirements).replace(/\n/g, '<br />')
    : '<span style="color:#787167;">Not Provided</span>';

  const fileRowValue = file
    ? `${escapeHtml(file.originalName)} (${formatBytes(file.size)})<br />` +
      `<span style="font-size:12px;color:#475467;">` +
      `${fileAttached ? 'Attached to this email.' : 'File received.'}` +
      `${fileStorageKey ? ` Private R2 key: <code>${escapeHtml(fileStorageKey)}</code>` : ''}` +
      `</span>`
    : '<span style="color:#787167;">No file uploaded</span>';

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background-color:#F4F1EC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1B2430;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F1EC;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E5DFD5;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background-color:#0F274A;padding:26px 28px;border-bottom:3px solid #C6A46C;">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#E7D5B9;font-weight:700;">Inkspyra Industries &middot; B2B Desk</p>
              <h1 style="margin:0;font-size:22px;font-weight:600;color:#FFFFFF;line-height:1.25;">New B2B Inquiry Received</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 10px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF9F5;border:1px solid #E5DFD5;border-radius:6px;margin-bottom:20px;">
                <tr>
                  <td style="padding:14px 18px;">
                    <p style="margin:0 0 2px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#787167;font-weight:700;">Inquiry Reference Number</p>
                    <p style="margin:0;font-size:20px;font-weight:700;color:#0F274A;letter-spacing:0.04em;">${escapeHtml(referenceId)}</p>
                    <p style="margin:6px 0 0;font-size:12px;color:#667085;">Submitted on ${escapeHtml(submittedAt)} &middot; Source: ${escapeHtml(data.source)}</p>
                  </td>
                </tr>
              </table>

              <h2 style="margin:0 0 10px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#760D20;">Customer Information</h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #EAE5DC;margin-bottom:22px;">
                ${row('Full Name', escapeHtml(data.fullName))}
                ${row('Company / Brand', escapeHtml(data.companyName))}
                ${row('Work Email', `<a href="mailto:${encodeURIComponent(data.workEmail)}" style="color:#0F274A;text-decoration:underline;">${escapeHtml(data.workEmail)}</a>`)}
                ${row('Phone / WhatsApp', escapeHtml(data.phone))}
              </table>

              <h2 style="margin:0 0 10px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#760D20;">Project Specifications</h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #EAE5DC;margin-bottom:22px;">
                ${row('Product Category', escapeHtml(data.category))}
                ${row('Estimated Quantity', escapeHtml(data.quantity))}
                ${row('Expected Delivery', data.deliveryDate ? escapeHtml(data.deliveryDate) : '<span style="color:#787167;">Not Provided</span>')}
                ${row('Artwork / Reference', fileRowValue)}
              </table>

              <h2 style="margin:0 0 8px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#760D20;">Customization Requirements</h2>
              <div style="background-color:#FBF9F5;border:1px solid #EAE5DC;border-radius:6px;padding:14px 16px;font-size:14px;line-height:1.6;color:#1B2430;margin-bottom:24px;">
                ${requirementsHtml}
              </div>

              <p style="margin:0 0 18px;font-size:12px;color:#667085;line-height:1.5;">
                Tip: Click <strong>Reply</strong> in your inbox to respond directly to <strong>${escapeHtml(data.workEmail)}</strong>.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#FBF9F5;border-top:1px solid #EAE5DC;padding:16px 28px;font-size:12px;color:#787167;">
              Inkspyra Industries &middot; ${escapeHtml(DEFAULT_BUSINESS_EMAIL)} &middot; ${escapeHtml(DEFAULT_BUSINESS_WHATSAPP)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildBusinessEmailText(params: {
  referenceId: string;
  submittedAt: string;
  data: ValidatedInquiry;
  file?: UploadedFileData;
  fileStorageKey?: string;
}): string {
  const { referenceId, submittedAt, data, file, fileStorageKey } = params;
  return [
    'NEW B2B INQUIRY — INKSPYRA INDUSTRIES',
    '=====================================',
    `Reference: ${referenceId}`,
    `Submitted: ${submittedAt}`,
    `Source: ${data.source}`,
    '',
    'CUSTOMER INFORMATION',
    `Name: ${data.fullName}`,
    `Company: ${data.companyName}`,
    `Email: ${data.workEmail}`,
    `Phone / WhatsApp: ${data.phone}`,
    '',
    'PROJECT SPECIFICATIONS',
    `Category: ${data.category}`,
    `Quantity: ${data.quantity}`,
    `Expected Delivery: ${data.deliveryDate || 'Not Provided'}`,
    `Reference File: ${file ? `${file.originalName} (${formatBytes(file.size)})` : 'No file uploaded'}`,
    fileStorageKey ? `Private R2 Key: ${fileStorageKey}` : '',
    '',
    'REQUIREMENTS',
    data.requirements || 'Not Provided',
  ]
    .filter((line) => line !== '')
    .join('\n');
}

function buildCustomerConfirmationHtml(params: {
  referenceId: string;
  submittedAt: string;
  data: ValidatedInquiry;
  fileName?: string;
  businessEmail: string;
}): string {
  const { referenceId, submittedAt, data, fileName, businessEmail } = params;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background-color:#F4F1EC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1B2430;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F1EC;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E5DFD5;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background-color:#0F274A;padding:28px;border-bottom:3px solid #C6A46C;">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#E7D5B9;font-weight:700;">Inkspyra Industries</p>
              <h1 style="margin:0;font-size:22px;font-weight:600;color:#FFFFFF;line-height:1.25;">Thank You for Your B2B Inquiry</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px;">
              <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#1B2430;">Dear <strong>${escapeHtml(data.fullName)}</strong>,</p>
              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#475467;">
                Thank you for reaching out to <strong>Inkspyra Industries</strong>. Your inquiry for <strong>${escapeHtml(data.companyName)}</strong> has been received and logged for review by our production and design team.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FBF9F5;border:1px solid #E5DFD5;border-radius:6px;margin-bottom:22px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#787167;font-weight:700;">Your Reference Number</p>
                    <p style="margin:0 0 12px;font-size:20px;font-weight:700;color:#0F274A;letter-spacing:0.04em;">${escapeHtml(referenceId)}</p>
                    <p style="margin:0;font-size:13px;color:#475467;line-height:1.6;">
                      <strong>Product Category:</strong> ${escapeHtml(data.category)}<br />
                      <strong>Estimated Quantity:</strong> ${escapeHtml(data.quantity)}<br />
                      ${data.deliveryDate ? `<strong>Expected Delivery:</strong> ${escapeHtml(data.deliveryDate)}<br />` : ''}
                      ${fileName ? `<strong>Reference File:</strong> ${escapeHtml(fileName)}<br />` : ''}
                      <strong>Submitted:</strong> ${escapeHtml(submittedAt)}
                    </p>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#475467;">
                Our team will review your specifications and respond to you with recommendations and quotation details. Please quote your reference number <strong>${escapeHtml(referenceId)}</strong> in any follow-up communication.
              </p>

              <p style="margin:0 0 6px;font-size:13px;color:#0F274A;font-weight:600;">Direct Contact Details</p>
              <p style="margin:0;font-size:13px;color:#475467;line-height:1.7;">
                Email: <a href="mailto:${encodeURIComponent(businessEmail)}" style="color:#0F274A;">${escapeHtml(businessEmail)}</a><br />
                WhatsApp / Phone: ${escapeHtml(DEFAULT_BUSINESS_WHATSAPP)}<br />
                Website: <a href="${DEFAULT_WEBSITE_URL}" style="color:#0F274A;">${DEFAULT_WEBSITE_URL}</a>
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#FBF9F5;border-top:1px solid #EAE5DC;padding:16px 28px;font-size:11px;color:#787167;line-height:1.5;">
              This is an automated acknowledgement sent after your inquiry was accepted by our server. Please do not treat it as a final quotation.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildCustomerConfirmationText(params: {
  referenceId: string;
  submittedAt: string;
  data: ValidatedInquiry;
  fileName?: string;
  businessEmail: string;
}): string {
  const { referenceId, submittedAt, data, fileName, businessEmail } = params;
  return [
    `Dear ${data.fullName},`,
    '',
    `Thank you for contacting Inkspyra Industries. We have received your B2B inquiry for ${data.companyName}.`,
    '',
    `Reference Number: ${referenceId}`,
    `Product Category: ${data.category}`,
    `Estimated Quantity: ${data.quantity}`,
    data.deliveryDate ? `Expected Delivery: ${data.deliveryDate}` : '',
    fileName ? `Reference File: ${fileName}` : '',
    `Submitted: ${submittedAt}`,
    '',
    'Our team will review your requirements and get in touch with you shortly.',
    '',
    `Email: ${businessEmail}`,
    `WhatsApp / Phone: ${DEFAULT_BUSINESS_WHATSAPP}`,
    `Website: ${DEFAULT_WEBSITE_URL}`,
  ]
    .filter((line) => line !== '')
    .join('\n');
}

async function sendResendEmail(
  apiKey: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; id?: string; status: number }> {
  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    console.error(`Resend API returned HTTP ${response.status}`);
    return { ok: false, status: response.status };
  }

  try {
    const body = (await response.json()) as { id?: string };
    return { ok: true, id: body.id, status: response.status };
  } catch {
    return { ok: true, status: response.status };
  }
}

export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return jsonResponse(
      { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Only POST requests are supported.' },
      405
    );
  }

  // Optional origin check when ALLOWED_ORIGIN is explicitly configured
  const allowedOrigin = (env.ALLOWED_ORIGIN || '').trim();
  const requestOrigin = request.headers.get('Origin') || '';
  if (allowedOrigin && requestOrigin && requestOrigin !== allowedOrigin) {
    return jsonResponse(
      { ok: false, code: 'FORBIDDEN_ORIGIN', message: 'Request origin is not permitted.' },
      403
    );
  }

  // Fail safely if required email delivery credentials are not configured
  const resendApiKey = (env.RESEND_API_KEY || '').trim();
  const emailFrom = (env.EMAIL_FROM || '').trim();
  const businessEmail = (env.BUSINESS_INQUIRY_EMAIL || DEFAULT_BUSINESS_EMAIL).trim();

  if (!resendApiKey || !emailFrom) {
    return jsonResponse(
      {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message:
          'Automated email delivery is not configured on this server yet. Please contact us directly on WhatsApp (+91 9058885998) or email dev@inkspyra.in.',
      },
      503
    );
  }

  // Best-effort rate limit per client IP
  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  if (!checkRateLimit(clientIp, Date.now())) {
    return jsonResponse(
      {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      },
      429
    );
  }

  // Parse multipart/form-data (preferred, supports file uploads) or application/json
  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  const rawFields: Record<string, string> = {};
  let uploadedFile: UploadedFileData | undefined;

  try {
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();

      for (const [key, value] of formData.entries()) {
        if (typeof value === 'string') {
          rawFields[key] = value;
        } else if (key === 'file' && value && typeof value.arrayBuffer === 'function' && value.size > 0) {
          const originalName = sanitizeSingleLine(value.name || 'attachment', 180);
          if (!hasAllowedExtension(originalName)) {
            return jsonResponse(
              {
                ok: false,
                code: 'INVALID_FILE_TYPE',
                message:
                  'Unsupported file type. Please upload PDF, AI, CDR, DXF, PNG, JPG, JPEG, or SVG files.',
              },
              400
            );
          }

          if (value.size > MAX_FILE_SIZE_BYTES) {
            return jsonResponse(
              {
                ok: false,
                code: 'FILE_TOO_LARGE',
                message: 'Uploaded file exceeds the 10 MB limit.',
              },
              400
            );
          }

          const declaredMime = (value.type || 'application/octet-stream').toLowerCase().trim();
          if (BLOCKED_CONTENT_TYPES.has(declaredMime)) {
            return jsonResponse(
              {
                ok: false,
                code: 'INVALID_FILE_TYPE',
                message: 'The selected file type is not permitted.',
              },
              400
            );
          }

          const arrayBuffer = await value.arrayBuffer();
          if (arrayBuffer.byteLength === 0 || arrayBuffer.byteLength > MAX_FILE_SIZE_BYTES) {
            return jsonResponse(
              {
                ok: false,
                code: 'INVALID_FILE',
                message: 'Uploaded file is empty or exceeds the 10 MB limit.',
              },
              400
            );
          }

          uploadedFile = {
            originalName,
            safeName: sanitizeFileName(originalName),
            contentType: declaredMime,
            size: arrayBuffer.byteLength,
            bytes: new Uint8Array(arrayBuffer),
          };
        }
      }
    } else if (contentType.includes('application/json')) {
      const jsonBody = (await request.json()) as Record<string, unknown>;
      for (const [key, value] of Object.entries(jsonBody || {})) {
        if (typeof value === 'string') {
          rawFields[key] = value;
        }
      }
    } else {
      return jsonResponse(
        {
          ok: false,
          code: 'UNSUPPORTED_CONTENT_TYPE',
          message: 'Please submit the form using multipart/form-data or JSON.',
        },
        415
      );
    }
  } catch {
    return jsonResponse(
      { ok: false, code: 'INVALID_PAYLOAD', message: 'Unable to read submitted form data.' },
      400
    );
  }

  // Honeypot spam check (hidden `website` field should always remain empty)
  if ((rawFields.website || '').trim().length > 0) {
    return jsonResponse(
      { ok: false, code: 'SPAM_DETECTED', message: 'Submission could not be processed.' },
      400
    );
  }

  // Server-side validation
  const { errors, data } = validateInquiryFields(rawFields);
  if (!data || Object.keys(errors).length > 0) {
    return jsonResponse(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please check the highlighted fields and try again.',
        errors,
      },
      400
    );
  }

  const now = new Date();
  const referenceId = generateReferenceId(now);
  const submittedAt = formatSubmissionDateIST(now);

  // Optional private R2 upload (never publicly exposed)
  let fileStorageKey: string | undefined;
  let fileStoredInR2 = false;
  if (uploadedFile && env.INQUIRY_FILES_BUCKET) {
    try {
      fileStorageKey = `inquiries/${referenceId}/${uploadedFile.safeName}`;
      await env.INQUIRY_FILES_BUCKET.put(fileStorageKey, uploadedFile.bytes, {
        httpMetadata: {
          contentType: uploadedFile.contentType,
          contentDisposition: `attachment; filename="${uploadedFile.safeName}"`,
        },
        customMetadata: {
          referenceId,
          originalName: uploadedFile.originalName,
        },
      });
      fileStoredInR2 = true;
    } catch {
      fileStorageKey = undefined;
      fileStoredInR2 = false;
    }
  }

  // Prepare attachment directly on the business email via Resend
  const attachments = uploadedFile
    ? [
        {
          filename: uploadedFile.safeName,
          content: uint8ToBase64(uploadedFile.bytes),
        },
      ]
    : undefined;

  const businessEmailSubject = `New B2B Inquiry | ${data.companyName} | Inkspyra Industries`;
  const businessPayload: Record<string, unknown> = {
    from: emailFrom,
    to: [businessEmail],
    reply_to: data.workEmail,
    subject: businessEmailSubject,
    html: buildBusinessEmailHtml({
      referenceId,
      submittedAt,
      data,
      file: uploadedFile,
      fileStorageKey,
      fileAttached: Boolean(attachments),
    }),
    text: buildBusinessEmailText({
      referenceId,
      submittedAt,
      data,
      file: uploadedFile,
      fileStorageKey,
    }),
  };

  if (attachments) {
    businessPayload.attachments = attachments;
  }

  // Step 1: Send business inquiry notification email
  let businessSendResult: { ok: boolean; id?: string; status: number };
  try {
    businessSendResult = await sendResendEmail(resendApiKey, businessPayload);
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: 'EMAIL_SEND_FAILED',
        message:
          'We could not deliver your inquiry right now due to a mail service error. Please try again or reach us directly on WhatsApp.',
      },
      502
    );
  }

  if (!businessSendResult.ok) {
    return jsonResponse(
      {
        ok: false,
        code: 'EMAIL_PROVIDER_REJECTED',
        message:
          'Our email service could not accept your inquiry right now. Please try again shortly or contact us directly on WhatsApp or email.',
      },
      502
    );
  }

  // Step 2: Send customer confirmation email ONLY after business email was accepted
  let confirmationEmailAccepted = false;
  try {
    const confirmResult = await sendResendEmail(resendApiKey, {
      from: emailFrom,
      to: [data.workEmail],
      reply_to: businessEmail,
      subject: 'Your B2B Inquiry Has Been Received | Inkspyra Industries',
      html: buildCustomerConfirmationHtml({
        referenceId,
        submittedAt,
        data,
        fileName: uploadedFile?.originalName,
        businessEmail,
      }),
      text: buildCustomerConfirmationText({
        referenceId,
        submittedAt,
        data,
        fileName: uploadedFile?.originalName,
        businessEmail,
      }),
    });
    confirmationEmailAccepted = confirmResult.ok;
  } catch {
    confirmationEmailAccepted = false;
  }

  // Optional persistent storage in Cloudflare D1 if INQUIRY_DB binding exists
  let persisted = false;
  if (env.INQUIRY_DB) {
    try {
      await env.INQUIRY_DB.prepare(
        `INSERT INTO b2b_inquiries (
          reference_id, submitted_at, source, full_name, company_name,
          work_email, phone, category, quantity, delivery_date, requirements,
          file_name, file_size, file_content_type, file_storage_key,
          business_email_accepted, confirmation_email_accepted
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          referenceId,
          now.toISOString(),
          data.source,
          data.fullName,
          data.companyName,
          data.workEmail,
          data.phone,
          data.category,
          data.quantity,
          data.deliveryDate || null,
          data.requirements || null,
          uploadedFile?.originalName || null,
          uploadedFile?.size || null,
          uploadedFile?.contentType || null,
          fileStorageKey || null,
          1,
          confirmationEmailAccepted ? 1 : 0
        )
        .run();
      persisted = true;
    } catch {
      persisted = false;
    }
  }

  return jsonResponse(
    {
      ok: true,
      referenceId,
      submittedAt,
      businessEmailAccepted: true,
      confirmationEmailAccepted,
      fileReceived: Boolean(uploadedFile),
      fileAttachedToEmail: Boolean(attachments),
      fileStoredInR2,
      persisted,
    },
    200
  );
}

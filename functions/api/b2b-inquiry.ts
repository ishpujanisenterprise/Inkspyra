/**
 * Cloudflare Pages Function: POST /api/b2b-inquiry
 *
 * Secure, non-CAPTCHA server-side handler for Inkspyra Industries B2B inquiries.
 * - Persistent D1-backed rate limiting (with bounded in-memory isolate fallback)
 * - Honeypot + minimum dwell-time check + strict field validation & sanitization
 * - Duplicate-submission prevention via idempotency key & content fingerprint
 * - Authoritative magic-byte file signature verification (SVG/HTML completely banned)
 * - 8 MB practical safe upload limit (within Cloudflare Workers 128 MB RAM & SMTP caps)
 * - Resend API timeout, transient retry, Idempotency-Key & safe error logging
 * - R2 file cleanup whenever the business notification email fails
 * - Never returns success unless business notification email is accepted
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
  delete?(key: string): Promise<unknown>;
}

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<unknown>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface B2BInquiryEnv {
  RESEND_API_KEY?: string;
  EMAIL_FROM?: string;
  BUSINESS_INQUIRY_EMAIL?: string;
  ALLOWED_ORIGIN?: string;
  RATE_LIMIT_SALT?: string;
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
  verifiedMime: string;
  size: number;
  bytes: Uint8Array;
}

const DEFAULT_BUSINESS_EMAIL = 'dev@inkspyra.in';
const DEFAULT_BUSINESS_WHATSAPP = '+91 9058885998';
const DEFAULT_WEBSITE_URL = 'https://inkspyra.in';
const RESEND_API_URL = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 15_000;
const RESEND_RETRY_DELAY_MS = 450;

// Practical safe limit for Cloudflare Workers 128 MB isolate RAM + inline base64 Resend attachment
export const MAX_FILE_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB raw (~10.67 MB base64)
const MAX_MULTIPART_CONTENT_LENGTH = 9 * 1024 * 1024; // 9 MB overhead cap
const MAX_JSON_CONTENT_LENGTH = 64 * 1024; // 64 KB
const MAX_FORM_FIELDS = 30;
const MIN_BOT_DWELL_MS = 1200;

const ALLOWED_EXTENSIONS = [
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

const BLOCKED_INNER_EXTENSIONS = new Set([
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
]);

// Dual-window rate limiting: 5 per 10 min, 15 per hour per IP hash
const RATE_SHORT_WINDOW_MS = 10 * 60 * 1000;
const RATE_SHORT_MAX = 5;
const RATE_LONG_WINDOW_MS = 60 * 60 * 1000;
const RATE_LONG_MAX = 15;
const IDEMPOTENCY_TTL_MS = 5 * 60 * 1000; // 5 minutes

// Fallback in-memory stores used ONLY when INQUIRY_DB is not bound
const fallbackRateBuckets = new Map<string, { windowStartMs: number; count: number }>();
const fallbackIdempotency = new Map<string, { createdAtMs: number; body: Record<string, unknown> }>();

const EMAIL_REGEX =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;
const PHONE_CHARS_REGEX = /^\+?[\d\s\-()]{7,24}$/;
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

function stripControlAndZeroWidth(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060\uFEFF]/g, '');
}

function sanitizeSingleLine(input: string, maxLength: number): string {
  return stripControlAndZeroWidth(input)
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMultiline(input: string, maxLength: number): string {
  return stripControlAndZeroWidth(input)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractExtension(fileName: string): string {
  const base = fileName.trim().split(/[\\/]/).pop() || '';
  const idx = base.lastIndexOf('.');
  if (idx <= 0 || idx === base.length - 1) return '';
  return base.slice(idx).toLowerCase();
}

function sanitizeFileNamePreservingExt(rawName: string): string {
  const base = rawName.split(/[\\/]/).pop() || 'attachment';
  const cleaned = stripControlAndZeroWidth(base)
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/\.{2,}/g, '.')
    .replace(/^\.+/, '');

  const dotIdx = cleaned.lastIndexOf('.');
  if (dotIdx <= 0 || dotIdx === cleaned.length - 1) {
    return (cleaned || 'attachment').slice(0, 120);
  }
  const ext = cleaned.slice(dotIdx).toLowerCase();
  const maxStemLen = Math.max(1, 120 - ext.length);
  const stem = cleaned.slice(0, dotIdx).slice(0, maxStemLen) || 'attachment';
  return `${stem}${ext}`;
}

function isAllowedFileName(fileName: string): { ok: boolean; ext: string; reason?: string } {
  const base = fileName.trim().split(/[\\/]/).pop() || '';
  if (!base || base.startsWith('.') || fileName.includes('..') || /[\u0000]/.test(fileName)) {
    return { ok: false, ext: '', reason: 'Invalid filename.' };
  }
  const lower = base.toLowerCase();
  if (lower.endsWith('.svg') || lower.endsWith('.svgz') || lower.includes('.svg.')) {
    return { ok: false, ext: '.svg', reason: 'SVG files are not permitted for security reasons.' };
  }
  const parts = lower.split('.');
  for (let i = 1; i < parts.length - 1; i++) {
    if (BLOCKED_INNER_EXTENSIONS.has(`.${parts[i]}`)) {
      return { ok: false, ext: '', reason: 'Filenames with nested executable or script extensions are not permitted.' };
    }
  }
  const ext = extractExtension(lower);
  if (!ALLOWED_EXTENSIONS.includes(ext as (typeof ALLOWED_EXTENSIONS)[number])) {
    return {
      ok: false,
      ext,
      reason:
        'Unsupported file type. Please upload PDF, PNG, JPG, JPEG, WEBP, DOC, DOCX, AI, CDR, or DXF files. SVG is not allowed.',
    };
  }
  return { ok: true, ext };
}

function bytesStartsWith(bytes: Uint8Array, prefix: number[]): boolean {
  if (bytes.length < prefix.length) return false;
  for (let i = 0; i < prefix.length; i++) {
    if (bytes[i] !== prefix[i]) return false;
  }
  return true;
}

function bytesToAsciiSample(bytes: Uint8Array, maxBytes = 8192): string {
  const slice = bytes.subarray(0, Math.min(bytes.length, maxBytes));
  return new TextDecoder('utf-8', { fatal: false }).decode(slice);
}

/**
 * Detects SVG, HTML, or embedded script payloads regardless of filename or Content-Type.
 */
function containsSvgOrActiveMarkup(bytes: Uint8Array): boolean {
  const head = bytesToAsciiSample(bytes, 16384).toLowerCase();
  const tail =
    bytes.length > 16384
      ? new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(bytes.length - 4096)).toLowerCase()
      : '';
  const sample = head + '\n' + tail;
  return (
    /<svg[\s>/]/.test(sample) ||
    /xmlns\s*=\s*["']http:\/\/www\.w3\.org\/2000\/svg["']/.test(sample) ||
    /<!doctype\s+svg/.test(sample) ||
    /<!doctype\s+html/.test(sample) ||
    /<html[\s>/]/.test(sample) ||
    /<script[\s>/]/.test(sample) ||
    /<\?php/.test(sample)
  );
}

/**
 * Authoritative magic-byte / signature validation mapped strictly by extension.
 * Returns verified MIME type or null if file content does not match the claimed format.
 */
function verifyMagicBytes(ext: string, bytes: Uint8Array): string | null {
  if (bytes.length === 0) return null;

  // Never permit SVG/HTML/script markup disguised as any format (e.g., fake PNG/JPG/DXF/PDF)
  if (containsSvgOrActiveMarkup(bytes)) {
    return null;
  }

  switch (ext) {
    case '.pdf':
      return bytesStartsWith(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d]) // %PDF-
        ? 'application/pdf'
        : null;
    case '.png':
      return bytesStartsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
        ? 'image/png'
        : null;
    case '.jpg':
    case '.jpeg':
      return bytesStartsWith(bytes, [0xff, 0xd8, 0xff]) ? 'image/jpeg' : null;
    case '.webp': {
      const riff = bytesStartsWith(bytes, [0x52, 0x49, 0x46, 0x46]); // RIFF
      const webp =
        bytes.length >= 12 &&
        bytes[8] === 0x57 &&
        bytes[9] === 0x45 &&
        bytes[10] === 0x42 &&
        bytes[11] === 0x50; // WEBP
      return riff && webp ? 'image/webp' : null;
    }
    case '.doc':
      // Legacy OLE2 Compound File Binary Format
      return bytesStartsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])
        ? 'application/msword'
        : null;
    case '.docx': {
      // OOXML ZIP container with [Content_Types].xml and word/ directory marker
      if (!bytesStartsWith(bytes, [0x50, 0x4b, 0x03, 0x04])) return null;
      const sample = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(bytes.length, 65536)));
      return sample.includes('[Content_Types].xml') && sample.includes('word/')
        ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        : null;
    }
    case '.ai': {
      // PDF-based Adobe Illustrator OR legacy EPS/PostScript AI
      if (bytesStartsWith(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d])) return 'application/postscript';
      const head = bytesToAsciiSample(bytes, 128);
      return head.startsWith('%!PS-Adobe') ? 'application/postscript' : null;
    }
    case '.cdr': {
      // Modern ZIP-based CDR or legacy RIFF CDR
      if (bytesStartsWith(bytes, [0x50, 0x4b, 0x03, 0x04])) return 'application/octet-stream';
      const riff = bytesStartsWith(bytes, [0x52, 0x49, 0x46, 0x46]);
      const isCdr =
        bytes.length >= 12 && bytes[8] === 0x43 && bytes[9] === 0x44 && bytes[10] === 0x52;
      return riff && isCdr ? 'application/octet-stream' : null;
    }
    case '.dxf': {
      // ASCII DXF starts with group code 0 / SECTION or comment 999 (reject binary executables)
      const head = bytesToAsciiSample(bytes, 4096);
      const isBinaryJunk = bytes.subarray(0, Math.min(bytes.length, 512)).includes(0x00);
      if (isBinaryJunk) return null;
      return /\bSECTION\b/.test(head) && (/\bHEADER\b/.test(head) || /\bENTITIES\b/.test(head))
        ? 'application/dxf'
        : null;
    }
    default:
      return null;
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateReferenceId(now: Date): string {
  const istParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const year = istParts.find((p) => p.type === 'year')?.value || String(now.getUTCFullYear());
  const month =
    istParts.find((p) => p.type === 'month')?.value ||
    String(now.getUTCMonth() + 1).padStart(2, '0');
  const day =
    istParts.find((p) => p.type === 'day')?.value || String(now.getUTCDate()).padStart(2, '0');

  // 5 random bytes (40 bits -> >1 trillion unique IDs/day)
  const randBytes = new Uint8Array(5);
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
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    parts.push(String.fromCharCode(...bytes.subarray(i, i + chunkSize)));
  }
  return btoa(parts.join(''));
}

async function consumeRateWindow(
  env: B2BInquiryEnv,
  bucketKey: string,
  windowMs: number,
  maxRequests: number,
  nowMs: number
): Promise<boolean> {
  if (env.INQUIRY_DB) {
    try {
      const existing = await env.INQUIRY_DB.prepare(
        `SELECT window_start_ms, request_count FROM inquiry_rate_limits WHERE bucket_key = ?`
      )
        .bind(bucketKey)
        .first<{ window_start_ms: number; request_count: number }>();

      if (!existing || nowMs - existing.window_start_ms >= windowMs) {
        await env.INQUIRY_DB.prepare(
          `INSERT INTO inquiry_rate_limits (bucket_key, window_start_ms, request_count, updated_at_ms)
           VALUES (?, ?, 1, ?)
           ON CONFLICT(bucket_key) DO UPDATE SET window_start_ms = excluded.window_start_ms, request_count = 1, updated_at_ms = excluded.updated_at_ms`
        )
          .bind(bucketKey, nowMs, nowMs)
          .run();
        return true;
      }

      if (existing.request_count >= maxRequests) {
        return false;
      }

      await env.INQUIRY_DB.prepare(
        `UPDATE inquiry_rate_limits SET request_count = request_count + 1, updated_at_ms = ? WHERE bucket_key = ?`
      )
        .bind(nowMs, bucketKey)
        .run();

      // Occasional lightweight pruning of stale entries
      if ((nowMs & 0x1f) === 0) {
        await env.INQUIRY_DB.prepare(`DELETE FROM inquiry_rate_limits WHERE updated_at_ms < ?`)
          .bind(nowMs - 2 * RATE_LONG_WINDOW_MS)
          .run();
      }
      return true;
    } catch (err) {
      console.error('Rate limit D1 lookup failed, falling back to isolate store:', String(err));
    }
  }

  // Bounded in-memory fallback when INQUIRY_DB is unbound
  const entry = fallbackRateBuckets.get(bucketKey);
  if (!entry || nowMs - entry.windowStartMs >= windowMs) {
    fallbackRateBuckets.set(bucketKey, { windowStartMs: nowMs, count: 1 });
  } else if (entry.count >= maxRequests) {
    return false;
  } else {
    entry.count += 1;
  }

  if (fallbackRateBuckets.size > 500) {
    for (const [k, v] of fallbackRateBuckets.entries()) {
      if (nowMs - v.windowStartMs >= RATE_LONG_WINDOW_MS || fallbackRateBuckets.size > 800) {
        fallbackRateBuckets.delete(k);
      }
    }
  }
  return true;
}

async function getIdempotentResponse(
  env: B2BInquiryEnv,
  key: string,
  nowMs: number
): Promise<Record<string, unknown> | null> {
  if (env.INQUIRY_DB) {
    try {
      const row = await env.INQUIRY_DB.prepare(
        `SELECT response_json, created_at_ms FROM inquiry_idempotency WHERE idempotency_key = ?`
      )
        .bind(key)
        .first<{ response_json: string; created_at_ms: number }>();
      if (row && nowMs - row.created_at_ms <= IDEMPOTENCY_TTL_MS) {
        return JSON.parse(row.response_json) as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  }
  const hit = fallbackIdempotency.get(key);
  if (hit && nowMs - hit.createdAtMs <= IDEMPOTENCY_TTL_MS) {
    return hit.body;
  }
  return null;
}

async function storeIdempotentResponse(
  env: B2BInquiryEnv,
  key: string,
  referenceId: string,
  body: Record<string, unknown>,
  nowMs: number
): Promise<void> {
  if (env.INQUIRY_DB) {
    try {
      await env.INQUIRY_DB.prepare(
        `INSERT OR REPLACE INTO inquiry_idempotency (idempotency_key, reference_id, response_json, created_at_ms)
         VALUES (?, ?, ?, ?)`
      )
        .bind(key, referenceId, JSON.stringify(body), nowMs)
        .run();
      await env.INQUIRY_DB.prepare(`DELETE FROM inquiry_idempotency WHERE created_at_ms < ?`)
        .bind(nowMs - IDEMPOTENCY_TTL_MS * 2)
        .run();
      return;
    } catch {
      // ignore persistence failure safely
    }
  }
  fallbackIdempotency.set(key, { createdAtMs: nowMs, body });
  if (fallbackIdempotency.size > 200) {
    for (const [k, v] of fallbackIdempotency.entries()) {
      if (nowMs - v.createdAtMs > IDEMPOTENCY_TTL_MS || fallbackIdempotency.size > 300) {
        fallbackIdempotency.delete(k);
      }
    }
  }
}

function isValidCalendarDate(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  if (y < 2020 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return false;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function isTodayOrFutureIST(value: string): boolean {
  const todayIst = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
  return value >= todayIst;
}

function isValidPhone(phone: string): boolean {
  if (!PHONE_CHARS_REGEX.test(phone)) return false;
  // Reject degenerate repeated punctuation or all-zero numbers
  if (/[+\-()]{3,}/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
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
  if (!phone || !isValidPhone(phone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (7–15 digits).';
  }
  if (!category) {
    errors.category = 'Please select a product category.';
  }
  if (!quantity) {
    errors.quantity = 'Please select an estimated quantity.';
  }
  if (deliveryDate) {
    if (!isValidCalendarDate(deliveryDate)) {
      errors.deliveryDate = 'Please provide a valid calendar delivery date (YYYY-MM-DD).';
    } else if (!isTodayOrFutureIST(deliveryDate)) {
      errors.deliveryDate = 'Delivery date cannot be in the past.';
    }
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
  businessEmail: string;
  file?: UploadedFileData;
  fileStorageKey?: string;
  fileAttached: boolean;
}): string {
  const { referenceId, submittedAt, data, businessEmail, file, fileStorageKey, fileAttached } =
    params;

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
              Inkspyra Industries &middot; ${escapeHtml(businessEmail)} &middot; ${escapeHtml(DEFAULT_BUSINESS_WHATSAPP)}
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

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendResendEmail(
  apiKey: string,
  payload: Record<string, unknown>,
  idempotencyKey?: string
): Promise<{ ok: boolean; id?: string; status: number; timedOut?: boolean; errorCode?: string }> {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };
  if (idempotencyKey) {
    headers['Idempotency-Key'] = idempotencyKey;
  }

  const maxAttempts = 2;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

    try {
      const response = await fetch(RESEND_API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!response.ok) {
        let errorCode = '';
        let errorName = '';
        try {
          const errJson = (await response.json()) as { name?: string; message?: string; statusCode?: number };
          errorName = sanitizeSingleLine(errJson.name || '', 60);
          errorCode = sanitizeSingleLine(errJson.message || '', 160);
        } catch {
          // ignore non-JSON body
        }
        // Safe structured logging — never log secrets or customer PII
        console.error(
          JSON.stringify({
            event: 'resend_api_error',
            attempt,
            status: response.status,
            name: errorName || undefined,
            detail: errorCode || undefined,
          })
        );

        const retryable = response.status === 429 || response.status >= 500;
        if (retryable && attempt < maxAttempts) {
          await sleep(RESEND_RETRY_DELAY_MS);
          continue;
        }
        return { ok: false, status: response.status, errorCode: errorName || `HTTP_${response.status}` };
      }

      try {
        const body = (await response.json()) as { id?: string };
        return { ok: true, id: body.id, status: response.status };
      } catch {
        return { ok: true, status: response.status };
      }
    } catch (err) {
      clearTimeout(timer);
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      console.error(
        JSON.stringify({
          event: 'resend_network_error',
          attempt,
          timedOut: isTimeout,
          error: err instanceof Error ? err.name : 'UnknownError',
        })
      );
      if (attempt < maxAttempts) {
        await sleep(RESEND_RETRY_DELAY_MS);
        continue;
      }
      return { ok: false, status: 0, timedOut: isTimeout, errorCode: isTimeout ? 'TIMEOUT' : 'NETWORK_ERROR' };
    }
  }

  return { ok: false, status: 0, errorCode: 'UNKNOWN' };
}

function isOriginPermitted(allowedOriginRaw: string, requestOrigin: string): boolean {
  if (!allowedOriginRaw) return true;
  const allowList = allowedOriginRaw
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (allowList.length === 0) return true;
  if (!requestOrigin) return false; // Fail closed when ALLOWED_ORIGIN is explicitly configured
  return allowList.includes(requestOrigin.trim().replace(/\/+$/, ''));
}

export async function onRequest(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return jsonResponse(
      { ok: false, code: 'METHOD_NOT_ALLOWED', message: 'Only POST requests are supported.' },
      405
    );
  }

  // Strict origin allowlist when ALLOWED_ORIGIN is configured
  const allowedOrigin = (env.ALLOWED_ORIGIN || '').trim();
  const requestOrigin = request.headers.get('Origin') || '';
  if (!isOriginPermitted(allowedOrigin, requestOrigin)) {
    return jsonResponse(
      { ok: false, code: 'FORBIDDEN_ORIGIN', message: 'Request origin is not permitted.' },
      403
    );
  }

  // Fail safely if required email delivery credentials are missing
  const resendApiKey = (env.RESEND_API_KEY || '').trim();
  const emailFrom = (env.EMAIL_FROM || '').trim();
  const businessEmail = (env.BUSINESS_INQUIRY_EMAIL || DEFAULT_BUSINESS_EMAIL).trim();

  if (!resendApiKey || !emailFrom) {
    return jsonResponse(
      {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        message: `Automated email delivery is not configured on this server yet. Please contact us directly on WhatsApp (${DEFAULT_BUSINESS_WHATSAPP}) or email ${businessEmail}.`,
      },
      503
    );
  }

  // Pre-check Content-Type and Content-Length before reading body into memory
  const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
  const isMultipart = contentType.includes('multipart/form-data');
  const isJson = contentType.includes('application/json');
  if (!isMultipart && !isJson) {
    return jsonResponse(
      {
        ok: false,
        code: 'UNSUPPORTED_CONTENT_TYPE',
        message: 'Please submit the form using multipart/form-data or JSON.',
      },
      415
    );
  }

  const contentLengthHeader = request.headers.get('Content-Length');
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    const maxLen = isMultipart ? MAX_MULTIPART_CONTENT_LENGTH : MAX_JSON_CONTENT_LENGTH;
    if (Number.isFinite(contentLength) && contentLength > maxLen) {
      return jsonResponse(
        {
          ok: false,
          code: 'PAYLOAD_TOO_LARGE',
          message: isMultipart
            ? 'Request exceeds the maximum allowed upload size (8 MB per file).'
            : 'Request payload is too large.',
        },
        413
      );
    }
  }

  // Parse body safely with strict field count and single-file enforcement
  const rawFields: Record<string, string> = Object.create(null);
  let uploadedFile: UploadedFileData | undefined;
  let filePartCount = 0;

  try {
    if (isMultipart) {
      const formData = await request.formData();
      let fieldCount = 0;

      for (const [key, value] of formData.entries()) {
        fieldCount += 1;
        if (fieldCount > MAX_FORM_FIELDS) {
          return jsonResponse(
            { ok: false, code: 'TOO_MANY_FIELDS', message: 'Too many form fields submitted.' },
            400
          );
        }

        if (typeof value === 'string') {
          rawFields[key] = value;
        } else if (key === 'file' && value && typeof value.arrayBuffer === 'function') {
          filePartCount += 1;
          if (filePartCount > 1) {
            return jsonResponse(
              {
                ok: false,
                code: 'TOO_MANY_FILES',
                message: 'Please attach only one file per inquiry.',
              },
              400
            );
          }

          if (value.size === 0) {
            return jsonResponse(
              {
                ok: false,
                code: 'INVALID_FILE',
                message: 'The selected file is empty.',
              },
              400
            );
          }

          if (value.size > MAX_FILE_SIZE_BYTES) {
            return jsonResponse(
              {
                ok: false,
                code: 'FILE_TOO_LARGE',
                message: 'Uploaded file exceeds the 8 MB limit.',
              },
              400
            );
          }

          const originalName = sanitizeSingleLine(value.name || 'attachment', 180);
          const nameCheck = isAllowedFileName(originalName);
          if (!nameCheck.ok) {
            return jsonResponse(
              {
                ok: false,
                code: 'INVALID_FILE_TYPE',
                message: nameCheck.reason || 'Unsupported file type.',
              },
              400
            );
          }

          // Reject explicitly declared SVG/HTML MIME types even if extension looks benign
          const declaredMime = (value.type || '').toLowerCase().split(';')[0].trim();
          if (
            declaredMime === 'image/svg+xml' ||
            declaredMime === 'text/html' ||
            declaredMime === 'application/xhtml+xml' ||
            declaredMime === 'application/javascript' ||
            declaredMime === 'text/javascript' ||
            declaredMime === 'application/x-php' ||
            declaredMime === 'application/x-msdownload'
          ) {
            return jsonResponse(
              {
                ok: false,
                code: 'INVALID_FILE_TYPE',
                message: 'SVG, HTML, and executable files are not permitted.',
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
                message: 'Uploaded file is empty or exceeds the 8 MB limit.',
              },
              400
            );
          }

          const bytes = new Uint8Array(arrayBuffer);
          const verifiedMime = verifyMagicBytes(nameCheck.ext, bytes);
          if (!verifiedMime) {
            return jsonResponse(
              {
                ok: false,
                code: 'FILE_CONTENT_MISMATCH',
                message:
                  'File content could not be verified or contains disallowed markup (such as SVG or HTML). Please upload a valid PDF, PNG, JPG, WEBP, DOC, DOCX, AI, CDR, or DXF file.',
              },
              400
            );
          }

          uploadedFile = {
            originalName,
            safeName: sanitizeFileNamePreservingExt(originalName),
            verifiedMime,
            size: bytes.byteLength,
            bytes,
          };
        }
      }
    } else {
      const rawText = await request.text();
      if (rawText.length > MAX_JSON_CONTENT_LENGTH) {
        return jsonResponse(
          { ok: false, code: 'PAYLOAD_TOO_LARGE', message: 'Request payload is too large.' },
          413
        );
      }
      const parsed = JSON.parse(rawText) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return jsonResponse(
          { ok: false, code: 'INVALID_PAYLOAD', message: 'Invalid JSON object payload.' },
          400
        );
      }
      const entries = Object.entries(parsed as Record<string, unknown>);
      if (entries.length > MAX_FORM_FIELDS) {
        return jsonResponse(
          { ok: false, code: 'TOO_MANY_FIELDS', message: 'Too many form fields submitted.' },
          400
        );
      }
      for (const [key, value] of entries) {
        if (typeof value === 'string') {
          rawFields[key] = value;
        }
      }
    }
  } catch (err) {
    console.error(JSON.stringify({ event: 'payload_parse_error', error: String(err) }));
    return jsonResponse(
      { ok: false, code: 'INVALID_PAYLOAD', message: 'Unable to read submitted form data.' },
      400
    );
  }

  // Honeypot check (hidden `website` field should always remain empty)
  if ((rawFields.website || '').trim().length > 0) {
    return jsonResponse(
      { ok: false, code: 'SPAM_DETECTED', message: 'Submission could not be processed.' },
      400
    );
  }

  // Subtle minimum dwell-time check (only enforced if client sends `formStartedAt`)
  const nowMs = Date.now();
  if (rawFields.formStartedAt) {
    const startedAt = Number(rawFields.formStartedAt);
    if (Number.isFinite(startedAt) && startedAt > 0 && nowMs - startedAt < MIN_BOT_DWELL_MS) {
      return jsonResponse(
        {
          ok: false,
          code: 'SUBMITTED_TOO_FAST',
          message: 'Please review your inquiry details before submitting.',
        },
        400
      );
    }
  }

  // Server-side validation BEFORE charging rate-limit bucket for honest typos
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

  // Persistent D1-backed dual-window IP rate limit (salted SHA-256 hash — no raw IPs stored)
  const rawIp = request.headers.get('CF-Connecting-IP')?.trim() || 'unknown';
  const ipHash = await sha256Hex(`${env.RATE_LIMIT_SALT || 'inkspyra-rl-v1'}:${rawIp}`);
  const allowedShort = await consumeRateWindow(
    env,
    `s:${ipHash}`,
    RATE_SHORT_WINDOW_MS,
    RATE_SHORT_MAX,
    nowMs
  );
  const allowedLong = allowedShort
    ? await consumeRateWindow(env, `l:${ipHash}`, RATE_LONG_WINDOW_MS, RATE_LONG_MAX, nowMs)
    : false;

  if (!allowedShort || !allowedLong) {
    return jsonResponse(
      {
        ok: false,
        code: 'RATE_LIMITED',
        message:
          'Too many inquiries submitted recently. Please wait a few minutes and try again, or reach us on WhatsApp.',
      },
      429
    );
  }

  // Duplicate-submission prevention (client idempotencyKey + content fingerprint)
  const clientIdemKey = sanitizeSingleLine(rawFields.idempotencyKey || '', 80);
  const fingerprint = await sha256Hex(
    [
      data.workEmail,
      data.companyName.toLowerCase(),
      data.category.toLowerCase(),
      data.quantity.toLowerCase(),
      data.requirements.slice(0, 500).toLowerCase(),
      uploadedFile ? `${uploadedFile.safeName}:${uploadedFile.size}` : '',
    ].join('|')
  );
  const effectiveIdemKey = clientIdemKey ? `idem:${clientIdemKey}` : `fp:${fingerprint}`;

  const cachedResponse = await getIdempotentResponse(env, effectiveIdemKey, nowMs);
  if (cachedResponse) {
    return jsonResponse({ ...cachedResponse, duplicatePrevented: true }, 200);
  }
  if (clientIdemKey) {
    const fpHit = await getIdempotentResponse(env, `fp:${fingerprint}`, nowMs);
    if (fpHit) {
      return jsonResponse({ ...fpHit, duplicatePrevented: true }, 200);
    }
  }

  const now = new Date(nowMs);
  const referenceId = generateReferenceId(now);
  const submittedAt = formatSubmissionDateIST(now);

  // Optional private R2 archival with unique key (cleaned up if email fails!)
  let fileStorageKey: string | undefined;
  let fileStoredInR2 = false;
  if (uploadedFile && env.INQUIRY_FILES_BUCKET) {
    try {
      const uniquePrefix = crypto.randomUUID();
      fileStorageKey = `inquiries/${referenceId}/${uniquePrefix}-${uploadedFile.safeName}`;
      await env.INQUIRY_FILES_BUCKET.put(fileStorageKey, uploadedFile.bytes, {
        httpMetadata: {
          contentType: uploadedFile.verifiedMime,
          contentDisposition: `attachment; filename="${uploadedFile.safeName}"`,
        },
        customMetadata: {
          referenceId,
          originalName: uploadedFile.originalName,
        },
      });
      fileStoredInR2 = true;
    } catch (err) {
      console.error(JSON.stringify({ event: 'r2_upload_failed', referenceId, error: String(err) }));
      fileStorageKey = undefined;
      fileStoredInR2 = false;
    }
  }

  const cleanupUploadedFile = async () => {
    if (fileStorageKey && fileStoredInR2 && env.INQUIRY_FILES_BUCKET?.delete) {
      try {
        await env.INQUIRY_FILES_BUCKET.delete(fileStorageKey);
      } catch (err) {
        console.error(JSON.stringify({ event: 'r2_cleanup_failed', referenceId, error: String(err) }));
      }
    }
  };

  // Attach verified file directly with authoritative content_type
  const attachments = uploadedFile
    ? [
        {
          filename: uploadedFile.safeName,
          content: uint8ToBase64(uploadedFile.bytes),
          content_type: uploadedFile.verifiedMime,
        },
      ]
    : undefined;

  const businessPayload: Record<string, unknown> = {
    from: emailFrom,
    to: [businessEmail],
    reply_to: data.workEmail,
    subject: `New B2B Inquiry | ${data.companyName} | Inkspyra Industries`,
    html: buildBusinessEmailHtml({
      referenceId,
      submittedAt,
      data,
      businessEmail,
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

  // Step 1: Send business notification email (must succeed before reporting success)
  const businessSendResult = await sendResendEmail(
    resendApiKey,
    businessPayload,
    `${referenceId}-business`
  );

  if (!businessSendResult.ok) {
    await cleanupUploadedFile();
    const isTimeout = Boolean(businessSendResult.timedOut);
    return jsonResponse(
      {
        ok: false,
        code: isTimeout ? 'EMAIL_TIMEOUT' : 'EMAIL_PROVIDER_REJECTED',
        message: isTimeout
          ? 'The email service took too long to respond. Please try again or reach us directly on WhatsApp.'
          : 'We could not deliver your inquiry right now due to a mail service error. Please try again shortly or reach us directly on WhatsApp or email.',
      },
      isTimeout ? 504 : 502
    );
  }

  // Step 2: Send customer confirmation email ONLY after business email acceptance
  let confirmationEmailAccepted = false;
  const confirmResult = await sendResendEmail(
    resendApiKey,
    {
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
    },
    `${referenceId}-confirm`
  );
  confirmationEmailAccepted = confirmResult.ok;

  // Optional persistent storage in Cloudflare D1
  let persisted = false;
  if (env.INQUIRY_DB) {
    try {
      await env.INQUIRY_DB.prepare(
        `INSERT INTO b2b_inquiries (
          reference_id, submitted_at, source, full_name, company_name,
          work_email, phone, category, quantity, delivery_date, requirements,
          file_name, file_size, file_content_type, file_storage_key,
          business_email_accepted, confirmation_email_accepted, resend_message_id
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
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
          uploadedFile?.verifiedMime || null,
          fileStorageKey || null,
          1,
          confirmationEmailAccepted ? 1 : 0,
          businessSendResult.id || null
        )
        .run();
      persisted = true;
    } catch (err) {
      console.error(JSON.stringify({ event: 'd1_insert_failed', referenceId, error: String(err) }));
      persisted = false;
    }
  }

  const responsePayload = {
    ok: true,
    referenceId,
    submittedAt,
    businessEmailAccepted: true,
    confirmationEmailAccepted,
    fileReceived: Boolean(uploadedFile),
    fileAttachedToEmail: Boolean(attachments),
    fileStoredInR2,
    persisted,
  };

  // Store idempotency cache for duplicate-submission protection
  await storeIdempotentResponse(env, effectiveIdemKey, referenceId, responsePayload, nowMs);
  await storeIdempotentResponse(env, `fp:${fingerprint}`, referenceId, responsePayload, nowMs);

  return jsonResponse(responsePayload, 200);
}

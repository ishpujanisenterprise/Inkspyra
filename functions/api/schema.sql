-- Cloudflare D1 schema for B2B inquiry persistence, edge-wide rate limiting,
-- and duplicate-submission idempotency.
-- Run this when creating/updating the D1 database bound as `INQUIRY_DB`
-- in your Cloudflare Pages project settings.

CREATE TABLE IF NOT EXISTS b2b_inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reference_id TEXT NOT NULL UNIQUE,
  submitted_at TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'homepage-b2b-form',
  full_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  work_email TEXT NOT NULL,
  phone TEXT NOT NULL,
  category TEXT NOT NULL,
  quantity TEXT NOT NULL,
  delivery_date TEXT,
  requirements TEXT,
  file_name TEXT,
  file_size INTEGER,
  file_content_type TEXT,
  file_storage_key TEXT,
  business_email_accepted INTEGER NOT NULL DEFAULT 0,
  confirmation_email_accepted INTEGER NOT NULL DEFAULT 0,
  resend_message_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_b2b_inquiries_submitted_at
  ON b2b_inquiries (submitted_at DESC);

-- Persistent edge-wide rate limiting (stores salted SHA-256 IP hashes only)
CREATE TABLE IF NOT EXISTS inquiry_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  window_start_ms INTEGER NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0,
  updated_at_ms INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inquiry_rate_limits_updated
  ON inquiry_rate_limits (updated_at_ms);

-- Duplicate-submission / idempotency guard
CREATE TABLE IF NOT EXISTS inquiry_idempotency (
  idempotency_key TEXT PRIMARY KEY,
  reference_id TEXT NOT NULL,
  response_json TEXT NOT NULL,
  created_at_ms INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_inquiry_idempotency_created
  ON inquiry_idempotency (created_at_ms);

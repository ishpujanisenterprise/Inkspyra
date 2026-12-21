-- Optional Cloudflare D1 schema for persistent B2B inquiry storage.
-- Run this only if you create a D1 database and bind it as `INQUIRY_DB`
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
  confirmation_email_accepted INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_b2b_inquiries_submitted_at
  ON b2b_inquiries (submitted_at DESC);

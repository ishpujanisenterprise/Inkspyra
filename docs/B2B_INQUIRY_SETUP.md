# B2B Inquiry Integration — Setup & DNS Checklist

This guide separates **what is already implemented in code** from the **external accounts, DNS records, and environment variables** you must configure manually before live emails can be delivered.

---

## 1. Implementation Completed in Code

- **Server-side API endpoint:** `functions/api/b2b-inquiry.ts` (`POST /api/b2b-inquiry`)
  - Cloudflare Pages Functions runtime, zero external npm dependencies.
  - Validates required fields, email/phone formats, date format, honeypot spam trap, best-effort per-IP rate limiting, and file type/size (`<= 10 MB`).
  - Generates a collision-resistant server reference ID (`INK-YYYYMMDD-XXXXXX` using IST date + `crypto.getRandomValues`).
  - Sends the business inquiry email to `BUSINESS_INQUIRY_EMAIL` (`dev@inkspyra.in` default) via the Resend REST API with `Reply-To` set to the customer's submitted email.
  - Attaches uploaded artwork/reference files directly to the business email (and optionally stores them privately in R2 when `INQUIRY_FILES_BUCKET` is bound).
  - Sends the customer confirmation email **only after** the business email is accepted by Resend.
  - Optionally inserts the inquiry record into Cloudflare D1 when `INQUIRY_DB` is bound (`functions/api/schema.sql`).
  - Fails safely (`HTTP 503` / `502` / `400`) when credentials are missing or delivery fails — never shows fake success.
- **Homepage B2B form:** `src/components/B2BInquiryForm.tsx`
  - Posts real `multipart/form-data` (including actual selected `File`) to `/api/b2b-inquiry`.
  - Prevents duplicate submits, displays clear inline validation and backend error banners with retry + direct email/WhatsApp fallback links.
  - Shows the success screen with the server reference ID and two buttons: **Return to Website** and **Continue to WhatsApp** (`https://wa.me/919058885998?text=...` with full pre-filled details; manual Send).
- **Quote Modal:** `src/components/QuoteModal.tsx`
  - Connected to the same `POST /api/b2b-inquiry` endpoint with real error handling, server reference ID, and optional **Continue to WhatsApp** button.
- **Shared WhatsApp & file helpers:** `src/utils/inquiryWhatsApp.ts`.

---

## 2. External Account Setup You Must Complete

1. **Create / sign in to Resend**
   - Go to https://resend.com and create an account.
2. **Add your domain (`inkspyra.in`) in Resend**
   - Open **Domains → Add Domain** and enter `inkspyra.in`.
   - Select your preferred sending region (e.g., Asia Pacific / closest to your audience).
   - Keep the verification page open — Resend will generate the exact DNS records unique to your domain.
3. **Create a Resend API Key**
   - Open **API Keys → Create API Key**.
   - Grant **Sending access** (scoped to `inkspyra.in` if desired).
   - Copy the key (`re_...`) securely — never commit it to Git or put it in a `VITE_` variable.
4. **Decide your verified sender address (`EMAIL_FROM`)**
   - Example: `Inkspyra Industries <inquiries@inkspyra.in>`
   - This address must use the domain you verified in Resend (`inkspyra.in`). It does not have to be a real inbox if you only send from it, though creating a mailbox or forwarding rule is helpful if someone replies directly to the `From` address (note: our code already sets `Reply-To` on business emails to the customer's email and `Reply-To` on customer confirmations to `dev@inkspyra.in`).

---

## 3. DNS Records Checklist (Add Manually in Your Domain DNS Provider)

> **Important:** Do **NOT** invent or guess DNS record values. Copy the exact Host/Name and Value strings directly from your **Resend → Domains → inkspyra.in** dashboard.

Where to add them: Sign in to your domain registrar or DNS host (for example, Cloudflare DNS, GoDaddy, Hostinger, Namecheap, etc.) and open the DNS management table for `inkspyra.in`.

| Record Type | Host / Name | Value / Target | Purpose | Requirement |
| --- | --- | --- | --- | --- |
| **TXT** | Exact host shown in Resend (commonly `send` or subdomain provided) | Exact SPF value shown in Resend | Authorizes Resend/Amazon SES to send mail on behalf of your domain (**SPF**) | **Mandatory** |
| **MX** | Exact host shown in Resend (commonly `send`) | Exact mail server target shown in Resend (with priority from dashboard) | Handles bounce/complaint feedback routing for Resend | **Mandatory** (if shown by Resend) |
| **TXT** or **CNAME** (DKIM) | Exact selector host(s) shown in Resend (e.g. `resend._domainkey` or 3 CNAMEs depending on Resend setup) | Exact cryptographic key / target shown in Resend | Cryptographically signs outgoing emails (**DKIM**) so Gmail/Outlook trust them | **Mandatory** |
| **TXT** (DMARC) | `_dmarc` | Start gently with `v=DMARC1; p=none; rua=mailto:dev@inkspyra.in` (adjust policy later after checking reports) | Tells receiving mail servers how to handle SPF/DKIM alignment and sends summary reports (**DMARC**) | **Recommended** |

### SPF Warning
- Before adding any SPF `TXT` record on the **root domain (`@`)**, check whether an SPF record (`v=spf1 ...`) already exists for your existing email host (e.g., Google Workspace, Zoho Mail, Microsoft 365).
- **Never create two separate SPF `TXT` records on the same host.** Multiple SPF records break email authentication for both providers.
- Resend typically uses a dedicated sending subdomain (e.g. `send.inkspyra.in`), which avoids conflicting with your root domain SPF record. If you do add Resend to the root domain, merge both mechanisms into a single `v=spf1 ... ~all` record.

After adding all records, return to **Resend → Domains → inkspyra.in** and click **Verify DNS Records**. Wait until status changes to **Verified** (typically a few minutes to a few hours).

---

## 4. Configure Hosting Environment Variables (Cloudflare Pages)

In **Cloudflare Dashboard → Workers & Pages → Your Inkspyra Project → Settings → Variables and Secrets**:

Add these for **Production** (and optionally **Preview**):

| Variable Name | Type | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | **Secret** (Encrypted) | Your Resend API key (`re_...`) |
| `EMAIL_FROM` | Text / Variable | `Inkspyra Industries <inquiries@inkspyra.in>` (use your verified sender) |
| `BUSINESS_INQUIRY_EMAIL` | Text / Variable | `dev@inkspyra.in` |
| `ALLOWED_ORIGIN` *(optional)* | Text / Variable | `https://inkspyra.in` (exact live origin, no trailing slash) |

> **Note:** Redeploy the Cloudflare Pages project after adding or changing variables/secrets so the Functions runtime picks them up.

---

## 5. Optional: Persistent Database (D1) & Private File Storage (R2)

Uploaded files (up to 10 MB) are **already attached directly to the business email** without needing R2. Add these bindings only if you also want long-term archival inside Cloudflare:

1. **Private R2 Bucket (for archived artwork files):**
   - Create a **private** R2 bucket (do **not** enable public access or public r2.dev URL).
   - In Cloudflare Pages → **Settings → Functions → R2 bucket bindings**, bind variable name **`INQUIRY_FILES_BUCKET`** to that bucket.
2. **D1 Database (for inquiry log archival):**
   - Create a D1 database in Cloudflare.
   - Run `functions/api/schema.sql` against that database (via Dashboard console or Wrangler).
   - In Cloudflare Pages → **Settings → Functions → D1 database bindings**, bind variable name **`INQUIRY_DB`** to that database.
3. **Global Rate Limiting (recommended):**
   - The function already includes a best-effort in-memory per-isolate rate limiter (5 requests / 10 min / IP) plus a hidden honeypot field.
   - For strict global edge enforcement, add a Cloudflare WAF Rate Limiting rule on path `/api/b2b-inquiry` (`POST`).

---

## 6. Post-Setup Testing Checklist (Run After DNS & Secrets Are Ready)

1. Confirm `inkspyra.in` shows **Verified** in Resend.
2. Open your live site and submit a test B2B inquiry with a real inbox you own and a small PDF/PNG attachment.
3. Confirm the website shows **Inquiry Submitted Successfully** with a server-generated `INK-YYYYMMDD-XXXXXX` reference ID.
4. Confirm `dev@inkspyra.in` receives the formatted HTML email with all details and the uploaded attachment, and click **Reply** to verify it addresses the customer's email.
5. Confirm the customer's inbox receives the confirmation email with the matching `INK-YYYYMMDD-XXXXXX` reference ID.
6. Click **Continue to WhatsApp** and confirm WhatsApp opens addressed to `+91 9058885998` with the complete formatted message and matching reference ID (do not mark sent until you press Send).
7. Verify an invalid/large file or blank required field is rejected cleanly.

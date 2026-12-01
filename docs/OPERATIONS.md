# Operations, Backup Restoration & Launch Runbook (PRD §37.11 & §38)

## 1. Environment & Cloud Setup Checklist
1. **Supabase:**
   - Create a project in Supabase.
   - Run `supabase/migrations/001_initial_schema.sql` in the SQL Editor.
   - Run `supabase/seed.sql` to populate your locked portfolio data.
   - Create two Storage buckets: `portfolio-media` (public read) and `resume` (public read).
   - Create your admin user in **Authentication → Users**, then insert their `id` and `email` into `admin_profiles` (`role = 'owner'`).
2. **Resend (Email Alerts):**
   - Verify `nithinteja.in` DNS records in Resend.
   - Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `OWNER_NOTIFICATION_EMAIL`, and `RESEND_WEBHOOK_SECRET` (pointing webhook to `https://nithinteja.in/api/webhooks/resend`).
3. **Vercel & Rate Limiting:**
   - Connect your GitHub repo to Vercel and add all keys from `.env.example`.
   - Attach Vercel KV (Upstash Redis) so `KV_REST_API_URL` and `KV_REST_API_TOKEN` enforce the 5 submissions / IP / hour limit globally.
4. **GoDaddy Domain (`nithinteja.in`):**
   - Point apex `A` record (`@`) and `CNAME` (`www`) as instructed by Vercel.
   - Configure `www.nithinteja.in` in Vercel to 308 redirect to canonical `https://nithinteja.in`.

## 2. Backup Restoration & Disaster Recovery (§38.2)
- **Owner:** Nithin Teja (Site Owner)
- **Schedule:** Weekly automated Supabase backup (30-day retention) + manual export before schema migrations.
- **Quarterly Restore Drill:**
  1. Download latest SQL backup from Supabase.
  2. Restore into a staging Supabase project.
  3. Verify row counts in `projects`, `research`, `case_studies`, `experience`, `education`, `collaboration_submissions`, and `contact_submissions`.
  4. Verify RLS policies (`anon` cannot read `draft` records or submissions) and Storage media links.
  5. Record drill date, outcome, and any remediation notes.

## 3. Production Release & Rollback Procedure (§38.5)
- **Deploy:** Push to `main` → CI (`lint`, `typecheck`, `test`, `build`) passes → Vercel deploys.
- **Post-Deploy Smoke Check:** Verify `/`, `/projects/x-engine`, `/collaboration`, `/contact`, `/api/health`, `/sitemap.xml`, `/robots.txt`, and `/admin/login`.
- **Rollback:** In Vercel **Deployments**, click **Promote to Production** on the last known-good deployment, verify `/api/health` and key pages, then investigate offline before fixing forward.

## 4. Google Search Console Setup (§37.11)
1. Verify domain property `nithinteja.in` via GoDaddy DNS TXT record.
2. Submit `https://nithinteja.in/sitemap.xml`.
3. Request indexing for `/`, `/about`, `/projects`, `/projects/x-engine`, `/projects/syncmusic`, `/projects/propai`, and `/research`.
4. Confirm zero coverage errors and valid Rich Results on JSON-LD pages.

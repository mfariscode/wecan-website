# We Can CMS

One Cloudflare Worker: admin UI at `/`, public read API at `/api/v1/*`, admin API at `/api/admin/*`, images at `/media/*`.
Storage: D1 (`wecan-cms`) and R2 (`wecan-media`). Both websites read the same API.

## Public API (no auth, CORS open)
- `GET /api/v1/site` everything the We Can site renders
- `GET /api/v1/categories` category tree (flat, with `parent_id`)
- `GET /api/v1/projects?category=<id>` projects under a category incl. sub-categories (default: parent `projects`)
- `GET /api/v1/projects/:id`

## Local
```
cd cms && echo 'ADMIN_PASSWORD=dev-password' > .dev.vars
npm run db:init:local && node scripts/upload-images.mjs --local
npm run dev            # http://localhost:8787
```
Site: `CMS_API_URL=http://localhost:8787` in `/.env.local`, then `npm run dev` at the repo root.

## Deploy (once)
```
cd cms
npx wrangler d1 create wecan-cms        # paste database_id into wrangler.jsonc
npx wrangler r2 bucket create wecan-media
npm run db:init:remote
node scripts/upload-images.mjs --remote
npx wrangler secret put ADMIN_PASSWORD
npm run deploy
```
Then set `CMS_API_URL` in `/wrangler.jsonc` to the deployed CMS URL and run `npm run deploy` at the repo root.
`db:init:*` drops and re-seeds tables: run it only on first setup.

## Adding a field or section
Edit `src/collections.ts`. Admin forms follow it automatically. Table columns for `projects`/`categories` also need a column in `schema.sql` (a D1 migration).

## Page text
Every heading, paragraph and button label is a field in a "page text" record (Home, About, Internship, Our Work, Project detail, Media & PR, Site-wide). Records are created automatically from the defaults in `src/collections.ts` the first time the API is read; new fields appear with their default and only get stored when saved.
Existing databases: `npx wrangler d1 execute wecan-cms --remote --file=migrations/0002-page-text.sql` (adds the founders, story steps, disciplines, internship numbers and checklist lists). Deploy the CMS before the site.

## Leaders & designations
People live in **Projects → Leaders & bodies** (name, designation, constituency, photo). Projects and the Media & PR "Leaders we work with" list point at a leader, so a designation change or a newly elected MLA/MP is one edit; the public API fills `lead` from it. Deleting a leader, project or focus area that is still referenced is refused with a message listing what uses it.
Existing databases: `npx wrangler d1 execute wecan-cms --remote --file=migrations/0003-leaders.sql` (adds `projects.leader_id`, creates the leaders from the current project leads and links them). Run it once, deploy the CMS, then the site.

## Gift campaign (JOYBOX, `/joybox` and `/joybox/register`)
Content (Gift campaign group): page text, beneficiary groups, gift catalogue (seeded from the campaign PDF), **Institutions** and **Institution needs** (one row per institution + gift + quantity). Institutions marked "Visible on site" with at least one need appear on `/joybox`; districts per group are derived from them.
Public submissions land in two inboxes (Gift campaign > Sponsorships / Institution sign-ups): status, internal notes, CSV download, "Copy invitation" text, and "Approve & create institution" (creates a hidden institution to finish and publish).
- `GET /api/v1/joybox`: public read model (needed / sponsored / remaining per gift, sponsor names). No phones, emails, venues or coordinators.
- `POST /api/submit/sponsor`, `POST /api/submit/institution`: called from the browser; CORS allows only `SITE_URL`'s origin (plus localhost). Honeypot, 2s minimum fill time, 6 submissions per IP per hour, server-side quantity checks.
- A sponsorship counts against an institution's need only once it is **confirmed**, **received** or **distributed**. Confirming more than is still needed is refused.
- When the site moves to a custom domain, update `SITE_URL` in `cms/wrangler.jsonc` or the browser forms will be blocked by CORS.
Existing databases: `npx wrangler d1 execute wecan-cms --remote --file=migrations/0005-gift-campaign.sql` (safe to re-run). Deploy order: migration, then CMS, then site.
No institutions are seeded: add them once the client confirms the list. Never enter beneficiary names, only counts.

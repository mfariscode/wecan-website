# We Can Social Innovators — website

Next.js 15 (App Router, TypeScript) rebuild of wecansocialinnovators.in.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/page.tsx` — Home (animated gradient hero with nav)
- `app/our-work/page.tsx` — all 25 projects, filterable (`components/ProjectList.tsx`)
- `app/internship/page.tsx` — internship programmes and application form
- `app/media-pr/page.tsx` — media management & PR
- `lib/data.ts` — all page content (projects, team, testimonials, programmes)
- `lib/site.ts` — contact details, nav links, social links
- `app/globals.css` — design tokens and styles
- `public/images/` — photos and logo from the current site

## Forms

There is no backend yet. `components/ContactForm.tsx` opens the visitor's email app
with the message addressed to info@wecansocialinnovators.in. Replace its submit
handler with an API route or form service when one is available.

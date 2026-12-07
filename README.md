# Germah Consulting Group — website (2026 redesign)

SvelteKit 2 · Svelte 5 · Tailwind CSS 4 · TypeScript · Vercel

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # type + Svelte checks
npm run build      # production build (Vercel adapter)
```

## Contact form email

The form on `/contact` sends mail over SMTP. Copy `.env.example` to `.env` for local testing,
and set the same variables in **Vercel → Project → Settings → Environment Variables**:

| Variable     | Example                   |
| ------------ | ------------------------- |
| `SMTP_HOST`  | `mail.germahgroup.com`    |
| `SMTP_PORT`  | `465`                     |
| `SMTP_USER`  | `webform@germahgroup.com` |
| `SMTP_PASS`  | the mailbox password      |
| `CONTACT_TO` | `info@germahgroup.com`    |

Without them the form shows a polite "email or call us" message instead of failing silently.

## Where things live

- `src/lib/data/site.ts` — contact details, nav, sectors, lenders, partner logos, webmail link
- `src/lib/data/projects.ts` — all projects (add `summary`, `client`, `year`, `activities` as the client supplies them)
- `src/lib/data/company.ts` — mission, objectives, team, services
- `src/app.css` — brand colours and fonts (Tailwind `@theme`)
- `static/images/` — optimised photos and logos

Every page is prerendered to static HTML except `/contact` (server action).
"Years in the field" is calculated from 2010, so it updates itself.

## Content still needed from the client

- [ ] Which address is current (old contact page and footer differed)
- [ ] Asiimwe Brian's role; Joseph Byamukama's own bio
- [ ] Correct title for the Gulu project
- [ ] Summaries, clients, years and activities for each project
- [ ] Confirm "40+ projects" and "20+ clients"
# germah-III

# INNtelligent CRM website

The website of [INNtelligent CRM](https://inntelligentcrm.com/), a CRM for hotel sales teams. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Start

Needs Node 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command                       | What it does                                               |
| ----------------------------- | ---------------------------------------------------------- |
| `npm run dev`                 | Development server on http://localhost:3000                |
| `npm run build` / `npm start` | Production build / serve it                                |
| `npm run check`               | Lint, type check and format check (run it before a commit) |
| `npm run format`              | Format everything with Prettier                            |

## Where things are

| What                                          | File                                     |
| --------------------------------------------- | ---------------------------------------- |
| All words of the homepage                     | `src/config/home-content.ts`             |
| Company details, menus, footer, buttons       | `src/config/site.ts`                     |
| Every page: title, description, draft or live | `src/config/pages.ts`                    |
| Blog articles that are linked                 | `src/config/articles.ts`                 |
| The sections of the homepage, in order        | `src/app/page.tsx`                       |
| One file (and one style file) per section     | `src/components/home/`                   |
| Header, menus, footer                         | `src/components/layout/`                 |
| Colours, type sizes, spacing                  | `src/app/globals.css`                    |
| Photos, and where each one comes from         | `src/assets/`, `IMAGE-LICENSES.md` in it |

`/styleguide` shows every colour, type style and button. It is not indexed.

## Pages that are not written yet

A page with `draft: true` in `src/config/pages.ts` exists and is linked, says that its content is coming, and is kept out of search engines and the sitemap. Write its content, then delete that line.

## Before launch

- [ ] Set `NEXT_PUBLIC_SITE_URL` in the hosting environment
- [ ] Replace the drawn product screens and their sample data with real screenshots, if wanted
- [ ] Move the blog articles to the same addresses as today
- [ ] Connect the demo, contact, sign-up and waitlist pages to a form (today: phone and email)
- [ ] Install analytics: clicks on the main buttons are already recorded in `window.dataLayer`

Rules for changes, for people and AI agents: `AGENTS.md`.

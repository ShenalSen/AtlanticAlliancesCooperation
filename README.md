# Atlantic Alliances Cooperation website

Dark-themed company website built with Next.js (App Router), TypeScript, Tailwind CSS 4, Radix, Motion, React Hook Form, Zod and Resend.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build && npm start
```

## Change something

| I want to change | Look in |
| --- | --- |
| Address, phone, email, hours, social links, figures | `src/content/site.ts` (look for `TO REPLACE`) |
| Home page text | `src/content/home.ts` |
| Text of the inner pages | `src/content/pages.ts`, `src/content/freight.ts` |
| Products | `src/content/products.ts`, and the same order in `src/components/models/products.ts` |
| Client logos | `src/content/clients.ts` and `public/images/clients` |
| Photos and credits | `src/content/images.ts` and `public/images/photos` |
| Colours, text sizes, glass | `src/app/globals.css` (canvas colours: `src/components/models/draw.ts`) |
| Animated drawings | `src/components/models`, one file each, played by `model.tsx` |

`AGENTS.md` has the working rules, `DESIGN.md` the design, `CONTENT.md` the facts and `TESTING.md` the checks.

## Contact form

Copy `.env.example` to `.env.local` and fill in all three values. The sending domain must be verified in Resend. Until then the form tells visitors that nothing was sent and offers a pre-filled email. It reports success only after Resend accepts the message.

## Deploy

Import the repository into Vercel, add the three settings, and connect `www.atlanticaliances.com`. Do not use GitHub Pages, which cannot run the contact form.

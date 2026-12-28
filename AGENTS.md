# Rules for anyone, human or AI, working on this project

Website for **Atlantic Alliances Cooperation (Pvt) Ltd**. Start with `PROMPT.md`.

`next dev` may add its own block to this file. Leave that block alone and keep these rules outside it.

## Truth
1. `CONTENT.md` is the only source for company facts. Never invent facts, figures, clients, licences, locations or photos.
2. Missing facts are hidden or marked `TO CONFIRM`, then listed in your report.
3. The form reports success only when the message was really accepted for sending.
4. Say what you tested and what you did not. Never call something working because it should be.

## Design
5. Dark theme, with colours from `DESIGN.md` only. No loose hex values in components.
6. Blue is overseas and teal is Sri Lanka, in every drawing.
7. Text on blue or teal is dark, never white.
8. Each section, drawing and photo lives on one page. Check the table in `PROMPT.md` before adding one. Only Home may summarise.
9. No empty gaps, no half-cut top sections on desktop, no decoration without a purpose.
10. Every animation explains or guides, can be paused, and has a still version.

## Code
11. Read the current documentation for the installed version before using a framework feature. For Next.js, use `node_modules/next/dist/docs/` if it is there.
12. Strict TypeScript. No `any` without a reason in a comment.
13. Pages are server components by default. Use client components only where there is interaction.
14. Copy and facts live in `src/content/`, not in components.
15. Add a dependency only when it saves real work, and say why.
16. Secrets stay in server environment variables. Never commit `.env` files.

Suggested structure:

```text
src/app/                 pages, form endpoint, sitemap, robots
src/components/site/     menu, footer, page sections
src/components/ui/       buttons, fields, dialogs
src/components/models/   canvas drawings, one file each, and one shared player
src/content/             company facts, services, products, images, cookies
src/lib/                 validation, consent, motion preference, metadata
```

## Accessibility
17. Meet WCAG 2.2 AA: contrast, keyboard use, visible focus, labels, 44px tap targets.
18. Text is readable without JavaScript and never waits for an animation.
19. Each drawing has a short text description. Its meaning is also in the page text.

## Git and publishing
20. Do not commit, push, open a pull request, merge or deploy unless the owner asks. Approval for one action covers only that action.
21. Work on a branch. The owner merges.
22. Host on Vercel only.
23. Never share the owner's personal details with outside services.

## Working with the owner
24. Explain in plain words, with links and numbered steps. Avoid jargon.
25. Show the result: screenshots for layout, a short video for animation.
26. When the owner reports a problem, reproduce it first, then fix it and check the other pages for the same fault.
27. Finish every task with the checks in `TESTING.md`.

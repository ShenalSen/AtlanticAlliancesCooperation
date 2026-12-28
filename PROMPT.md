# Atlantic Alliances Cooperation (Pvt) Ltd: website build prompt

You are a senior full-stack developer and UI designer. Build a complete, production-ready, **dark-themed** corporate website for **Atlantic Alliances Cooperation (Pvt) Ltd**, a Sri Lanka-based importing and trading company.

Work from planning to tested result. Make sensible decisions where this brief is open, and record them. Ask only when a missing answer would block the work.

## 1. Read these first, in this order

| File | What it decides |
| --- | --- |
| `AGENTS.md` | Rules that always apply |
| `CONTENT.md` | Every fact and all supplied copy. **The only source for claims about the company** |
| `DESIGN.md` | Colours, type, layout, motion and the drawing for each page |
| `RESEARCH.md` | Industry background, sources and open legal questions |
| `TESTING.md` | What must pass before the work is called finished |
| `Context/` | Company profile (PDF) and logo files |

If two files disagree: `AGENTS.md`, then `CONTENT.md`, then this file, then `DESIGN.md`.

## 2. Goal

A visitor should understand within a few seconds that this company finds products abroad, brings them to Sri Lanka and delivers them. The main action is **sending an enquiry**.

Audience:
- Sri Lankan businesses that want to import a product
- Businesses that need freight, customs or delivery help
- Overseas suppliers looking for a partner in Sri Lanka

## 3. Technology

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript in strict mode |
| Styling | Tailwind CSS 4, colours defined once in `@theme` |
| Components | Radix primitives in the shadcn/ui style |
| Icons | Lucide |
| Animation | Motion (formerly Framer Motion); canvas for the large line drawings |
| Forms | React Hook Form and Zod, checked again on the server |
| Email | Resend, from the server only |
| Hosting | Vercel |

Use current stable versions and read their current documentation before coding. Do not add GitHub Pages: a static host cannot send the contact form.

## 4. Pages

| Page | Address | What only this page contains |
| --- | --- | --- |
| Home | `/` | Hero, the shipment journey, short previews that link to the other pages |
| Services | `/services` | Overview of all seven services |
| Sourcing and trade | `/services/sourcing-and-trade` | Global Sourcing, Import & Export |
| Freight forwarding | `/services/freight-forwarding` | Sea and air freight compared |
| Customs clearance | `/services/customs-clearance` | How documents and clearance work |
| Storage and delivery | `/services/storage-and-delivery` | Warehousing & Distribution, Logistics & Transportation, Door-to-Door Delivery |
| Products | `/products` | The nine listed commodities, each with an "Ask about this product" link |
| About Us | `/about` | Overview, market opportunity, four strengths |
| Why Choose Us | `/why-choose-us` | The five reasons |
| Contact | `/contact` | Enquiry form and contact details |
| Privacy Policy, Cookie Policy, Image Credits | `/privacy-policy`, `/cookie-policy`, `/image-credits` | |
| Not found | 404 | Helpful links |

The profile gives each service one sentence. Related services therefore share a page, so that no page is thin or padded. All seven service names stay visible in the menu, on `/services` and in the footer.

The profile has no values, process, history or team. **Do not create them.** The vision and mission on About Us are drafts the owner asked for (see `CONTENT.md`).

### Menu
Services (dropdown), Products, About Us, Why Choose Us, and a **Contact Us** button. The menu bar stays at the top while scrolling.

### Footer
Logo, one-line description, pages, services, contact details, Privacy Policy, Cookie Policy, Image Credits, Cookie Settings, pause-animations control, copyright. Show social links only once they are supplied.

## 5. Home page order

1. **Hero:** headline, one sentence, "Send an Enquiry" and "Explore Our Services", with the night-globe drawing. Fills the first screen.
2. **What we do:** the three portfolio areas: International Importing, Logistics Solutions, Global Sourcing. The client strip closes this section.
3. **The shipment journey:** source, freight, customs, storage, delivery. Each stage links to its service page.
4. **Products preview:** a few items and a link to all nine.
5. **Why choose us preview:** two or three reasons and a link.
6. **Closing call to action.**

Home may summarise. Inner pages must not repeat each other's sections, drawings or photos.

## 6. Contact form

Fields: name, company, email, phone, enquiry type, message. Enquiry types: product sourcing, freight, customs clearance, storage or delivery, supplier partnership, other. For freight enquiries, show optional fields for origin, destination and cargo. Opening the form from a product fills in that product.

- Validate in the browser and on the server. Add a hidden trap field and a rate limit against spam.
- Report success **only** after the email service accepts the message.
- When sending is not set up or fails, say clearly that nothing was sent, and offer a pre-filled email and the phone number.
- List the needed settings in `.env.example`. Never put a secret in browser code.

## 7. Cookies and privacy

- No analytics, advertising or tracking in the first version.
- No forced banner. A round cookie button at the bottom left and a footer link open the settings.
- Offer Accept All, Reject Optional and Save My Preferences. Visitors can change their mind at any time.
- Set no cookie until the visitor saves a choice. List only cookies that really exist.

## 8. Search and sharing

Unique titles and descriptions, canonical addresses, sharing images, sitemap, robots file, and Organization data built only from confirmed facts. Until the domain is confirmed, read it from one setting.

## 9. Order of work

1. Read everything, then write a short plan.
2. Build the colours, type, buttons, menu and footer.
3. Build Home and one service page. **Show both to the owner before building the rest.**
4. Build the remaining pages.
5. Build the form, cookie settings and policies.
6. Run everything in `TESTING.md` and fix what fails.
7. Give a final report: what was built, what was tested, what was not, and what the company still has to supply.

Do not commit, push, open a pull request or deploy unless the owner asks.

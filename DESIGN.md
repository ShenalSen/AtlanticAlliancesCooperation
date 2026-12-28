# Design: the night crossing (act as UI/UX DESIGNER / Dark themed website)

## 1. The idea

A dark ocean at night, with goods moving across it as light.

The logo has two rising arrows, one blue and one teal. They become the rule for the whole site:

> **Blue is the journey overseas. Teal is Sri Lanka.** When goods arrive, the line changes from blue to teal.

Every drawing follows this rule, so visitors learn it once and can read every page. It also matches the tagline: global connections (blue), local opportunities (teal). Always add a label or shape as well, because colour alone must not carry the meaning.

## 2. Colour

Blue and teal were sampled from the logo. Contrast was calculated against each background; WCAG AA needs 4.5 for normal text and 3 for controls and large text.

| Name | Hex | Use | On `night` | On `deep` | On `shelf` |
| --- | --- | --- | --- | --- | --- |
| `night` | `#07111F` | Page background | | | |
| `deep` | `#0D1B2E` | Alternate sections | | | |
| `shelf` | `#15283F` | Raised panels, menus, form fields | | | |
| `line` | `#25405F` | Decorative dividers only | 1.8 | 1.6 | 1.4 |
| `edge` | `#5F7896` | Borders of fields and buttons | 4.2 | 3.8 | 3.3 |
| `foam` | `#EAF1F8` | Headings and main text | 16.6 | 15.2 | 13.1 |
| `mist` | `#A9BACD` | Secondary text | 9.6 | 8.7 | 7.5 |
| `blue` | `#00AEFF` | Main buttons, overseas lines | 7.7 | 7.0 | 6.0 |
| `teal` | `#20B0B2` | Sri Lanka lines, arrival | 7.1 | 6.5 | 5.6 |
| `blue-text` | `#6CC8FF` | Links | 10.2 | 9.3 | 8.1 |
| `teal-text` | `#5ED1CF` | Teal words | 10.4 | 9.5 | 8.2 |
| `danger` | `#FF9B8F` | Form errors | 9.3 | 8.5 | 7.3 |

Rules:
- Text on blue or teal is always `night` (7.7 and 7.1). **White on them fails** (2.5 and 2.7).
- No pure black background and no pure white body text. Both feel harsh.
- Raise a panel by making it lighter, not by adding a shadow.
- Use blue and teal in small amounts. If everything glows, nothing stands out.
- One full-width light section (`foam` background, `night` text) is used on About Us, to give the eye a rest. A photo lies under the light layer, and the text sits on frosted white (`glass-light`).
- The site is dark by design. Set `color-scheme: dark` so scrollbars and form controls match. No light/dark switch in the first version.

### Glass (asked for by the owner)
- Glass is a dark tint, a bright top edge and blur. It is defined once, as `glass` in `globals.css`, with `glass-lit` for the chosen item.
- Used for: the floating menu bar and its dropdown, choices beside a drawing, panels on photos, the client strip, the form and second buttons.
- Use it only where something lies behind it. On a plain background it looks like a grey box.
- `liquid` is a clearer version with bright rims and a highlight that follows the pointer. It is used once, for Import and Export on the sourcing page. It needs a strong photo behind it.
- On the home page, "Three things we do for you" is a row of photo panels. The one pointed at opens and the others make room.
- In the home page panels, only the edge moves when one opens; resizing a photo on every frame makes it shiver. Import and Export keep the zoom and lift, because the owner prefers them.
- Text on glass is `foam`. Visitors who ask their device for less transparency get solid panels.

## 3. Type

- **Headings:** Montserrat, weight 600. It is the profile's typeface and suits the rounded logo lettering.
- **Body:** Source Sans 3, weight 400, 17px, line height 1.6. Smaller text is never below 15px, except the second line of the logo.
- **Sizes** are defined once in `globals.css`: `display-1` (home, up to 72px), `display-page` (up to 56px), `display-2` (up to 48px), `display-3` (up to 23px) and `lede` (up to 20px). The owner asked for restrained sizes, so do not raise them. If light text looks thin on dark, use weight 450.
- Host the fonts with the site (`next/font`).
- Headings in normal sentence case, not the profile's wide capitals. Keep text lines under about 70 characters.

## 4. Logo

| File in `Context/logo/` | Use |
| --- | --- |
| `logo-for-dark-backgrounds.png` | Footer and large uses: "COOPERATION (PVT) LTD" is white |
| `logo-for-light-backgrounds.png` | Light sections and documents |
| `mark.png` | Globe and arrows only: menu bar with the name set as text beside it, and browser icon |

The full logo is too tall for a menu bar. Never put it in a white box, recolour it or add a glow.

## 5. Layout

- Use the full width: maximum about 2080px, side padding `clamp(1.25rem, 4.5vw, 5.5rem)`.
- **On desktop, the top section of each main page fills the window exactly and runs behind the floating menu bar**, so the next section is never cut in half. Contact and policy pages go straight to their content.
- Sections that tell one idea should also be at least one screen tall on desktop.
- No empty areas. Fill space with a useful drawing, photo or larger type, not decoration.
- Vary the layout from section to section. Avoid row after row of equal cards.
- Photos fill their area edge to edge, or sit in a panel with even corners. Never round only one corner: it looks like a mistake. Curves from the logo's arrows belong in drawings and backgrounds.
- Panels have even, soft corners, and buttons are fully rounded.
- Do not reuse The Sailor website's look: no 60-degree stripes, no orange and green, none of its photos or text.

## 6. One drawing per page

Large animated line drawings on canvas, light lines on the dark background. Each explains something and appears on **one page only**.

| Page | Drawing | What it explains |
| --- | --- | --- |
| Home, hero | Night globe seen from space. Blue arcs rise from the horizon and turn teal as they land on Sri Lanka | What the company does, in one picture |
| Home, journey | One container followed through five stages as the visitor scrolls | How the services join up |
| Sourcing and trade | Many points of light; those that match the request brighten and link up | Matching a need to a supplier |
| Freight forwarding | Cross-section: a plane above, a ship below, same start and end. Visitors switch between air and sea | Speed against cost and volume |
| Customs clearance | Sheets of paper line up with a container, then a gate opens and the line turns teal | Why documents matter |
| Storage and delivery | A warehouse seen in outline; cartons go to shelves, then out along streets to doors | Storage, transport and door-to-door |
| Products | Each product drawn as a turning wire model, changing every 3 seconds. The list to choose from is hidden on phones and tablets | What can be sourced |
| About Us | Many lines from across the world meet at one point and spread out in Sri Lanka | The tagline |
| Why Choose Us | A bridge built in five parts, each above its card, with a lorry crossing from suppliers abroad to Sri Lanka | The company is the bridge, and five reasons hold it up |

The globe must not suggest real routes. Until source countries are confirmed, start the arcs beyond the horizon and add no place names except Sri Lanka.

Each drawing plays in stages that match the text beside it. Selecting a line of text plays that stage.

## 7. Motion

- Movement must explain or guide. Do not use the same reveal effect on every section.
- Content is readable before and without animation. Animate only position and opacity where possible.
- One visible pause control on each page with looping movement, plus one in the footer. It stops everything.
- For visitors who prefer reduced motion, show a finished still picture.
- Stop drawing when off screen. Aim for 60 frames per second on a mid-range phone.

## 8. Photos

- Prefer real company photos. Otherwise use licensed stock with dark or night scenes: ports at dusk, ships at sea, aircraft at night.
- Give them one treatment: slightly darkened, cool tone, with a `night` gradient where text sits on top.
- The profile's pictures are mostly about 735px wide and their licences are unknown. **Do not use them.**
- A photo must show what the words beside it say. Keep its own colours and lay a light see-through blue over it, about a quarter strength. Do not recolour a photo entirely in blue: the owner found that artificial.
- Never present stock photos as the company's own staff, vehicles or buildings. Avoid large logos of other companies.
- Use each photo once. Record author, licence and source for `/image-credits`.

## 9. Components

- **Main button:** `blue` fill, `night` text. **Second button:** `edge` outline, `foam` text.
- **Focus ring:** 3px `foam`, with a gap, visible on every background.
- **Form fields:** `shelf` fill, `edge` border, label always above. Errors use `danger`, an icon and words.
- **Cookie button:** 48px round, bottom left, `shelf` (dark blue) with an off-white cookie drawn in lines. It must not cover text on the first screen on desktop.
- **Client strip:** one glass strip at the end of "Three things we do for you", with no visible heading. All logos in `foam`, so they read as one set.
- **Tap targets:** at least 44px.

## 10. Avoid

Purple-blue gradients, neon glow on everything, glass on plain backgrounds, floating blobs, star fields, decorative slashes, small capital labels above every heading, equal rows of icon cards, and counters with invented numbers.

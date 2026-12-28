# Testing: what must pass

Run against the **production build**, not the development server. Run independent checks at the same time to save time, but do not skip any.

## Every change
- [ ] Lint, type check and production build pass without warnings
- [ ] The changed pages look right at 390, 1440 and 1920px. Look at the screenshots; do not only read the test output

## Before each release

**Layout**
- [ ] Widths 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560
- [ ] No sideways movement, tested **on a fresh load before scrolling**, with phone emulation, then while scrolling
- [ ] Top section ends exactly at the bottom of the window at 1024x768, 1280x720, 1366x650, 1440x800, 1536x730, 1920x1080 and 2560x1300
- [ ] The cookie button covers no text at the first screen of any page
- [ ] No section, photo or drawing repeats between inner pages

**Dark theme**
- [ ] Every text and control colour pair meets the contrast in `DESIGN.md`, including over photos and gradients
- [ ] No white flash while loading or changing page
- [ ] Browser autofill, dropdowns and scrollbars are dark and readable
- [ ] Logo and browser icon are clear on dark and light tabs
- [ ] Readable on a phone at low brightness and in daylight
- [ ] Printing gives dark text on white

**Accessibility**
- [ ] Automated check (axe) finds nothing on every page, on phone and desktop
- [ ] Everything works with the keyboard, and the focus ring is always visible
- [ ] Reduced motion shows finished still pictures
- [ ] The pause control stops all movement
- [ ] All text is readable without JavaScript
- [ ] Usable at 200% zoom

**Drawings**
- [ ] Stages match the text, loop cleanly and can be chosen by mouse and keyboard
- [ ] About 60 frames per second on desktop; smooth on a real mid-range phone
- [ ] Nothing is drawn while off screen

**Form**
- [ ] Empty and wrong entries give clear messages beside the field
- [ ] Not set up, failed and rate-limited each say that nothing was sent
- [ ] A real message arrives in the real inbox. **Until this is done, say it was not tested**
- [ ] A product link fills in the product

**Cookies**
- [ ] No cookie on arrival
- [ ] Accept, reject, save, change and withdraw all work and survive a reload
- [ ] The Cookie Policy lists exactly the cookies that exist

**Search and speed**
- [ ] Unique title and description on every page; one main heading each
- [ ] No broken links, missing files or console errors
- [ ] Main content within 2.5 seconds on a slow connection; layout shift below 0.1

**Content**
- [ ] Every claim can be found in `CONTENT.md`
- [ ] No `TO CONFIRM` text is visible to visitors
- [ ] Every stock photo is credited

## Before launch: the owner
- [ ] Answered the "Before launch" questions in `CONTENT.md`
- [ ] Confirmed licences for freight forwarding and customs clearance
- [ ] Had the policies reviewed by a qualified person
- [ ] Set up email sending and the domain in Vercel
- [ ] Checked the live site on their own phone

# Velani site redesign: shared brief

Everyone working on this redesign reads this first. It is the single source of truth for context.

## The job

Jose, the owner of VELANI LLC, looked at the current unpublished marketing site and called it "full AI slop". He wants a premium website that gets attention, looks different, and shows intention in every detail, with real motion and animation. He asked for every page to be redesigned. His words: "make sure EVERYTHING LOOKS GREAT AND IS IMPRESSIVE".

The site sells exactly three things and nothing else:

- **NEVORA** (available now): the product. Scheduling, a shared tablet time clock ("Clocker") with PINs, timecards, and pay calculation for small businesses that run on shifts (cafés, bakeries, restaurants, shops). Owners use it on the web; employees use it on their phones. English and Spanish.
- **Rondo** (included in NEVORA): the assistant for the business Owner. It answers questions from the workplace's own records, shows the source of each answer, and prepares changes that the Owner approves. Nothing changes without approval.
- **Relay** (in design, no release date, waitlist only): orders, a kitchen screen and inventory in one system. Concept screens only.

**VELANI LLC is the parent brand. NEVORA is the product.** The site lives at www.thevelani.com. The Velani mark is a four-petal "fan" symbol; NEVORA has its own wordmark.

## Hard facts (do not contradict; do not invent beyond these)

- NEVORA calculates pay from approved hours. It does **not** pay employees or file payroll taxes. The owner pays the team outside NEVORA.
- Trial: free for 30 days, no card. A person (Jose from Velani) replies within two business days and sets up the workplace with you. The single call to action everywhere is **"Request a free trial"**.
- Pricing: $19/month for up to 15 employees, $29/month for 16 to 30. One price per business. Owners are not counted.
- Support: Monday to Friday, 8 am to 9 pm ET, by email (support@thevelani.com), in English or Spanish.
- The sample workplace in all imagery is the fictional **Northside Café**; sample people: Carmen (Owner), Alexandra Rivera, Ana Colón, Dana Kim, Jordan Torres, Luis Medina.
- **Never** fabricate testimonials, customer logos, customer counts, ratings, awards, press, or statistics. No "trusted by" rows. No location callouts. No custom-software/website-building services.
- Rondo's style rule from the product: no sparkle, wand, robot or brain glyphs.

## What is wrong with the current site (inspection findings)

Contact sheets of the current pages: `ref/sheet-home-a.jpg`, `ref/sheet-home-b.jpg`, `ref/sheet-nevora.jpg`, `ref/sheet-rondo-relay.jpg`, `ref/sheet-rest.jpg` (paths relative to this file's folder).

1. **Pastel gradient skies on every page** (peach to lilac to pale blue, with film grain). This is the most recognizable AI-generated look of the last two years. Each page has a different wash with no reason behind it.
2. **Everything is centered and floats.** Tiny eyebrow, centered headline, centered sub-line, rounded white card: the same section repeated twenty times. No grid, no edges, no tension.
3. **Huge dead zones.** Whole viewports hold one line of text in an empty wash.
4. **System font, tight bold, everywhere.** No typographic voice. Nothing distinguishes a headline on this site from any template.
5. **Product drawn as small CSS devices** (glossy phone and laptop frames) instead of showing the product large and plainly. The drawn screens are also slightly behind the product's latest look.
6. **Generic component vocabulary:** pill buttons, soft-shadow cards, a three-card "bento", a four-dot "how it works" stepper, twin pricing cards.
7. **Motion is one idea** (the sky colour changes as you scroll). Nothing in the product moves, nothing responds.
8. The good part worth keeping: the **"Open to close"** idea, one Saturday at Northside Café told through real clock times (5:45 AM the schedule is published, 7:58 AM Alexandra clocks in, 12:30 PM Rondo finds cover, 4:00 PM timecards, 10:00 PM payroll is calculated). The copy is plain and honest. The story is right; the art direction is not.

## What the real product looks like today (ground truth, late Nov 2026 "Direction B")

Real captures: `ref/nevora/*.png|webp`, overview sheet `ref/sheet-real-product.jpg`. Tokens: `ref/nevora/b-tokens.css`.

- Teal `#0B6E69`; teal band gradient `linear-gradient(160deg,#0C726C,#0B6E69 40%,#08504C)` across the top of every app page; white cards with 22px corners overlapping the band; canvas `#F2F5F4`; ink `#111517`; secondary ink `#3F464B`; grey `#6A7176`; line `#ECEEEF`; amber status `#B8760F`/`#8A4B00`; near-black payday card `#17302D` to `#0C1918`; mint `#A9E2DA`; coral notification dot `#FF6B5E`.
- Inter in the app, JetBrains Mono for figures, Phosphor bold icons, light theme only.
- NEVORA wordmark: navy letters with a sky-blue triangle in the final A (`ref/nevora-wm-ink.png`, `ref/nevora-wm-white.png`, `ref/nevora/nevora-wordmark.png`).
- Velani mark and wordmark: `ref/velani-mark.svg`, `ref/velani-wordmark.svg`. Rondo lantern glyph: `ref/rondo-lantern.svg`.
- The captures use QA data and show the owner's real name ("Jose Natal") in the top bar. Fine for prototypes; the shipped site must show fictional Northside Café data only.

## Technical constraints of the real site (prototypes should respect them so the winner can ship)

- Vanilla HTML, CSS and JavaScript. No frameworks, no build-time CSS tools.
- **Strict Content Security Policy:** no external requests at all. No CDNs, no Google Fonts, no remote images. Fonts must be self-hosted `.woff2` files (open licence, e.g. from `@fontsource*` npm packages; the npm registry is reachable). No `<style>` blocks in the page (external `.css` files only); `style=""` attributes are allowed. No inline event handlers. Scripts are external files.
- It ships as an unpublished Shopify theme (static Liquid sections), so everything must work as plain files.
- Must work without JavaScript (content visible, links work), respect `prefers-reduced-motion`, keyboard focus visible, 44px touch targets, WCAG AA contrast, no horizontal scroll from 320px to 1920px.
- Every page has a Spanish twin, so layouts must tolerate text about 25% longer.
- Performance matters: transform/opacity animations, no layout thrash, no heavy libraries. Canvas or WebGL is allowed if it degrades gracefully and stays small.

## The bar

Think of the best product sites you know for craft: the ones where typography has a voice, the product is shown honestly and large, the layout has structure you can feel, and motion explains the product instead of decorating it. The result must not be mistakable for a template or for generated work. A café owner should understand in five seconds what NEVORA does and want to try it; a designer should want to screenshot it.

Avoid, unless the concept truly earns it: purple or pastel gradient washes, glassmorphism, glowing blobs, centered-everything stacks, generic bento grids, emoji, drawn SVG scenery, Inter/Roboto/system-ui as the display face, "Instrument Serif italic + Inter", fake stats, and decoration that does not come from the product's own world (shifts, clock times, timecards, pay, kitchens, mornings).

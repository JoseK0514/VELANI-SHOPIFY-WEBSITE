# Generated look vs premium craft: field notes for the NEVORA marketing redesign

Notes compiled 2 December 2026. Two kinds of evidence are used and kept apart:

- **Published commentary** (essays, studies, guidelines), cited by URL.
- **Direct inspection** of live homepages on 2 Dec 2026: static HTML plus up to 12 linked stylesheets per site were downloaded and string-matched for `@font-face` families, font files, `cubic-bezier()` values, transition durations and effect keywords. Counts are occurrences in shipped HTML/CSS, not rendered usage; they include unused rules and miss anything injected by JavaScript. Linear's main stylesheets were not captured, so its numbers are thin. Font files were also downloaded from Fontsource and read with fontTools for licence, axes and numeral features.

Constraint tags used below: **[CSP-OK]** fits a no-external-requests, self-hosted-fonts, vanilla HTML/CSS/JS Shopify theme; **[CSP-NO]** does not; **[CSP-CHECK]** depends on how the policy is written.

## 1. What are the most-cited tells of generated or templated landing pages, who has written about them, and what do they recommend instead?

### Takeaway
The tells are a small, stable set of defaults (one neutral sans for everything, a centred hero under a pill badge, indigo/purple gradients, identical icon-topped cards, stat rows, glass and glow), and the only measured study found 54% of 1,590 recent Show HN pages triggering two or more of them. The consistent advice is that banning individual items just moves the model to the next default (Space Grotesk, Instrument Serif, Geist), so the fix is a written, specific direction held across the whole site, not a blocklist.

### Cited Findings

**The one quantitative source**
- Adrian Krebs loaded Show HN landing pages in Playwright and ran deterministic DOM/CSS checks (no screenshots, no LLM judging). 22% (347) triggered 4+ patterns, 32% (508) triggered 2–3, 46% (735) triggered 0–1. He estimates 5–10% false positives from manual QA, and says of the result: "Is this bad? Not really, just uninspired." The post says "~1400" pages in one place and 1,590 in the results, and "16 patterns" while listing 18. — [Adrian Krebs, "Scoring Show HN submissions for AI design patterns", 20 Apr 2026](https://adriankrebs.ch/blog/design-slop/)
- His pattern list, verbatim. Fonts: "Inter used for everything, but especially the centered hero headlines"; "LLM tend to use certain font combos like Space Grotesk, Instrument Serif and Geist"; "Serif italic for one accent word in an otherwise-Inter hero". Colour: "VibeCode Purple"; "Perma dark mode with medium-grey body text and all-caps section labels"; "Barely passing body-text contrast in dark themes"; "Gradient everything"; "Large colored glows and colored box-shadows". Layout: "Centered hero set in a generic sans"; "Badge right above the hero H1"; "Colored borders on cards, on the top or left edge"; "Identical feature cards, each with an icon on top"; numbered 1-2-3 step sequences; "Stat banner rows"; "Sidebar or nav with emoji icons"; "All-caps headings and section labels". CSS: "shadcn/ui"; "Glassmorphism". — [Krebs](https://adriankrebs.ch/blog/design-slop/)
- A designer quoted in the same post: "colored left borders are almost as reliable a sign of AI-generated design as em-dashes for text". — [Krebs](https://adriankrebs.ch/blog/design-slop/)

**Why the defaults exist**
- The prg.sh essay (Oct 2025) attributes the purple default to Tailwind UI's demo colour: it says Adam Wathan apologised on X in August 2025 for making every Tailwind UI button `bg-indigo-500`, and that copied examples saturated training data. The essay paraphrases the tweet; the original was not checked here. Its list of tells: Inter/Roboto/Arial; purple or indigo accents on white; centred hero with CTA; "three boxes with icons arranged in a grid"; rounded corners on everything; shadows at "exactly 0.1 opacity"; subtle fades as the only motion. — [prg.sh, "Why Your AI Keeps Building the Same Purple Gradient Website", 26 Oct 2025](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- The same essay notes that telling a model to avoid Inter makes it converge on Space Grotesk instead. Its recommended direction: a dominant colour with sharp accents rather than "timid" palettes, weight contrast of 100/200 against 800/900, size jumps of 3x or more, and "one orchestrated page load with staggered reveals" in place of scattered micro-interactions. — [prg.sh](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- Rauno Freiberg, on why overused looks sour: purple "got watered down because almost everyone was using it, and our senses eventually developed a collective ick for it." — [Rauno Freiberg, "Novelty", Feb 2026](https://rauno.me/craft/novelty)

**Other lists (vendor or tool sources; treat as opinion)**
- 925Studios names four tells to audit: font, gradient, layout, headline. Quotes: "The blue-to-purple gradient is the single loudest AI tell in 2026"; "a row of three feature cards, rounded corners, soft shadow"; "thin, interchangeable line icons that could illustrate any product"; the headline "Build faster. Ship smarter."; "a gradient button that says 'Get Started.'" It also says "Inter is a genuinely excellent typeface" and locates the problem in Inter being unchosen. The page is promotional and carries two conflicting dates (14 Jun 2026 visible, 30 Nov 2026 in metadata). — [925Studios, "AI Slop Fonts and Gradients"](https://www.925studios.co/blog/ai-slop-design-tells)
- Hallmark (Nutlope's site generator) hard-bans, per a third-party summary of its rules: Inter, Roboto, Open Sans, Poppins, Lato, Work Sans, DM Sans, Montserrat and `system-ui`; purple-to-blue/pink hero backgrounds; gradient headlines via `background-clip: text`; three-column equal feature grids with icon above heading; full-viewport centred hero with one sentence and a CTA; an eyebrow label on every section; side-stripe cards; card-in-card; icon-tile feature cards; floating orbs; aurora-blob backgrounds; centred-everything composition; italic headers. Two-stop gradients are allowed "only to non-text elements" such as thin underlines and borders. Stated fix: "varied widths and typographic rhythm." — [Instagit summary of Nutlope/hallmark anti-patterns](https://instagit.com/Nutlope/hallmark/what-are-hallmarks-anti-patterns-including-banned-fonts-gradients-and-layout-patterns/)
- Conflict worth noting: Hallmark lists Instrument Serif (display) with Geist Sans (body) as an *approved* pairing, while Krebs lists Space Grotesk, Instrument Serif and Geist as the LLM font combos. — [Hallmark summary](https://instagit.com/Nutlope/hallmark/what-are-hallmarks-anti-patterns-including-banned-fonts-gradients-and-layout-patterns/); contradicted by [Krebs](https://adriankrebs.ch/blog/design-slop/)
- Creative Bloq ran "Why is this font suddenly everywhere?" (Daniel John, updated 18 Nov 2025) with the subtitle "Serifs are back in fashion (but the backlash has already started)". The body was truncated on fetch, so the font named and the designers quoted could not be confirmed. — [Creative Bloq](https://www.creativebloq.com/design/fonts-typography/serif-fonts-are-back-in-fashion-and-i-couldnt-be-happier)
- Bento grids: commentary found only as search snippets. One vendor post argues "the backlash isn't about bento, it's about copy-paste" and compares an equal-weight bento to writing a whole homepage in bold. — [BuildMVPFast, 2026](https://www.buildmvpfast.com/blog/bento-grid-helps-vs-hurts-conversion-2026)

**Evidence that the items are not tells on their own (direct inspection, 2 Dec 2026)**
- Inter ships on several sites held up as best in class: Linear preloads `InterVariable.woff2`; Attio ships Inter and Inter Display; Family, Amie, Raycast and Resend all declare Inter; Notion ships its own "NotionInter". — [linear.app](https://linear.app), [attio.com](https://attio.com), [family.co](https://family.co), [amie.so](https://amie.so), [raycast.com](https://www.raycast.com), [resend.com](https://resend.com), [notion.com/product/calendar](https://www.notion.com/product/calendar)
- Raycast's homepage ships Instrument Serif (four `@font-face` rules) next to Inter, Geist Mono and JetBrains Mono. — [raycast.com](https://www.raycast.com)
- Gradients and glass are heavy on respected sites: Stripe's homepage CSS contains `linear-gradient` 140 times and `background-clip:text` 24 times; Raycast contains `backdrop-filter` 62 times and `radial-gradient` 88 times. — [stripe.com](https://stripe.com), [raycast.com](https://www.raycast.com)
- The opposite pole also exists among respected sites: Harvest and Teenage Engineering have zero `linear-gradient`, zero `radial-gradient` and zero `backdrop-filter` in homepage HTML/CSS. — [getharvest.com](https://www.getharvest.com), [teenage.engineering](https://teenage.engineering)

### Inferences
- The tell is the *cluster and the defaultness*, not any single ingredient. Inter on Linear reads as chosen because it sits inside a strict system (Inter Display for headings, tuned spacing, restrained colour); Inter on a centred hero under a pill badge with three icon cards reads as nobody choosing.
- Anti-slop lists age within months. Instrument Serif went from recommended escape hatch to a listed tell between 2025 and April 2026; Geist and Space Grotesk followed the same path. A blocklist is therefore a weak brief. A positive direction (one typeface with a reason, one colour with a reason, one layout principle) survives longer.
- The highest-risk cluster for NEVORA specifically, given that it already has a navy/white identity: pill badge above a centred H1, a serif-italic accent word, three identical icon cards, a stat banner, coloured left-border cards, all-caps eyebrow on every section. Each is individually harmless; three or more together is what Krebs's "High" tier measures.
- Stat banner rows are both a listed tell and the most common place for invented numbers. If NEVORA has no verified customer or usage figures, the section should not exist. Verifiable product facts (what the pay calculation handles, which rules are covered) can carry the same slot without any claim about adoption.
- Section rhythm (hero, logo bar, three cards, stats, testimonials, pricing, FAQ, CTA band, each centred with an eyebrow) is implied by the Krebs and Hallmark lists but neither source states the full sequence as a tell; this is my reading.

### Gaps
- No Hacker News discussion thread or It's Nice That, Smashing or Codrops article on the "AI look" was retrieved; a news-site summary of the Krebs study returned HTTP 410.
- The Creative Bloq pieces on Instrument Serif and on AI brands and serifs were truncated, so no designer quotes on Instrument Serif are available. The claim that it is "overused" rests on Krebs and on search snippets.
- No source measured whether visitors trust or convert less on pages with these tells. The harm is asserted by commentators, not demonstrated.
- Emoji as icons is listed by Krebs only for sidebars and nav; nothing sourced covers emoji in headings or feature lists.
- Fake testimonials and invented stats are mentioned in passing by search snippets ("A look fixes the look. It does not fix invented numbers") but no substantive source was retrieved.

## 2. Which product marketing sites are cited as best in class, and what specific techniques does each use? Which galleries show current high-end patterns?

### Takeaway
The sites inspected share four habits rather than a look: a typeface that is licensed or custom-drawn and used with a clear role split (sans for UI and headings, one serif or mono for contrast), few motion curves reused everywhere, heavy investment in small typographic controls (`text-wrap`, tabular numerals, reduced-motion variants), and headlines of two to six plain words. The scheduling competitors inspected cluster on free geometric sans faces with a handwriting accent font and "all-in-one" headlines, which leaves a clear gap for NEVORA.

### Cited Findings

All rows below are direct inspection on 2 Dec 2026 unless a separate source is cited. Foundry names for commercial faces are from general knowledge and were not verified.

**Typeface roles and layout devices, site by site**
- **Linear**: preloads `InterVariable.woff2`; transition tokens of 160ms. H1 "The product development system for teams and agents"; section H2s are short noun phrases ("Intake and integrations", "Planning and monitoring", "Build, review, and ship"). — [linear.app](https://linear.app)
- Linear's own account of its 2024 redesign: Inter Display for headings "to add expression", regular Inter for everything else; theme generation moved from HSL to LCH with each theme defined by three variables (base, accent, contrast) instead of 98; blue in the chrome was reduced for a "more neutral, timeless appearance"; labels, icons and buttons were aligned vertically and horizontally to "reduce visual noise". Dated 28 Mar 2024, about the app UI rather than the marketing site. — [Linear, "How we redesigned the Linear UI"](https://linear.app/now/how-we-redesigned-the-linear-ui)
- **Stripe**: one family, `sohne-var` (Söhne variable, commercial), with Source Code Pro for code. Dominant easing `cubic-bezier(.25,1,.5,1)` (88 occurrences), dominant duration .3s (90). `prefers-reduced-motion` appears 184 times, `text-wrap: balance/pretty` 62 times, `animation-timeline`/`scroll-timeline` 16 times, `tabular-nums` 13 times. H1 "Financial infrastructure to grow your revenue." — [stripe.com](https://stripe.com)
- **Vercel**: Geist Sans variable, Geist Mono, and five Geist Pixel display variants (Square, Grid, Circle, Triangle, Line). Mostly `cubic-bezier(.4,0,.2,1)` at 150–200ms. `text-wrap` 34, `tabular-nums` 20, `prefers-reduced-motion` 35. H1 "Agentic Infrastructure". — [vercel.com](https://vercel.com)
- **Mercury**: Arcadia text and display (variable) for UI and headings, Tiempos Headline in light italic, regular and medium italic for editorial contrast, IBM Plex Mono for data. Slower, more cinematic motion than the others: `cubic-bezier(.16,0,.13,1)` (15) and `cubic-bezier(.2,1,.4,1)` (10), with durations from .3s up to 1s. H1 "Radically different banking". — [mercury.com](https://mercury.com)
- **Ramp**: Lausanne (commercial) for display, IBM Plex Sans for text, IBM Plex Mono. Dominant easing `cubic-bezier(.16,1,.3,1)` (29), dominant duration .3s. Three `<video>` elements. H1 "Time is money. Save both." — [ramp.com](https://ramp.com)
- **Attio**: Inter for text, Inter Display (medium, semibold, bold) for headings, Tiempos Text serif used 17 times as the contrast voice, JetBrains Mono. Durations cluster at 150–300ms. `tabular-nums` 25. — [attio.com](https://attio.com)
- **Raycast**: Inter, Instrument Serif, Geist Mono, JetBrains Mono, plus VT323 pixel face. Dominant easing `cubic-bezier(.23,1,.32,1)` (21), dominant duration .3s (83). The glow-and-glass dark look in its densest form (`backdrop-filter` 62, `radial-gradient` 88). H1 "Your shortcut to everything." — [raycast.com](https://www.raycast.com)
- **Basecamp**: Graphik (commercial, 12 styles) plus a handwritten face named "Sharpie", Martian Mono and Monaspace Radon. Almost no motion: a single 0.15s transition and no `cubic-bezier` at all in homepage CSS. H1 is a full sentence ("Manage any project, coordinate every team. Master your company with Basecamp."); H2s are conversational ("How about a quick demonstration?", "Remember when companies cared about service?", "Have a great day!"). — [basecamp.com](https://basecamp.com)
- **Harvest** (closest category to NEVORA: time tracking): Muoto variable (commercial) for everything, with Besley, an OFL serif, as the contrast face. Zero gradients and zero `backdrop-filter` in homepage HTML/CSS; transitions almost all 0.2s; one `<video>`. H1 "Turn hours into profit". — [getharvest.com](https://www.getharvest.com)
- **Family**: a custom face named "Family" (Regular, Medium, SemiBold) with LFE Sans and Inter. One easing, `cubic-bezier(0.19,1,0.22,1)`, with durations of 100–220ms. Every section heading is a short two-beat statement at H1 level: "Send, receive, swap. All in one place.", "Wallet activity you can understand." — [family.co](https://family.co)
- **Things**: no webfonts at all; the stack is `ui-sans-serif,-apple-system,BlinkMacSystemFont,Roboto,sans-serif`. Two gradients, transitions of 100–200ms, one `<video>`. H2s: "Simply Powerful", "Get Things, Get Done". — [culturedcode.com/things](https://culturedcode.com/things/)
- **Teenage Engineering**: custom faces only (TE20/TE40 files with `UniversTE` family names, TechnoType, and novelty faces). Zero gradients, zero `backdrop-filter`, zero `cubic-bezier`. No H1 or H2 in server HTML. — [teenage.engineering](https://teenage.engineering)
- **Notion Calendar**: NotionInter for UI, Lyon Text serif, iA Writer Mono, Die Grotesk, Termoli, and a hand-drawn "NotionHand". One gradient on the page; `text-wrap` 65 times. H1 "It's time." — [notion.com/product/calendar](https://www.notion.com/product/calendar)
- **Amie**: Inter with Averia Serif Libre (OFL) as the display voice. Tailwind-default easing (`cubic-bezier(.4,0,.2,1)` 34 times at .15s) plus overshoot curves `cubic-bezier(.2,.7,.64,1.1)` and `cubic-bezier(0,1.45,.41,1)` for playful moments. Page title is now "Amie - AI Note Taker". — [amie.so](https://amie.so)
- **Cal.com**: Cal Sans variable for display. Dominant easing `cubic-bezier(.22,1,.36,1)` (21). `tabular-nums` 157 times. The H1 has product UI set inside the sentence: "Where people [Intro call · 30m · Booked] find the time to meet". H2 "Finding a time took a week of emails. Now it's one link." — [cal.com](https://cal.com)
- **Resend**: Domaine serif for display, ABC Favorit, Inter, Commit Mono (OFL). `view-transition` appears 12 times and `scroll-timeline`/`animation-timeline` 8 times. H1 "Email for developers". — [resend.com](https://resend.com)
- **Descript**: font variables named `gamuth-display`, `booton` and `brett`; H1 is the search term "AI Video Editor". — [descript.com](https://www.descript.com)
- **PostHog**: custom "RoundHog" family; section H2s label themselves honestly ("Social proof", "Shameless CTA"). — [posthog.com](https://posthog.com)
- **Arc**: no longer a live reference. arc.net now serves "A farewell to Arc", stating Arc sunsets on 22 December 2026 with a transition to Dia. The page still ships Marlin Soft SQ, ABC Favorit Mono, Exposure VAR, ABC Oracle, Söhne Breit and EB Garamond, with overshoot easing `cubic-bezier(.3,1.5,.5,1)`. — [arc.net](https://arc.net)
- **Rauno Freiberg's site**: one custom face plus JetBrains Mono, one easing (`cubic-bezier(.2,.8,.2,1)`) at 200ms. — [rauno.me](https://rauno.me)

**What NEVORA's direct category looks like (same inspection)**
- When I Work: Source Sans Pro; all-caps headings ("ALL-IN-ONE WORKFORCE MANAGEMENT SOFTWARE", "BUILT TO SCALE", "READY IN MINUTES, NOT MONTHS"). — [wheniwork.com](https://wheniwork.com)
- Deputy: Poppins with Caveat handwriting; H1 "Make shift work simpler, faster, and more profitable"; H2 "From chaos to confidence, join the thousands of businesses thriving with Deputy". — [deputy.com](https://www.deputy.com)
- Homebase: Plus Jakarta Sans, Druk display, JetBrains Mono and Covered By Your Grace handwriting; H1 "Schedule. Manage. Pay. All from one easy app."; H2 "AI Assistants with real impact." — [joinhomebase.com](https://joinhomebase.com)
- 7shifts: a custom "7sans", Inter Tight and Nanum Pen Script handwriting. — [7shifts.com](https://www.7shifts.com)

**Craft rules published by the people behind these sites**
- Vercel's Web Interface Guidelines: "Adjust ±1px when perception beats geometry"; every element aligns intentionally to a grid, baseline, edge or optical centre; shadows use at least two layers (ambient and direct); "Child radius ≤ parent radius & concentric so curves align"; semi-transparent borders with shadows for edge clarity; `tabular-nums` for comparisons; "Tidy rag & line breaks"; curly quotes; the single "…" character; non-breaking spaces to glue units and names; preload and subset fonts. — [Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines)
- Rauno Freiberg: keep roughly 90% of an experience familiar and about 10% novel, borrowing film's three-colour rule; "Novelty is the equivalent of an exclamation mark"; "Make most things familiar, do something unexpected." — [Rauno Freiberg, "Novelty", Feb 2026](https://rauno.me/craft/novelty)

**Galleries (search snippets only; secondary)**
- A 2026 roundup describes SiteInspire as typography- and layout-focused with fewer motion-heavy examples, Awwwards as the award route for experimental sites, Land-book as landing pages only and sortable by industry, and points to SaaSFrame, Saaspo and Land-book for SaaS marketing pages. One source says Godly has been renamed "Recent"; another 2026 list still calls it Godly. — [SaaSUI, "Best SaaS Landing Page Design Inspiration Sites (2026)"](https://www.saasui.design/best-saas-landing-page-inspiration); [InspoAI, "Best Godly Alternatives"](https://www.inspoai.io/blogs/godly-alternatives)

### Inferences
- **Role split is the repeatable device.** Mercury (Arcadia + Tiempos Headline + Plex Mono), Attio (Inter + Tiempos Text + JetBrains Mono), Harvest (Muoto + Besley), Notion Calendar (NotionInter + Lyon Text + iA Writer Mono), Resend (Favorit + Domaine + Commit Mono): each has one working sans, one contrast voice used sparingly, and often a mono for data. For a pay-calculation product the mono or tabular face has an obvious job: hours, rates and totals.
- **Motion budgets are tiny.** Family and Rauno use one curve; Basecamp, Things and Teenage Engineering use essentially none. The sites with the most curves (Raycast, Amie) are also the ones whose look has been most cloned.
- **Typographic controls are where the money shows.** `text-wrap: balance/pretty` counts (Notion 65, Stripe 62, Vercel 34), `tabular-nums` (Cal.com 157, Attio 25, Vercel 20) and reduced-motion variants (Stripe 184) are invisible in a screenshot and absent from templates. All are plain CSS. **[CSP-OK]**
- **Harvest is the most transferable reference** for NEVORA: same buyer (small business owner), adjacent job (time to money), a flat page with no gradients or glass, a four-word outcome headline, and a sans plus OFL serif pairing that could be reproduced legally.
- **Cal.com's inline-UI headline** (real product chips set inside the H1 sentence) is a strong way to show product large without a framed screenshot, and is buildable in static HTML/CSS. A NEVORA equivalent would set a real shift block or a pay line inside the sentence. **[CSP-OK]**
- **The category gap.** Competitors share free geometric sans faces (Poppins, Plus Jakarta Sans, Source Sans), a handwriting accent font, "all-in-one" framing and rule-of-three headlines. A restrained sans with a serious numeral style, no handwriting accent, and a specific two-beat headline would separate NEVORA from all four at a glance.
- **Commercial faces cannot be copied.** Söhne, Tiempos, Arcadia, Lausanne, Graphik, Muoto, Lyon, Domaine, ABC Favorit, Druk and Aeonik all need paid web licences. **[CSP-NO unless licensed for self-hosting]** Open-licence stand-ins are covered in section 3.
- Hosted product video on Shopify is served from Shopify's CDN domain, which a "no external requests" policy may or may not count as external. **[CSP-CHECK]** Third-party embeds (YouTube, Loom, Wistia, Spline, Rive or Lottie runtimes from a CDN) do not fit. **[CSP-NO]**

### Gaps
- No Awwwards jury notes, SiteInspire or Godly listings were opened, so "current high-end B2B patterns" from galleries is unverified. The session has a Mobbin connector (`search_screens`, `search_sections`) that was not used; it would give direct pattern evidence.
- Screenshots were not taken, so claims about how large the product is shown, grid columns, and visible grid lines on Linear, Stripe and Vercel could not be checked from markup alone.
- Linear's widely repeated details (weight 510, Berkeley Mono, tight negative tracking on display sizes) come from unofficial "design.md" extraction sites and were not confirmed in the CSS captured here.
- Family's, Things' and Teenage Engineering's reputations as designer favourites are assumed from the brief; no article ranking them was retrieved.
- Arc's former marketing site would need an archive snapshot to study.

## 3. Which open-licence typefaces are respected and not yet overused, and which are now overused?

### Takeaway
Everything below is OFL-1.1 on Fontsource and self-hostable as woff2 of roughly 17–56KB per variable latin file. The overused set in 2026 is Inter-for-everything, Poppins, Montserrat, DM Sans, Plus Jakarta Sans, Manrope, Space Grotesk and the Instrument Serif italic accent, with Geist now also flagged; the less-worn candidates with proper tabular numerals, which matter for a pay product, are Hanken Grotesk, Schibsted Grotesk, Funnel Sans/Display, Host Grotesk, Familjen Grotesk, IBM Plex Sans, Bricolage Grotesque, Source Serif 4, Newsreader and Besley.

### Cited Findings

**Named as overused or as generator defaults**
- Inter for everything; Space Grotesk, Instrument Serif and Geist as LLM combos; a serif italic accent word in an Inter hero. — [Krebs, Apr 2026](https://adriankrebs.ch/blog/design-slop/)
- Inter, Roboto, Open Sans, Poppins, Lato, Work Sans, DM Sans, Montserrat, `system-ui`. — [Hallmark summary](https://instagit.com/Nutlope/hallmark/what-are-hallmarks-anti-patterns-including-banned-fonts-gradients-and-layout-patterns/)
- Inter, Roboto, Open Sans, Lato; Space Grotesk as the fallback models converge on. — [prg.sh, Oct 2025](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- Creative Boom's April 2026 survey of designers' most-used faces lists Poppins ("one of the most downloaded Google Fonts"), Inter, Open Sans and Roboto as ubiquitous, and names Bricolage Grotesque (Mathieu Triay; "exaggerated ink traps that give character at display sizes") and Inclusive Sans (Olivia King, 2025, built on accessibility research) as newer free picks. Most of its list is commercial (Helvetica Now, Futura Now, Avenir, Druk, Degular, Trim Poster, Aeonik). — [Creative Boom, "15 typefaces designers love to use in 2026", 15 Apr 2026](https://www.creativeboom.com/tools/15-typefaces-designers-cant-stop-using-or-admiring-in-2026/)
- In NEVORA's own category: Poppins (Deputy), Plus Jakarta Sans (Homebase), Source Sans Pro (When I Work), Inter Tight (7shifts). — [deputy.com](https://www.deputy.com), [joinhomebase.com](https://joinhomebase.com), [wheniwork.com](https://wheniwork.com), [7shifts.com](https://www.7shifts.com)

**Licence, axes and numerals, measured from the Fontsource latin subset on 2 Dec 2026**

Licence from the Fontsource API (`api.fontsource.org/v1/fonts/{id}`); axes from `api.fontsource.org/v1/variable/{id}`; numeral behaviour read from the font file with fontTools. "Tabular by default" means all ten digits share one advance width with no feature switched on. — [Fontsource](https://fontsource.org/)

| Family | Role | Axes | Digits by default | `tnum` feature | File |
|---|---|---|---|---|---|
| Hanken Grotesk | text/UI sans | wght, ital | tabular | not needed | 33KB |
| IBM Plex Sans | text/UI sans | wght, wdth, ital | tabular | not needed | 44KB |
| Familjen Grotesk | text/display sans | wght (400–700), ital | tabular | yes | 18KB |
| Funnel Sans | text sans | wght (300–800), ital | tabular | yes | 17KB |
| Funnel Display | display sans | wght (300–800) | tabular | yes | 17KB |
| Host Grotesk | text/display sans | wght (300–800), ital | tabular | not needed | 19KB |
| Rethink Sans | text sans | wght (400–800), ital | tabular | not needed | 34KB |
| Schibsted Grotesk | text/display sans | wght (400–900), ital | proportional | yes | 45KB |
| Bricolage Grotesque | display sans | wght, wdth, opsz | proportional | yes | 40KB |
| Instrument Sans | text/display sans | wght (400–700), wdth, ital | proportional | yes | 29KB |
| Figtree | text sans | wght (300–900), ital | proportional | yes | 19KB |
| Public Sans | text sans | wght, ital | proportional | yes | 26KB |
| Onest | text sans | wght | proportional | yes | 32KB |
| Mona Sans / Hubot Sans | display sans | wght, wdth, ital | proportional | yes | 38KB / 47KB |
| Atkinson Hyperlegible Next | text sans | wght (200–800), ital | proportional | yes | 33KB |
| Geist | text/UI sans | wght, ital | proportional | yes | 28KB |
| Inter | text/UI sans | wght, opsz, ital | proportional | yes | 47KB |
| Source Serif 4 | text/display serif | wght, opsz, ital | tabular | yes | 49KB |
| Newsreader | text/display serif | wght, opsz, ital | tabular | yes | 56KB |
| Besley | slab-leaning serif | wght (400–900), ital | proportional | yes | 35KB |
| Literata | text serif | wght, opsz, ital | proportional | yes | 51KB |
| Fraunces | display serif | wght, opsz, SOFT, WONK, ital | proportional | **absent in subset** | 35KB |
| Instrument Serif | display serif | none (400 only) | proportional | **absent** | 20KB |
| Young Serif / Gloock | display serif | none (400 only) | proportional | yes | 26KB / 25KB |
| Geist Mono | mono | wght, ital | tabular | n/a | 22KB |
| JetBrains Mono | mono | wght, ital | tabular | n/a | 39KB |
| Martian Mono | mono | wght, wdth | tabular | n/a | 23KB |
| Commit Mono | mono | static 200–700 | tabular | n/a | 47KB |
| IBM Plex Mono | mono | static 100–700 | tabular | n/a | 14KB |

- No `tnum` in the Fontsource latin subset, so weaker for hours and pay figures: Albert Sans, DM Sans, Libre Franklin, Parkinsans, Wix Madefor Display, Inclusive Sans, Fraunces, Instrument Serif. — [Fontsource](https://fontsource.org/)
- Open faces already used by respected sites: Besley (Harvest), Averia Serif Libre (Amie), Commit Mono (Resend), JetBrains Mono (Attio, Raycast, Rauno), IBM Plex Sans and Mono (Ramp, Mercury), Martian Mono (Basecamp), Geist (Vercel). — [getharvest.com](https://www.getharvest.com), [amie.so](https://amie.so), [resend.com](https://resend.com), [attio.com](https://attio.com), [ramp.com](https://ramp.com), [mercury.com](https://mercury.com), [basecamp.com](https://basecamp.com), [vercel.com](https://vercel.com)
- Font loading practice from Vercel's guidelines: preload critical fonts to avoid flash and layout shift, and subset with `unicode-range`. — [Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines)

### Inferences
- **Shortlist for a navy/white scheduling and pay product.** Text and UI: Hanken Grotesk or IBM Plex Sans (tabular digits without any CSS, so schedule grids and pay tables align by default), or Schibsted Grotesk with `font-variant-numeric: tabular-nums` for more character. Display: Funnel Display, Familjen Grotesk, Host Grotesk or Bricolage Grotesque at a tight optical size. Contrast serif, used sparingly and upright: Source Serif 4 or Newsreader (both have an optical-size axis and tabular digits), or Besley for a sturdier ledger feel with a precedent at Harvest. Data: Geist Mono, Martian Mono or IBM Plex Mono.
- **Avoid for this job:** Instrument Serif (one weight, no tabular figures, and a listed tell), Fraunces for anything numeric, Space Grotesk, and any handwriting accent face since three of four category competitors already use one.
- **Stand-ins for the commercial faces seen above** (my judgement, not sourced): Söhne or Graphik feel → Hanken Grotesk, Schibsted Grotesk or Geist; Tiempos Text or Lyon Text → Source Serif 4, Newsreader or Literata; Muoto → Familjen Grotesk or Host Grotesk; Lausanne → Funnel Sans; Domaine → Gloock or Young Serif at display sizes only.
- Geist is a judgement call: technically excellent and OFL, but it is on Krebs's list and is Vercel's brand face, so it will read as "Vercel-like" to developers. Small-business owners are unlikely to notice.
- Self-hosting two variable files (one sans with italic, one serif or mono) lands around 60–110KB of woff2 from the measured sizes, which is comfortably within a performance budget. **[CSP-OK]** A Google Fonts `<link>`, Adobe Fonts or any hosted font CSS is **[CSP-NO]**.
- Subsets drop features. The Fontsource latin build of Inter exposes only `tnum pnum frac calt`, without the slashed zero and stylistic sets the upstream release has. If a slashed zero or alternate digits are wanted for pay figures, build the subset from the upstream OFL release rather than taking the Fontsource file.

### Gaps
- No practising-designer source ranking *underused* open typefaces for 2025–2026 was found; roundups retrieved were SEO lists. The "not yet overused" judgement rests on absence from the overuse lists and from the sites inspected.
- Fontshare faces (Satoshi, General Sans, Switzer, Zodiak, Cabinet Grotesk) are often recommended, but their licence could not be confirmed as OFL: the licence page rendered no text to the fetcher, and Switzer and Zodiak returned 404 from the Fontsource API. Treat as not cleared until someone reads the licence.
- Cal Sans and Uncut Sans licences were not individually reviewed beyond the Fontsource API reporting OFL-1.1 for Uncut Sans.
- Rendering quality at small sizes on Windows was not tested for any face.

## 4. Which motion patterns are meaningful versus decorative, and what timing and easing do the best sites use?

### Takeaway
The published rule is that motion must explain cause and effect or mark a rare moment, stay under about 300ms for interface feedback, ease out, animate only `transform` and `opacity`, and ship a reduced-motion variant; the inspected sites follow it with one or two strong ease-out curves at 150–300ms. Marketing sequences that demonstrate the product may run longer, and a one-time staged page load is endorsed while repeated entrance effects are not.

### Cited Findings

**Rules**
- "Only animate when it clarifies cause & effect or when it adds deliberate delight." Prefer CSS, then the Web Animations API, then JavaScript libraries. Prioritise `transform` and `opacity`. "Animations are cancelable by user input." "Anchor motion to where it 'physically' starts." Never `transition: all`; list properties explicitly. "Avoid autoplay except for muted, non-essential loops." Prefer `<video autoplay muted loop playsinline>` to GIFs, with a still alternative under reduced motion. — [Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines)
- "Your animations should also usually be shorter than 300ms." `ease-out` as default because it "starts fast and slows down at the end". "Never animate keyboard initiated actions." Only `transform` and `opacity`, since "If our animations won't run at 60 frames per second, everything else we've talked about becomes useless." CSS and WAAPI are hardware-accelerated where `requestAnimationFrame` libraries are not. Raycast's 500ms enter animation is given as a counter-example. — [Emil Kowalski, "Great Animations"](https://emilkowal.ski/ui/great-animations)
- Kowalski's standards file adds numbers. Easing by job: enter and exit use ease-out; on-screen movement uses ease-in-out; hover and colour use ease; constant motion is linear; never ease-in on UI. Strong curves: ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)`, drawer `cubic-bezier(0.32, 0.72, 0, 1)`. Durations: button press 100–160ms; tooltips 125–200ms; dropdowns 150–250ms; modals and drawers 200–500ms; marketing or explanatory motion "can be longer" with no number given. Never scale from 0; start at 0.9–0.97 with opacity 0. Press feedback `scale(0.97)` over 160ms. Stagger 30–80ms between items, and stagger "must never block interaction". Hover scale gated behind `(hover: hover) and (pointer: fine)`. — [emilkowalski/skills, STANDARDS.md](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md)
- Frequency rule from the same file: seen 100+ times a day, no animation; tens of times a day, remove or greatly reduce; occasional, standard animation; rare or first-time, delight is allowed. — [STANDARDS.md](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md)
- Reduced motion means keeping opacity and colour transitions and removing transform-based movement: "fewer and gentler animations, not none." — [STANDARDS.md](https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/STANDARDS.md)
- Staged page load is a one-time event. Rauno Freiberg's examples: a staggered first-load animation that does not replay when navigating away and back; a welcome transition shown only after login, with reloads appearing instantly. "The less rewarding or satisfying any novel visual or motion treatment on it becomes" the more often it is seen. — [Rauno Freiberg, "Novelty", Feb 2026](https://rauno.me/craft/novelty)
- Decorative default named as a tell: subtle fades and hover effects as the only motion; recommended instead, "one orchestrated page load with staggered reveals". — [prg.sh, Oct 2025](https://prg.sh/ramblings/Why-Your-AI-Keeps-Building-the-Same-Purple-Gradient-Website)
- Conflict on duration: Kowalski's ceiling is 300ms for UI, while an older web.dev article gives 200–500ms for ease-outs (search snippet; the article predates 2024 and was not opened). — [Kowalski](https://emilkowal.ski/ui/great-animations); contradicted by [web.dev, "Choosing the right easing"](https://web.dev/articles/choosing-the-right-easing)

**What the sites ship (direct inspection, 2 Dec 2026)**
- Dominant curve and duration: Stripe `cubic-bezier(.25,1,.5,1)` at .3s; Ramp `cubic-bezier(.16,1,.3,1)` at .3s; Raycast `cubic-bezier(.23,1,.32,1)` at .3s; Cal.com `cubic-bezier(.22,1,.36,1)` at .2s; Family `cubic-bezier(0.19,1,0.22,1)` at 100–200ms; Linear 160ms; Vercel `cubic-bezier(.4,0,.2,1)` at 150–200ms; Harvest 0.2s; Things 100–200ms. — [stripe.com](https://stripe.com), [ramp.com](https://ramp.com), [raycast.com](https://www.raycast.com), [cal.com](https://cal.com), [family.co](https://family.co), [linear.app](https://linear.app), [vercel.com](https://vercel.com), [getharvest.com](https://www.getharvest.com), [culturedcode.com/things](https://culturedcode.com/things/)
- Mercury is the slow outlier, with `cubic-bezier(.16,0,.13,1)` and durations up to 1s. — [mercury.com](https://mercury.com)
- Overshoot curves appear only on playful consumer-leaning sites: Amie `cubic-bezier(0,1.45,.41,1)`, Arc `cubic-bezier(.3,1.5,.5,1)`. — [amie.so](https://amie.so), [arc.net](https://arc.net)
- Scroll-driven CSS (`animation-timeline` or `scroll-timeline`) appears on Stripe (16), Resend (8), Mercury (3) and Attio (2); `view-transition` appears on Resend (12) and Cal.com (3). — [stripe.com](https://stripe.com), [resend.com](https://resend.com), [mercury.com](https://mercury.com), [attio.com](https://attio.com), [cal.com](https://cal.com)
- Reduced-motion handling is extensive on the best sites (Stripe 184 mentions, Vercel 35, Cal.com 26, Ramp 20) and absent from homepage CSS on Deputy and When I Work. — [stripe.com](https://stripe.com), [vercel.com](https://vercel.com), [deputy.com](https://www.deputy.com), [wheniwork.com](https://wheniwork.com)

**Platform support for the CSS-only techniques**
- `animation-timeline` (scroll-driven animations): MDN's banner reads "Newly available. Since October 2026, this feature works across the latest devices and browser versions. This feature might not work in older devices or browsers." — [MDN, animation-timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline)
- `@view-transition` (cross-document transitions): "Limited availability. This feature is not Baseline because it does not work in some of the most widely-used browsers." With `navigation: auto`, both documents must opt in, be same-origin, and have no cross-origin redirect. — [MDN, @view-transition](https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition)

### Inferences
- **The curves are the same family.** Stripe's is the common easeOutQuart, Ramp's and Family's are easeOutExpo, Raycast's and Cal.com's are easeOutQuint (Raycast's exact value matches Kowalski's recommended ease-out). A single token such as `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` with 160ms for feedback and 240–300ms for reveals would put NEVORA inside the range every inspected site uses. Curve names are my labelling.
- **Meaningful for NEVORA, in priority order:** (1) product-behaviour animation that shows the product's own logic: a shift dragged onto a rota, a clock-in stamping a time, hours rolling up into a pay total; (2) a number that visibly computes from inputs, where the ticker *is* the explanation of pay calculation, set in tabular figures so digits do not jitter; (3) one staged hero load, once per session; (4) scroll-linked progress through a single worked example (schedule → clock → pay) rather than fade-ups on every section.
- **Decorative noise to drop:** fade-up-on-scroll applied to every block, hover lift on every card, parallax blobs, animated gradient borders, cursor-follow glows, looping marquees of logos, count-up stats that animate numbers with no causal input. A count-up on an unverified statistic also draws attention to a claim that should not be there.
- **All of the meaningful set is buildable under the policy.** CSS transitions and keyframes, `IntersectionObserver` to add a class once, and WAAPI are vanilla. **[CSP-OK]** Scroll-driven CSS is newly Baseline, so wrap it in `@supports (animation-timeline: view())` with a static fallback. **[CSP-OK as progressive enhancement]** Cross-document view transitions need no JavaScript and suit same-origin Shopify page navigations, but are not Baseline, so they must be purely additive. **[CSP-OK as progressive enhancement]**
- **Does not fit:** GSAP, Motion (Framer Motion), Lenis, Lottie or Rive loaded from a CDN **[CSP-NO]**; the same libraries vendored into theme assets are technically possible but contradict "vanilla" and the CSS-first rule. Kowalski's `--transform-origin` popover trick comes from React component libraries and needs a hand-written equivalent.
- If the policy's `style-src` forbids inline styles, staggers should be driven by classes or `:nth-child` delays in the stylesheet rather than `style="--i:3"` attributes in Liquid. **[CSP-CHECK]** Setting properties through the CSSOM from script is normally allowed where inline attributes are not, but confirm against the actual header.
- A once-per-session hero sequence can be gated with `sessionStorage` so it does not replay on back-navigation, matching Rauno's examples. **[CSP-OK]**

### Gaps
- No source gives durations for marketing or explanatory sequences; Kowalski says only that they "can be longer". Mercury's 0.6–1s values are the only data point.
- No web.dev or Codrops case study on scroll-linked storytelling or number tickers was retrieved, so "number tickers are meaningful when causal" is my inference.
- Browser-by-browser support tables for scroll-driven animations and view transitions were not read (MDN banners only).
- Curve and duration counts say what is in the CSS, not which element uses which; hero sequences driven by JavaScript are invisible to this method.

## 5. What writing habits make marketing copy sound machine-written, and what do respected product sites do instead?

### Takeaway
The catalogued tells are structural more than lexical: "not X, but Y" pivots, triplets, significance words that claim importance without stating a fact, and weightless imperative pairs like "Build faster. Ship smarter." Respected sites write a two-to-six-word headline with a concrete noun and an outcome, label buttons with the actual action, and in several cases use plain conversational sentences as headings; note that in 2026 "agentic era" phrasing has become its own sameness even among the best-regarded sites.

### Cited Findings

**Catalogued tells**
- Negative parallelisms: "Not only … but also …", "It's not …, it's …", "Not X, but Y", "no …, no …, just …". Rule of three. Avoidance of plain "is/has": "serves as", "stands as", "boasts", "features", "offers". — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Vocabulary by era, per the same page: 2023 to mid-2024 "delve", "crucial", "pivotal", "landscape", "tapestry", "testament", "vibrant", "intricate", "meticulously"; mid-2024 to mid-2025 "align with", "enhance", "fostering", "highlighting", "showcasing"; from mid-2026 "leverage", "foster", "prioritize", "quietly", "steady", "dependable", "matters", "practical", "clearer". Also flagged: "robust", "deep dive", "showcase", and significance claims such as "a crucial/pivotal role", "evolving landscape", "valuable insights". — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Vague attribution ("Industry reports", "Experts argue") and formatting tells (excess bold, markdown residue). The page has a heading "Overuse of em dashes (2022–September 2026)" and notes later model output uses more full stops and commas. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Caveats from the same page: clusters matter and a single word is often coincidence; human writing shows the same patterns and is converging on them; surface fixes miss the underlying problem. — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- An engagement analysis of 1,000+ content-marketing URLs reportedly found most "tells", em dashes included, had little effect on performance, with "not only … but also" constructions the exception. The article returned HTTP 403, so this is from the search summary only. — [Search Engine Land, AI writing tics engagement study](https://searchengineland.com/ai-writing-tics-engagement-study-470051)
- Design-side copy tells: the headline "Build faster. Ship smarter."; a gradient button reading "Get Started"; "a hero section that could belong to any of ten thousand other products". — [925Studios](https://www.925studios.co/blog/ai-slop-design-tells)
- All-caps headings and section labels, a badge above the H1, and numbered 1-2-3 steps are listed as generated-page patterns. — [Krebs, Apr 2026](https://adriankrebs.ch/blog/design-slop/)

**What respected sites write (direct inspection, 2 Dec 2026)**
- Short outcome headlines with a concrete noun: "Turn hours into profit" (Harvest); "Time is money. Save both." (Ramp); "Your shortcut to everything." (Raycast); "It's time." (Notion Calendar); "Email for developers" (Resend); "Radically different banking" (Mercury). — [getharvest.com](https://www.getharvest.com), [ramp.com](https://ramp.com), [raycast.com](https://www.raycast.com), [notion.com/product/calendar](https://www.notion.com/product/calendar), [resend.com](https://resend.com), [mercury.com](https://mercury.com)
- Before-and-after stated as fact: "Finding a time took a week of emails. Now it's one link." — [cal.com](https://cal.com)
- Feature headings that name the thing: "See your schedule at a glance", "Built-in scheduling", "Work across time zones" (Notion Calendar); "Send, receive, swap. All in one place.", "Wallet activity you can understand." (Family). — [notion.com/product/calendar](https://www.notion.com/product/calendar), [family.co](https://family.co)
- A human speaking: "How about a quick demonstration?", "Remember when companies cared about service?", "We asked our customers: 'What changed for the better since you switched to Basecamp?'", "Have a great day!" — [basecamp.com](https://basecamp.com)
- Self-aware section labels: "Social proof", "Shameless CTA". — [posthog.com](https://posthog.com)
- The premium set is not immune. "It's not about saving time." (Raycast H2) and "Don't just take our word for it" (Descript H2) are the catalogued pivot and a stock phrase. — [raycast.com](https://www.raycast.com), [descript.com](https://www.descript.com)
- The 2026 convergence: "Agentic Infrastructure" (Vercel H1); "Welcome to agentic revenue." (Attio H1); "Building banking for the agentic era" (Mercury); "One platform for the agentic era" (Ramp); "The product development system for teams and agents" (Linear H1). — [vercel.com](https://vercel.com), [attio.com](https://attio.com), [mercury.com](https://mercury.com), [ramp.com](https://ramp.com), [linear.app](https://linear.app)
- Category clichés in NEVORA's market: "ALL-IN-ONE WORKFORCE MANAGEMENT SOFTWARE", "READY IN MINUTES, NOT MONTHS", "BUILT TO SCALE" (When I Work); "simpler, faster, and more profitable", "From chaos to confidence" (Deputy); "All from one easy app", "AI Assistants with real impact." (Homebase). — [wheniwork.com](https://wheniwork.com), [deputy.com](https://www.deputy.com), [joinhomebase.com](https://joinhomebase.com)
- Customer counts on the inspected sites are specific figures attributed to the company itself: "Loved by 73,000 businesses" (Harvest meta description), "150,000+ small businesses" (Homebase), "Trusted by 200,000+ workplaces" (When I Work). — [getharvest.com](https://www.getharvest.com), [joinhomebase.com](https://joinhomebase.com), [wheniwork.com](https://wheniwork.com)

**Published microcopy rules**
- Active voice; specific button labels ("Save API Key" rather than "Continue"); numerals for counts; sentence case on marketing pages; curly quotes; the "…" character; non-breaking spaces between a number and its unit; never mix 0 and 2 decimal places for currency in one context; "Don't just state what went wrong—tell the user how to fix it." — [Vercel, Web Interface Guidelines](https://vercel.com/design/guidelines)

### Inferences
- **A working test for each NEVORA line:** could a competitor paste it onto their site unchanged? "Schedule. Manage. Pay." could; "Turn hours into profit" mostly could not; a line that names the actual mechanism (rounding rules, overtime thresholds, break deductions, whatever the product really computes) could not at all. Specificity is the only reliable separator, since vocabulary lists go stale within a model generation.
- **Patterns to strike on sight in this redesign:** "not just X, it's Y" and "X, not Y" tag lines; three-adjective or three-verb runs; "all-in-one", "seamless", "effortless", "powerful", "streamline", "leverage", "built to scale", "from chaos to …"; imperative pairs ("Work smarter. Pay faster."); "Trusted by teams everywhere" without a number that can be evidenced; "Get Started" where the button could name the real action instead (for example "See a sample pay run", if that is what it opens). "Seamless", "effortless" and "all-in-one" are my additions from the competitor pages, not from a cited list.
- **Numbers.** Every inspected competitor leads with a customer count. NEVORA must not imitate the device unless the figure is real and can be substantiated. Honest substitutes that still read as confident: a worked example with real arithmetic shown on the page, a named pilot customer who has consented, the plain fact of what the product does, or nothing. An empty testimonial slot is better left out than filled with a composite. This follows the project rule against fabricated social proof and the repository instruction to label preview outcomes truthfully.
- **Format for pay and time figures** should follow Vercel's rules: one decimal convention for currency per context, tabular numerals, non-breaking space between a number and its unit ("7.5 h"), real minus and multiplication signs in any shown arithmetic. These details are cheap in a Liquid theme and are exactly what templates miss.
- **Voice precedent.** Basecamp shows that a small-business audience tolerates, and seems to reward, full conversational sentences as headings. That register suits a Velani parent brand speaking to owner-operators better than the clipped developer-tool voice of Linear or Vercel.
- **"AI" positioning.** If NEVORA has no agent feature, the 2026 "agentic" vocabulary should stay off the page entirely; it is both a new cliché and a claim that needs backing.
- Em dashes are a weak signal on their own by the one data-based source, but they are the most publicly recognised tell, so sparing use costs nothing.

### Gaps
- The Search Engine Land study could not be opened; its sample, method and effect sizes are unverified.
- No essay by a named copywriter or brand writer on machine-sounding SaaS copy was retrieved; the Wikipedia catalogue is about encyclopaedic prose, not marketing, and transfers only by analogy.
- Headings were read from server HTML only. Body copy, button labels and pricing-page language on the reference sites were not reviewed, so the microcopy comparison is thin.
- NEVORA's real product facts (what the pay calculation covers, whether any customer figures or testimonials exist and are cleared for use) were outside this brief and decide most of the copy recommendations above.

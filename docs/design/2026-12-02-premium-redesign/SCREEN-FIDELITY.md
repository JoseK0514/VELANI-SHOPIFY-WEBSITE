# NEVORA screen fidelity audit

Audit date: December 2, 2026. Read-only. Nothing under `/home/user/VELANI-SHOPIFY-WEBSITE` or `/home/user/josek0514/nevora` was changed.

Path shorthand used below:

- `N/` = `/home/user/josek0514/nevora/` (branch `nevora-release-ready`)
- `V/` = `/home/user/VELANI-SHOPIFY-WEBSITE/`
- `S/` = `/tmp/claude-0/-home-user-VELANI-SHOPIFY-WEBSITE/517d1bc8-bcc7-5ed9-93a3-c93831efa5f6/scratchpad/`

Replica captures (Playwright, deviceScaleFactor 2) are in `S/fidelity/replica-*.png`.

## Read this first: three facts that change the rebuild

1. **Several reference captures are older than the product.** `S/ref/nevora/owner-home-1440.png` is from November 18. The product had two "premium passes" on November 20 and 21 that changed buttons, status labels, counts, glass and the Owner Home. Where a capture and the source disagree, the source (`N/src`) and the "Current direction" part of `N/DESIGN.MD` (lines 356 to 942) are right. Newest trustworthy captures: `N/docs/product/review-2026-11-21-qa/claude-cloud-session/jose-screenshots/owner-phone-five-screens.webp` (Nov 21), `N/docs/product/review-2026-11-21-qa/claude-cloud-session/employee-scan-390/*.png` (Nov 21), `N/docs/handoffs/2026-12-01-sign-in-evidence/after/*.webp` (Dec 1), the Clocker captures of Nov 24.
2. **What changed on November 20 and 21 (all of it is missing from the replicas):**
   - Buttons have **10px corners** (8px at the 36px size). They are not pills. Source: `N/src/app/b-tokens.css:52`, `N/src/app/app/b-foundation.css:1114-1122`. Exceptions that stay pill shaped: the sign-in page's buttons, the desktop band shortcut pills, the search field, glass location pills, the "Open" chip in the schedule grid, segmented controls.
   - Secondary buttons are **white with a hairline and a small shadow**. The tinted teal pill is retired. Source: `N/src/app/b-tokens.css:95`.
   - Status labels are **a 6px colour dot and words**, not a filled pill. Source: `N/src/components/owner-b/owner-b.css:700-721`. The only place a status keeps a pill is on the teal band, where it is a white pill.
   - Counts beside a card title are **plain grey numerals**, no circle or pill. Source: `N/src/components/owner-b/owner-b.css:708`. The sidebar count and the tab badge are the only teal count pills.
   - Glass inside the signed-in app is **8% white**, not 12%. Source: `N/src/components/owner-b/owner-b.css:666`. Clocker and sign-in keep 12%.
   - Owner Home's "On now" card became **"Today"**: three figures, an hourly staffing bar chart, then people rows. Four shortcuts sit on the band on desktop. Source: `N/src/components/owner-b/home-b.tsx:524-545`, `N/DESIGN.MD:839-848`.
   - Icons inside tinted circles are Phosphor **duotone**; everywhere else Phosphor **bold**; the current tab or sidebar item uses the **fill** weight.
   - Date ranges are closed with an en dash and no spaces: "Nov 2–8", never "Nov 2 – 8".
   - Every page uses the same teal band. The dark "ink" band on Payroll and Pay is retired; the ink gradient survives only on the payday tile.
   - The success mark is a **solid green disc with a white tick**, a soft halo and a glow, not an outlined ring.
3. **The product writes durations as "8 h 02", "167 h 44", "30 min"**, never "8:02" or "167:44". It writes clock times as "7:58 AM" and ranges as "8:00 AM – 4:00 PM" (en dash with spaces). The schedule grid alone uses the compact "8a – 4p".

---

# True current UI

All colours are literal values resolved from `N/src/app/b-tokens.css`. Font is **Inter** everywhere (self-hosted; the replicas use a system stack). Figures are Inter with `font-variant-numeric: tabular-nums`; I did not find JetBrains Mono on any of the screens below.

## 0. Tokens (`N/src/app/b-tokens.css`)

| Token | Value | Line |
|---|---|---|
| teal | `#0B6E69` | 7 |
| teal 50 | `#E8F3F1` | 7 |
| teal pressed | `#095E5A` | 91 |
| ink | `#111517` | 7 |
| ink 2 | `#3F464B` | 7 |
| grey | `#6A7176` | 7 |
| grey on a fill | `#5E666B` | 12 |
| line | `#ECEEEF` | 7 |
| canvas | `#F2F5F4` | 7 |
| quiet fill | `#F0F2F3` | 8 |
| field edge / chevron grey | `#838A8F` | 15 |
| amber ink / amber 50 / amber solid | `#8A4B00` / `#FDF3E4` / `#B8760F` | 8, 18 |
| red / red 50 | `#B42318` / `#FDECEA` | 8 |
| green ink / green 50 / green solid | `#1D6B45` / `#E7F4EC` / `#239A6D` | 8, 18 |
| coral (unread dot) | `#FF6B5E` | 9 |
| band | `linear-gradient(160deg, #0C726C 0%, #0B6E69 40%, #08504C 100%)` | 22 |
| band solid (top bar) | `#0C726C` | 23 |
| band ink | `linear-gradient(150deg, #17302D 0%, #0C1918 100%)` | 24 |
| on band / on band 2 | `#FFFFFF` / `rgb(255 255 255 / 0.86)` | 25 |
| glass / glass edge | `rgb(255 255 255 / 0.12)` (8% in the signed-in app) / `rgb(255 255 255 / 0.16)` | 26-27 |
| elevation 1 (cards) | `0 0 0 1px rgb(16 40 38 / 0.05), 0 1px 2px rgb(16 40 38 / 0.06), 0 12px 28px -12px rgb(16 40 38 / 0.18)` | 30 |
| elevation 2 (sheets) | `0 0 0 1px rgb(16 40 38 / 0.06), 0 2px 4px rgb(16 40 38 / 0.08), 0 24px 48px -16px rgb(16 40 38 / 0.32)` | 31 |
| teal glow (primary buttons) | `0 6px 14px -6px rgb(11 110 105 / 0.6)` | 34 |
| white button surface edge | `0 0 0 1px rgb(16 40 38 / 0.12), 0 1px 2px rgb(16 40 38 / 0.08)` | 95 |
| segmented thumb shadow | `0 1px 2px rgb(16 40 38 / 0.10), 0 2px 6px rgb(16 40 38 / 0.16)` | 106 |
| done halo / done glow | `rgb(35 154 109 / 0.14)` / `0 6px 14px -6px rgb(35 154 109 / 0.55)` | 97 |
| radii | card 22px, field 14px, small 10px, button 10px, small button 8px, pill 999px | 49, 52 |
| type roles (size/line) | display 30/36, figure 24/30, title 20/26, title small 17/22, body 15.5/22, body small 14.5/20, meta 13.5/18, caption 12.5/16, count 12 | 60-67 |
| spacing | gutter 14px, card inset 18px (22px on desktop) | 82 |
| button heights | 36, 44, 48 (on the band), 52 | 104 |
| icon sizes | chip 12, inline 16, lead 18, control 20, state 22, tab 24, finish 28 | 101 |
| frames | wide 1080px, reading 812px, form 560px | 111 |

## 1. Exact CSS for the shared parts

Copy these. Selectors are simplified; values are the product's.

### 1.1 Teal band

Source: `N/src/components/owner-b/owner-b.css:104-109`.

```css
.band {
  position: relative; isolation: isolate; color: #FFFFFF;
  padding: 60px 0 60px;                 /* phone; add the safe-area top inset */
  background: linear-gradient(160deg, #0C726C 0%, #0B6E69 40%, #08504C 100%);
}
.band::after {                          /* faint ruled lines, strongest in the middle */
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-image: linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px);
  background-size: 100% 28px;
  -webkit-mask-image: linear-gradient(transparent, #000 40%, transparent);
          mask-image: linear-gradient(transparent, #000 40%, transparent);
}
```

No radial highlights on the app band. (Clocker is the one exception, section 9.) Band heights on desktop (`N/src/app/b-tokens.css:114-118`): a plain page's band ends at 196px, a page with a back link or sub-line at 224px, a page with a segmented control at 296px; Owner Home's band ends at 383px. Cards overlap the band's lower edge: `margin-top: -40px` on phones, 52px on desktop Home.

Band text (`N/src/components/owner-b/owner-b.css:116-133`):

```css
.band h1        { font-size: 30px; line-height: 36px; font-weight: 700; letter-spacing: -0.03em; text-wrap: balance; }
.band h1.big    { font-size: 34px; line-height: 40px; }          /* Owner Home on phones */
@media (min-width: 768px) { .band h1 { font-size: 32px; line-height: 38px; } }   /* owner-b-desktop.css */
.band .eyebrow  { font-size: 15.5px; line-height: 20px; font-weight: 500; color: rgb(255 255 255 / 0.86); }
.band .sub      { margin-top: 2px; font-size: 14px; line-height: 19px; color: rgb(255 255 255 / 0.86); }  /* 15.5/21, margin-top 4px on desktop */
.band .date     { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; color: #fff; } /* CalendarBlank bold 15px; b-foundation.css:288 */
.band .title    { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; padding: 14px 20px 0; }
.band .row      { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 14px 20px 0; }
```

### 1.2 Glass stat tiles

Source: `N/src/components/owner-b/owner-b.css:112, 135-145, 666`. One glass strip, divided by hairlines; the tiles are **not** separate boxes.

```css
.glass { background: rgb(255 255 255 / 0.08); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.16);
         -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
.live  { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr);
         margin: 16px 20px 0; border-radius: 18px; overflow: hidden; }
.live > div { display: flex; flex-direction: column; gap: 2px; min-height: 64px; padding: 12px 14px; }
.live > div + div { box-shadow: inset 1px 0 0 rgb(255 255 255 / 0.14); }
.live .l { display: flex; align-items: center; gap: 6px; font-size: 12.5px; line-height: 16px; color: #fff; white-space: nowrap; }
.live .v { font-size: 24px; line-height: 30px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.live .v small { font-size: 14px; font-weight: 500; }            /* the "/5" after "3" */
.dot       { width: 7px; height: 7px; border-radius: 4px; }
.dot.live  { background: #7EF0C7; box-shadow: 0 0 0 3px rgb(126 240 199 / 0.25); }
.dot.warn  { background: #FFC46B; }
```

On desktop Home the strip and the shortcuts share one row: `display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); column-gap: 20px; align-items: end` (`N/src/app/app/owner-b-home.css:323`).

### 1.3 White cards, card header, rows

Source: `N/src/components/owner-b/owner-b.css:178-239, 708`.

```css
.stack { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 12px;
         margin-top: -40px; padding: 0 14px 22px; }
.card  { overflow: hidden; border-radius: 22px; background: #FFFFFF;
         box-shadow: 0 0 0 1px rgb(16 40 38 / 0.05), 0 1px 2px rgb(16 40 38 / 0.06), 0 12px 28px -12px rgb(16 40 38 / 0.18); }
.card-h { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 44px; padding: 12px 18px 2px; }
.card-h h2 { display: flex; align-items: center; gap: 8px; font-size: 17px; line-height: 22px; font-weight: 700; letter-spacing: -0.01em; color: #111517; }
.card-h .count { font-size: 13.5px; line-height: 18px; font-weight: 600; color: #6A7176; }   /* plain numeral */
.card-h a      { min-height: 44px; display: inline-flex; align-items: center; font-size: 14px; font-weight: 600; color: #0B6E69; }
.card-h .meta  { font-size: 14px; color: #6A7176; }
.card-body { padding: 4px 18px 16px; }
/* desktop: the 18px insets become 22px; two columns are 2fr / 1fr with a 20px gap */

.row { display: flex; align-items: center; gap: 12px; min-height: 64px; padding: 12px 18px; }
li + li > .row, .row + .row { box-shadow: inset 0 1px 0 #ECEEEF; }
.row .t { font-size: 15.5px; line-height: 22px; font-weight: 600; color: #111517; }
.row .s { font-size: 13.5px; line-height: 18px; color: #6A7176; }
.row .end b { font-size: 15.5px; line-height: 20px; font-weight: 700; }
/* trailing chevron: Phosphor CaretRight bold, 16px, #838A8F */
```

Avatars and icon circles (`N/src/components/owner-b/owner-b.css:250-283`):

```css
.av { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 600; }
/* each person gets a soft tinted background and darker initials, set per person; no white avatars */
.av.on   { box-shadow: inset 0 0 0 2px #239A6D, inset 0 0 0 4px #FFFFFF; }   /* clocked in: ring INSIDE the circle */
.av.late { box-shadow: inset 0 0 0 2px #B8760F, inset 0 0 0 4px #FFFFFF; }
.av.open { border: 1.5px dashed #9AA3A8; background: #fff; }                 /* open shift, shows "+" */
.ico { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; }  /* glyph 18px duotone */
.ico.teal  { background: #E8F3F1; color: #0B6E69; }
.ico.amber { background: #FDF3E4; color: #8A4B00; }
.ico.red   { background: #FDECEA; color: #B42318; }
.ico.green { background: #E7F4EC; color: #1D6B45; }
.ico.grey  { background: #F0F2F3; color: #3F464B; }
```

### 1.4 Buttons

Source: `N/src/components/owner-b/owner-b.css:154-176, 713-719`; `N/src/app/app/b-foundation.css:1099-1122`.

```css
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px;
       min-height: 36px; padding: 0 14px; border-radius: 8px;
       font-size: 14px; line-height: 18px; font-weight: 600; }
.btn.row-action { min-height: 44px; border-radius: 10px; }              /* 44px in list rows; desktop: padding 0 18px, 14.5px/20px */
.btn.teal  { background: #0B6E69; color: #fff;
             box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.16), 0 6px 14px -6px rgb(11 110 105 / 0.6); }
.btn.teal:hover, .btn.teal:active { background: #095E5A; }
.btn.white-surface { background: #FFFFFF; color: #111517;               /* every secondary button ("Find cover", "Done") */
             box-shadow: 0 0 0 1px rgb(16 40 38 / 0.12), 0 1px 2px rgb(16 40 38 / 0.08); }
.btn.white-surface:hover { background: #F7F9F9; }  .btn.white-surface:active { background: #F0F3F3; }
.btn.on-band-white { min-height: 40px; padding: 0 16px; border-radius: 10px; background: #fff; color: #0B3B38;
             font-size: 14.5px; font-weight: 700; box-shadow: 0 8px 18px -8px rgb(0 0 0 / 0.45); }   /* 48px tall on the band at 768px and up */
.btn.glass { color: #fff; background: rgb(255 255 255 / 0.08); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.16); backdrop-filter: blur(12px); }
.btn.full  { min-height: 52px; padding: 0 22px; border-radius: 10px; font-size: 16px; line-height: 22px; width: 100%; }
.btn:disabled { background: #F0F2F3; color: #8C9397; box-shadow: none; }
/* press: transform: scale(0.96) */
```

### 1.5 Status label (what used to be the amber status pill)

**Current** (`N/src/components/owner-b/owner-b.css:700-721`): no fill, no edge.

```css
.chip { display: inline-flex; align-items: center; height: 22px; padding: 0; background: none; box-shadow: none;
        font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; color: #3F464B; }
.chip::before { content: ""; width: 6px; height: 6px; border-radius: 50%; margin-inline-end: 6px; background: #838A8F; }
.chip.amber::before { background: #B8760F; }
.chip.green::before { background: #239A6D; }
.chip.red::before   { background: #B42318; }
.chip.teal::before  { background: #0B6E69; }
/* on the teal band only: a white pill */
.band .chip { padding: 0 8px; border-radius: 999px; background: #FFFFFF; color: #111517; }
/* quiet status text in rows ("Clocked in", "On break"): */
.status { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; line-height: 18px; font-weight: 500; color: #6A7176; }
.status i { width: 6px; height: 6px; border-radius: 50%; background: #239A6D; }
```

**Retired pill, for reference only** (`N/src/components/owner-b/owner-b.css:290-297`, what the November 18 captures show): `height: 22px; padding: 0 8px; border-radius: 999px; background: #FDF3E4; color: #8A4B00; box-shadow: inset 0 0 0 1px #EBD8C0; font: 600 12px/16px Inter;` with an optional 6px `#B8760F` dot. Do not use it.

### 1.6 Dark payday card

Source: `N/src/components/owner-b/owner-b.css:320-333`; `N/src/app/app/owner-b-home.css:150`; markup `N/src/components/owner-b/home-b.tsx:650-664`.

```css
.payday { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 14px;
          padding: 18px; border-radius: 22px; color: #FFFFFF;
          background: radial-gradient(80% 120% at 100% 0%, rgb(63 179 168 / 0.35), transparent 60%),
                      linear-gradient(150deg, #152A28 0%, #0C1918 100%);
          box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.06), 0 18px 36px -18px rgb(5 30 28 / 0.7); }
.payday .top  { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.payday .k    { font-size: 13.5px; font-weight: 600; color: rgb(255 255 255 / 0.86); }      /* "Scheduled payday"; captures show sentence case */
.payday .when { font-size: 13.5px; line-height: 18px; font-weight: 500; color: rgb(255 255 255 / 0.86); }  /* "In 6 days": plain text, not a chip */
.payday .due  { padding: 4px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; color: #FFD596; background: rgb(255 196 107 / 0.14); } /* only "Open now" keeps a chip */
.payday .big  { font-size: 30px; line-height: 34px; font-weight: 700; letter-spacing: -0.025em; }           /* "Friday, Nov 13" */
.payday .m    { margin-top: -8px; font-size: 13.5px; color: rgb(255 255 255 / 0.86); }                      /* "Pay period Nov 2–8" */
.payday .r2   { display: flex; justify-content: space-between; gap: 12px; font-size: 13.5px; color: rgb(255 255 255 / 0.86); } /* two facts: what waits, and when */
.payday .btn  { min-height: 48px; border-radius: 10px; background: #FFFFFF; color: #0C1918; font-size: 15.5px; font-weight: 700; width: 100%; }
```

The three unlabelled progress segments were removed from Home's payday tile (`N/src/components/owner-b/home-b.tsx:657`, comment "the three unlabelled segments never lit, so they are gone"). The base rule's `.k` is uppercase with 0.04em tracking; the captures after November 18 show sentence case, so use sentence case.

### 1.7 Staffing figures, bar charts and the coverage line

Three figures (`N/src/components/owner-b/owner-b.css:334`): `display: flex; gap: 22px; padding: 4px 18px 16px`; number `24px/30px 700, letter-spacing -0.02em, #111517`; label under it `13.5px #6A7176`.

Hourly chart in the Today card (`N/src/components/owner-b/staffing-inspection.css:8-16`; markup `N/src/components/owner-b/home-b.tsx:524-545`):

```css
.chart-cap { font-size: 13.5px; line-height: 18px; color: #6A7176; padding: 0 18px 8px; }     /* "People scheduled by hour" */
.bars   { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 4px; align-items: end; height: 64px; padding: 0 18px; }
.bars button { appearance: none; border: 0; padding: 0; background: transparent; width: 100%; height: 100%; display: flex; align-items: flex-end; }
.bars button > i { display: block; width: 100%; border: 1px solid #838A8F; border-radius: 4px 4px 0 0; background: #E8F3F1; }
.bars button[data-state="past"] > i { background: #ECEEEF; }
.bars button[data-state="now"]  > i { background: #0B6E69; }
.bar-labels { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 4px; padding: 6px 18px 16px;
              font-size: 12px; line-height: 16px; color: #6A7176; text-align: center; white-space: nowrap; }
/* bar height = max(6%, people / max * 100%); one bar per hour; labels every few hours ("7 AM", "11 AM", "3 PM", "7 PM"); the current hour's label reads "Now" */
```

The grid, gap and 64px height are measured from `N/docs/product/review-2026-11-20-owner-polish/home-1440-after.png`; the bar fill, edge and radius are from source.

Shifts-by-day bars in "This week" (`N/src/components/owner-b/owner-b.css:336-339`):

```css
.days   { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); align-items: end; gap: 6px; height: 64px; padding: 0 18px 16px; }
.days i { border-radius: 4px 4px 2px 2px; background: #D3E9E5; min-height: 4px; }
.days i.today { background: #0B6E69; }
.days-v, .days-l { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; font-size: 12px; color: #6A7176; text-align: center; }
/* a count sits above each bar ("3 3 3 3 3 5 1"), the weekday under it ("Mon" ... "Sun") */
```

Coverage line (`N/src/app/app/owner-b-home.css:13-20`; markup `N/src/components/owner-b/home-b.tsx:673-688`):

```css
.cov   { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; padding: 0 18px 16px; }
.cov .k   { font-size: 15.5px; line-height: 22px; font-weight: 600; color: #111517; }     /* "Staffing 58%", the % at 700 */
.cov .bar { flex: 0 1 160px; min-width: 72px; height: 6px; border-radius: 3px; background: #ECEEEF; }
.cov .bar > i { display: block; height: 100%; border-radius: 3px; background: #239A6D; }
.cov .bar > i[data-short] { background: #B8760F; }                                       /* under 100% */
.cov .d   { font-size: 13.5px; line-height: 18px; color: #6A7176; }                      /* "196 h of 336 h" */
```

### 1.8 Shift chip in the schedule grid (the "capsule")

Source: `N/src/app/app/owner-b-schedule.css:435-478`. A white capsule with a 3px coloured foot. Never a filled teal block.

```css
.shift { position: relative; box-sizing: border-box; display: flex; flex-direction: column; align-items: flex-start; justify-content: center;
         min-width: 0; padding: 5px 8px 8px; border-radius: 10px; background: #FFFFFF; color: #111517; overflow: hidden;
         box-shadow: 0 0 0 1px rgb(16 40 38 / 0.12), 0 1px 2px rgb(16 40 38 / 0.08); }
.shift::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: #0B6E69; }   /* published */
.shift .time { font-size: 12px; font-weight: 600; color: #111517; font-variant-numeric: tabular-nums; }              /* "8a – 4p" */
.shift .pos  { font-size: 12px; font-weight: 400; color: #6A7176; }                                                  /* "Barista" */
.shift.draft::after { background: #838A8F; }  .shift.draft .time { color: #6A7176; }
.shift.open  { border: 1.5px dashed #B8760F; box-shadow: none; }  .shift.open::after { background: #B8760F; }
.shift.needs-cover { box-shadow: inset 0 0 0 2px #B8760F, 0 1px 2px rgb(16 40 38 / 0.08); }  .shift.needs-cover::after { background: #B8760F; }
.shift:hover { box-shadow: 0 0 0 1px rgb(16 40 38 / 0.14), 0 2px 6px rgb(16 40 38 / 0.12); }
/* legend swatch: 14 x 11px, radius 3px, white, inset 0 -3px 0 <state colour>, inset 0 0 0 1px hairline */
```

"N open" chip in the Open shifts row (`N/src/app/app/owner-b-schedule.css:41-51`): `min-height: 28px; padding: 0 10px; border-radius: 999px; background: #FFFFFF; color: #111517; box-shadow: 0 0 0 1px rgb(16 40 38 / 0.12), 0 1px 2px rgb(16 40 38 / 0.08); gap: 4px;` a leading 6px `#B8760F` dot, the words "1 open" at 13.5px 600, and a CaretDown.

### 1.9 Segmented control

Source: `N/src/components/owner-b/owner-b.css:146-148`, `N/src/app/b-tokens.css:56-57`. On the band: glass track 44px tall, 4px padding, pill shaped; items 36px, 14px/600, white; selected thumb `background: #FFFFFF; color: #0B3B38; box-shadow: 0 1px 2px rgb(16 40 38 / 0.10), 0 2px 6px rgb(16 40 38 / 0.16)`, pill shaped. A count inside a segment is a plain numeral, 12.5px 600, in the label's colour ("Waiting 2"). Inside a white card the track is `#F0F2F3`.

### 1.10 Bottom tab bar (phones)

Source: `N/src/app/app/owner-b-shell.css:56-70`. **Edge to edge and flush with the bottom of the screen.** It is not a floating rounded bar.

```css
.tabs { position: fixed; left: 0; right: 0; bottom: 0; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr;
        min-height: 56px; padding-bottom: env(safe-area-inset-bottom);
        background: rgb(255 255 255 / 0.96); -webkit-backdrop-filter: blur(24px) saturate(1.4); backdrop-filter: blur(24px) saturate(1.4);
        box-shadow: 0 -1px 0 rgb(0 0 0 / 0.06); }
.tabs a { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding-top: 8px;
          color: #6A7176; font: 500 10.5px/13px Inter, sans-serif; }
.tabs a::before { content: ""; position: absolute; top: 5px; left: 50%; width: 56px; height: 30px; margin-left: -28px;
                  border-radius: 999px; background: transparent; }
.tabs a.active { color: #0B6E69; font-weight: 600; }
.tabs a.active::before { background: #E8F3F1; }
.tabs svg { width: 24px; height: 24px; position: relative; }      /* bold; the active tab uses the fill weight */
.tab-badge { position: absolute; top: 1px; left: calc(50% + 7px); min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px;
             background: #0B6E69; color: #fff; font: 700 12px/20px Inter; box-shadow: 0 0 0 2px #fff; }
```

Tabs and Phosphor icons (`N/src/components/nav-icon.tsx:44-84`, `N/src/lib/navigation.ts:289-291`):

- Employee: Home (`House`), Schedule (`CalendarBlank`), Time (`Clock`), Pay (`Receipt`), Requests (`ClipboardText`).
- Owner: Home (`House`), Schedule (`CalendarBlank`), Time (`Clock`), Payroll (`Wallet`), Team (`Users`).

### 1.11 Clocker big clock

Source: `N/src/components/clocker.module.css:80-81`.

```css
.clock { display: flex; align-items: baseline; gap: 10px; margin: 0; color: #FFFFFF;
         font-size: clamp(56px, calc((100cqi - 88px) / 2.7), 132px);   /* about 130px in a 440px side band; clamp(72px, 13.5vw, 120px) in portrait */
         line-height: .95; font-weight: 600; letter-spacing: -.05em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.clock > span { font-size: min(30px, .4em); letter-spacing: -.01em; font-weight: 600; color: rgb(255 255 255 / 0.86); }   /* "AM" */
```

The digits and "AM" are separate: "7:58" at full size, then a small "AM" on the same baseline.

## 2. Desktop shell (sidebar and top bar)

Sources: `N/src/app/app/owner-b-desktop.css:1-75, 1051`; `N/src/components/nav-icon.tsx`; `N/src/lib/navigation.ts:23-35, 244-260`; capture `N/docs/handoffs/2026-11-18-claude-rondo-ai-ui/rondo-st-off-1440-fold.png`.

Sidebar, 232px wide at 1440 (measured), full height, background `#FBFCFC`, right hairline `inset -1px 0 0 #ECEEEF`:

1. Wordmark at 26px from the left, 20px from the top: "NEVORA" in ink navy `#0E1A3A` with the blue triangle in the A, and under it "WORKFORCE" in small, widely spaced grey capitals. To its right at x 194: the sidebar toggle (`SidebarSimple`, 20px, ink 2).
2. Workspace card, x 16 to 216, 56px tall, starts at y 94: `padding: 8px 10px; border-radius: 14px; background: #fff; box-shadow: 0 0 0 1px rgb(16 40 38 / .06), 0 1px 2px rgb(16 40 38 / .05)`. A 32px rounded square (radius 10px) with `linear-gradient(150deg, #0C726C, #08504C)` and white 700 initials ("NC"), then the workspace name at 13.5px 600 (wraps to two lines). No role or location line.
3. Navigation from y 174. Each item: `height: 40px; border-radius: 14px; gap: 12px; padding-left: 13px; color: #3F464B; font-size: 14.5px; font-weight: 500`, 2px between items, icon 20px bold. Active: `background: #E8F3F1; color: #0B6E69; font-weight: 600`, icon in fill weight. Hover `#F7F9F9`.
   - Owner order: Home (`House`), Schedule (`CalendarBlank`), Time (`Clock`), Payroll (`Wallet`), Team (`Users`), Things to do (`Tray`) with its count.
   - Count: teal pill, `min-width: 20px; height: 20px; padding: 0 6px; border-radius: 999px; background: #0B6E69; color: #fff; font: 700 12px` (`N/src/app/app/owner-b-desktop.css:29`). It is teal, not red.
   - Group label "More": 12px 600 `#6A7176`, letter-spacing 0.02em. Then Rondo AI (`ChatsCircle`), Insights (`ChartBar`), Updates (`Megaphone`), Settings (`GearSix`).
4. Bottom: Help (`Question`), then "Powered by VELANI LLC" at 13px grey.

Top bar: 64px tall, flat `#0C726C` (it merges with the band below), 40px side padding, controls right aligned:

- Search: `height: 40px; min-width: 280px; padding: 0 8px 0 14px; gap: 10px; border-radius: 999px;` glass, `MagnifyingGlass` 18px, the word "Search" at 14px white, and a key hint "⌘K" in a small box (`background: #0C726C; border-radius: 7px`).
- Bell: 40px glass circle, `Bell` 20px. Unread: 8px coral `#FF6B5E` dot at top 8px, right 8px with a 2px white ring.
- Account: 40px glass pill, `padding: 0 12px 0 4px`; a 32px white circle with teal 700 initials, the person's name at 14.5px, `CaretDown`.

There is no breadcrumb. Page content sits in a frame centred in the space right of the sidebar: 1080px wide (64px margins at 1440), reading pages 812px.

## 3. Owner Home (desktop)

Sources: `N/src/components/owner-b/home-b.tsx:195-710`; copy `N/src/components/owner-b/owner-b-copy.ts:20-77`; `N/DESIGN.MD:839-848`. Captures: `N/docs/product/review-2026-11-20-owner-polish/home-1440-after.png` (structure), `S/ref/nevora/owner-home-1440.png` (older, read with section "Read this first").

Top to bottom:

1. **Band** (ends at 383px). Eyebrow "Good morning, Carmen" (15.5px 500). Title "2 things need you" (32px 700). Date line: `CalendarBlank` 15px + "Saturday, November 7" (14px 600).
2. **Strip row** on the band, 2fr / 1fr, 20px gap:
   - Left: the glass strip with three tiles. "Clocked in" with the mint live dot, value "2" and small "/5" (the 7:45 AM moment in the data plan). "Not clocked in" value "1". "Open shifts" with the amber dot when above zero, value "1". Strings: `owner-b-copy.ts:26-27`.
   - Right: four shortcut pills in a 2 by 2 grid, 8px gap (`N/src/app/app/owner-b-home.css:291-334`): `height: 36px; padding: 0 14px 0 12px; gap: 8px; border-radius: 999px;` glass, white 13.5px 600, 16px icon. Labels: "Add shift", "Add employee", "Send update", "Time off" (`owner-b-copy.ts:20`).
3. **Left column** (overlaps the band by 52px):
   - Card "Things to do" + grey count + link "See all" (`owner-b-copy.ts:29, 42`). Rows:
     - Amber icon circle (`CalendarBlank` duotone), title "Cover 1 open shift", sub "Next: Sun, Nov 8, 12:00 PM – 8:00 PM", trailing white-surface button "Find cover" (44px, 10px corners).
     - Avatar with amber inset ring, name, sub "Not clocked in · shift began 7:30 AM", trailing chevron. **No "Message" button.**
     - Other row kinds that exist: "N time corrections" (amber `PencilSimple`, names in the sub), "Review timecards" (amber `Clock`), time off requests (avatar, "Time off · Dec 7–9").
   - Card "Today" + link "See everyone" (`owner-b-copy.ts:47`): three figures "5 People", "40 h Scheduled", "5 Peak, 1 PM" (`owner-b-copy.ts:52`); caption "People scheduled by hour"; the hourly bar chart (1.7); then rows: avatar (green inset ring when clocked in, amber when late), name, sub "7:00 AM – 3:00 PM" (the location is added only when the workplace has more than one), and at the end either a quiet status ("Clocked in", "On break", green dot) or an amber dot label for an exception ("Clocked in late · 22 min", "Not clocked in · 15 min", "Still clocked in since 9:02 AM"). Extra people collapse into "+N more".
4. **Right column**:
   - (Only when a past period has no payroll) notice card: red icon circle (`WarningCircle`), "Nov 2–8 has no payroll", "Scheduled payday was Fri, Nov 13", full-width teal button "Prepare Nov 2–8" (`owner-b-copy.ts:56-59`). Do not show this in marketing (see the last section).
   - Payday tile (1.6): "Scheduled payday" + "In 6 days"; "Friday, Nov 13"; "Pay period Nov 2–8"; fact row "Approve timecards" / "From Mon, Nov 9"; white full-width button "Prepare payroll" (`owner-b-copy.ts:61, 71`).
   - Card "This week" + link "Schedule" (`owner-b-copy.ts:76-77`): figures "168 h Planned", "21 Shifts", "5 Staff"; coverage line "Staffing 95%" + amber bar + "168 h of 176 h" (the line only shows when staffing needs are set; leave it out if in doubt); caption "Shifts by day"; counts above bars; bars (today solid teal); weekday labels.

Phone layout of the same page (`owner-phone-five-screens.webp`, first panel): white wordmark 13px tall at the left of the band, bell and avatar as 40px glass circles at the right (avatar initials 13.5px 700 with a small white caret badge); eyebrow, title (34px), date; glass strip; "Things to do" card; the four shortcuts as white tiles in a 2 by 2 grid (`min-height: 56px; padding: 0 14px 0 10px; gap: 12px; border-radius: 18px; background: #fff;` elevation 1, 14.5px 600, 36px teal-50 icon circle); "Today" card; tab bar with Home active.

## 4. Schedule

Sources: `N/src/app/app/owner-b-schedule.css`; `N/DESIGN.MD:907-912, 822-824`; captures `S/ref/nevora/schedule-week-1440.png`, `S/ref/nevora/schedule-day-1440.png`, `N/docs/product/review-2026-11-21-owner-premium/schedule-week-1440.png`.

### Week (desktop)

1. Band: title "Schedule", sub "Saturday, November 7". On the right of the title row: a glass pill "All locations" with `CaretDown` (only with more than one location), a glass "…" button (`DotsThree`), and the white button "+ Add shift" (48px, 10px corners, `Plus` icon). Under the title: a week stepper "‹ Nov 2–8 ›" on glass and a white pill chip "✓ Published" (`Check` 12px, ink text).
2. Optional card "Base scheduled pay" with the meta "Estimate". In the captures it shows the empty state "No pay rates for this week's shifts" (see the last section; do not reproduce that state).
3. Grid card (first card at 244px):
   - Head line: "Covered this week", "Staffing 58%", a 6px bar, "196 h of 336 h", an info button; at the right a legend "Published / Draft / Open" with capsule swatches.
   - Column heads: first column "5 people · 168 h"; then seven day columns, each "Mon 2" over the day's hours "24 h" in grey. Today's column head is teal and its column has a faint teal-50 tint.
   - Row "Open shifts" with a grey count, and in a day cell the "1 open" chip (1.8).
   - One row per person: 36px avatar, name at 14.5px 600, weekly hours "32 h" in grey under it. Cells hold shift capsules (1.8): time "8a – 4p", position "Barista", teal foot.
4. There is no "Templates" or "Publish changes" button in the header; week templates live behind "…". There is no "Week" total column on the right; weekly hours sit under each name.

### Day timeline (desktop)

Card header "Sunday, Nov 8" with a white-surface button "Full week"; meta "2 people · 16 h"; an hour axis across the top ("7a 11a 3p 7p"); each person's row holds one capsule that starts and ends at its hours; an "Open shifts" row with the "1 open" chip; a footer disclosure "Show 4 not scheduled this day".

### Schedule on the Owner's phone

(`owner-phone-five-screens.webp`, second panel.) Band: "Schedule", "Saturday, November 7", a glass "…" circle, white "+ Add shift". A glass card holds "Nov 2–8", the white "✓ Published" chip, two arrows, and seven day buttons "Mon 2" to "Sun 8" (label 12px 500 over the number 17px 600, a 5px dot under days with shifts; the selected day is a white tile, radius 14px, teal text; `N/src/components/owner-b/owner-b.css:360-373`), a legend "● Open shifts", then "Covered this week" and "Staffing 95% · 168 h of 176 h". White card "Today · Sat, Nov 7" with meta "5 shifts · 40 h" and one row per shift: avatar, name with an inline status ("Clocked in late · 22 min"), sub "7:30 AM – 3:30 PM · Kitchen".

## 5. Timecards (Owner, desktop)

Sources: `N/src/app/app/owner-b-time-pay.css`; capture `S/ref/nevora/timecards-1440.webp`. I did not read this stylesheet line by line; sizes below follow the shared kit and the capture.

1. Band: title "Timecards", sub "Nov 2–8 · 5 people · Approval opens Mon, Nov 9". Segmented control on the band: "This week | Last week | Earlier".
2. Main card. A segmented control inside the card: "All 5 | In progress 5 | Approved 0". A table with the columns "Person | Recorded | Breaks | Status". Each row: avatar and name; recorded time "32 h 02"; breaks "30 min" or "—"; status as dot and words ("Clocked in now" with a green dot, "In progress" grey) and a chevron. A collapsed line "N people with no time yet … 0 h". A total row "Total 155 h 48 … —" (the 4:00 PM Saturday figure from the data plan).
3. Two link cards under it: "Time exports / Download hours for payroll" and "Time corrections / Fixes people asked for".

There is no "Today, by first punch" list in the product. The unit is the week, per person. I did not see a capture of Timecards on an Owner's phone; build a phone version only from these same facts (person, recorded, breaks, status).

## 6. Payroll (Owner)

Sources: `N/DESIGN.MD:717-720`; captures `S/ref/nevora/payroll-1440.webp`, `owner-phone-five-screens.webp` (third panel).

Desktop: the standard **teal** band. Title "Payroll". Sub, verbatim: "Calculate pay and share statements. You pay your team outside NEVORA." Tabs "Pay runs | Time exports | Settings". Cards:

- "Recent payrolls" + link "Payroll history". Rows: period "Oct 26–Nov 1", sub "Payday Fri, Nov 6 · Approved", the amount at the right with the small word "Net" under it. The pay review uses the labels "Gross pay", "Deductions", "Net pay" and "Pay rate".
- "Up next": "Weekly payroll", "Nov 2–8 · Scheduled payday Fri, Nov 13"; a row "Timecards / Can be approved from Mon, Nov 9"; then three numbered steps (28px circles, `N/src/components/owner-b/owner-b.css:342-351`): "1 Prepare payroll / Bring in approved time for this period", "2 Review pay / Hours, rates and deductions", "3 Approve payroll / Then share pay statements".

Phone: band with "Payroll", "Weekly · Northside Café", the scope sentence, a glass "Settings" button (`GearSix`); "Up next · Weekly payroll"; the period "Nov 2–8" at 30px 700; a glass tile "Scheduled payday / Nov 13 / in 6 days". Then the steps card and the Timecards row. Tab bar with Payroll active.

Wording rules: always "Scheduled payday", never "Payday" alone for a future date; amounts in history are labelled "Net"; the word "Submit" is not used anywhere.

## 7. Rondo AI

Sources: `N/DESIGN.MD:760-781`; `N/src/components/owner-advisor/advisor-copy.ts:20-70`; captures `S/ref/nevora/rondo-1440.png`, `owner-phone-five-screens.webp` (fifth panel), `rondo-coverage-draft-desktop.png`.

The product page is named **"Rondo AI"**. Replies are authored by "Rondo". It is reached from "More", so the back link reads "‹ More". Its glyph is Phosphor `ChatsCircle`; no sparkle, wand, robot or brain; no gradient or glow.

Desktop, top to bottom:

1. Band: back link "More", title "Rondo AI", sub "See what needs your attention, then investigate your options."
2. Left column card "Needs your attention" + link "Check again". Intro: "Today's staffing and recorded-punch issues. Your briefing choices do not change schedules or time records." Each issue: an amber icon circle, title ("Check shifts without a clock-in"), a meta line ("Main Street · Sat, Nov 7 · Observed 7:45 AM"), a sentence ("1 published shift started without a recorded clock-in. Verify attendance before choosing coverage."), a grey source line ("Published shifts and recorded punches"), and four actions: white-surface button "Review source", then text buttons "Track this issue", "Later · 1 hour", "Not relevant today".
3. Right rail: three tool rows with teal-50 icon circles and chevrons: "Weekly plan" (`CalendarDots`), "Company knowledge" (`BookOpenText`), "Business records" (`CashRegister`). Under it "Owner priorities": a text area, "0/2000 characters", button "Save priorities".
4. Conversation card (title "Conversation"): starter question buttons (white-surface, for example "Where are we short this week?"), a field "Your question". Speakers are labelled "You" and "Rondo". **While no AI service is approved the card carries the note "Answers to typed questions are off" / "They need an AI service that you approve. The checks on this page work without it."** (`advisor-copy.ts:40-42`).
5. Coverage planning: a date field, buttons "Prepare coverage options" and "Compare day plans". A saved result is a card with the green done disc, eyebrow "Coverage · Draft only", title "Draft saved", rows of people, and the lines "2 assignments saved … No schedule was published and no employee notification was created." and "Planning coverage does not confirm employee acceptance, attendance or resolved business coverage."

Phone: band with back "More" and "Rondo AI"; a card with the three tool rows; a section header "Needs your attention" + "Check again"; issue cards as above.

There are **no chat bubbles**, no "Approve / Edit" proposal card, no "R" avatar and no bottom "Ask Rondo" input bar with a send arrow in the product.

## 8. Employee phone

Sources: `N/src/components/employee-b/*.tsx`, `N/src/components/employee-b/employee-b.css:103-118`, `N/src/components/employee-b/work-copy.ts:97`; captures `S/ref/nevora/employee-*-390-fold.png` and `N/docs/product/review-2026-11-21-qa/claude-cloud-session/employee-scan-390/employee-requests-390-fold.png`.

Shared frame at 390px: band with the 1.1 gradient; header row with the white wordmark (13px tall, 20px from the left) and, at the right, a bell and an avatar as 40px glass circles (the bell carries the coral dot; the avatar has a small white caret badge). Sub-pages replace the wordmark with a glass back circle (`CaretLeft` 20px) and the parent's name. Cards per 1.3 with 14px side margins. Tab bar per 1.10.

### Home

1. Meta line "Saturday, Nov 7 · Main Street" (14px on-band-2). Title "Good morning, Alexandra" (30px 700; the capture's evening wording is "Welcome back, James").
2. Two glass tiles side by side: "Hours" / "24 h of 32 h" / "worked this week", and "Scheduled payday" / "Fri, Nov 13" / "in 6 days".
3. Card "Right now" + link "Time". It appears while the person is on the clock ("Clocked in since 7:58 AM", sub "Main Street · 4 h 02 so far"). At 7:41 AM, before her shift, leave it out; I did not see its off-clock wording.
4. Card "Next shift" + meta "Today": time "8:00 AM – 4:00 PM" (26px/32px 700, -0.02em; `employee-b.css:104`), where line "Sat, Nov 7 · Barista · Main Street" (14px grey), then two plain lines "Clock in on the Main Street tablet" and "Take breaks and clock out there too", then a full-width button "Shift details". **The clock-in instruction is text, not a button; employees cannot clock in from the phone.**
5. Card "Things to do" + count + link "All notifications": rows with an icon circle, title, sub, and a dot label ("Needs your answer", amber).
6. Card "Your week" + link "Timecard" (hours by day).

### Schedule

Band: "Schedule", sub "4 shifts · 32 h this week", glass button "Availability". Glass week strip "Nov 9–15" with arrows and seven day buttons (as in section 4, phone). Cards: "Confirm this week / Nov 9–15 · 4 shifts" with an amber dot label "Action needed" and a teal "Confirm" button (only when confirmation is on); "Coming up" rows: a day block ("TUE" 12px 600 uppercase grey over "10" 20px 700; `owner-b.css:247-249`), time "8:00 AM – 4:00 PM", a relative word at the right ("Tomorrow"), sub "Barista · Main Street", chevron.

### Time

Band: "Time", sub "Sat, Nov 7 · Main Street", glass button "Past timecards". Two glass tiles "This week 24 h" and "Breaks 0 min". Card "Right now" + dot label "Clocked in". Card "This week · Nov 2–8" + meta "In progress": rows with a day block ("TUE 3"), "8:00 AM – 4:00 PM", an optional "30 min break" line, the total "8 h" at the right, chevron.

### Pay

Standard **teal** band: "Pay", glass button "See your hours". Glass block "Scheduled payday · In 6 days" / "Fri, Nov 13" / "For work Nov 2–8". Card "Last pay statement": a green tick line "Statement ready", "Fri, Nov 6", "For work Oct 26–Nov 1", white-surface button "View statement". Card "Earlier" + "See all". Footer note, verbatim: "Your employer pays you. NEVORA shows your pay statement."

### Requests

The tab opens a hub with two rows: "Time off requests / Waiting and decided" and "Shift requests / Swaps and covers". The Time off page (captured): back circle + "Requests"; title "Time off" at 30px with a white on-band button "+ Request time off" (10px corners) on the same row; a glass segmented control "Waiting 2 | Decided" (white pill thumb); a card of rows: teal-50 icon circle (`CalendarMinus` duotone), title "Nov 27" (15.5px 600), sub "Fri · All day" (13.5px grey), then the amber dot label "Waiting" and a chevron; a grey footnote "Open a request to see its details or withdraw it." There is no uppercase "NEW REQUEST" block and no "Start a request" pill.

## 9. Clocker (shared tablet)

Sources: `N/src/components/clocker.module.css` (lines cited inline); `N/DESIGN.MD:479-485, 615-650, 705-711`; `N/docs/handoffs/2026-11-23-clocker-name-picker.md`; captures of November 24 (portrait 768 by 1024).

Layout. Landscape: a side band `flex: 0 0 clamp(320px, 36vw, 480px)`, sticky, full height, and the task card centred in the remaining canvas `#F2F5F4` (lines 56-58, 104). Portrait and phones: the band is on top (bottom padding 84px) and the card overlaps it (line 113 onward).

Band (lines 58-63). Clocker keeps its own glow:

```css
background: radial-gradient(70% 90% at 100% 0%, rgb(63 179 168 / .40) 0%, transparent 55%),
            radial-gradient(70% 80% at 0% 100%, rgb(5 48 46 / .85) 0%, transparent 70%),
            linear-gradient(165deg, #0E7A74 0%, #0B6E69 42%, #06403C 100%);
padding: 36px 36px 30px 36px;   /* plus the ruled-line overlay at 4.5% white, mask 45% */
```

Clocker glass (line 64): `background: linear-gradient(rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.12)), rgb(5 48 46 / .32); box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.16);`

Band content, top to bottom (lines 69-102):

1. White wordmark, 18px tall. Under it the label "TIME CLOCK": 12.5px 600, letter-spacing .08em, uppercase, white. Then the workspace as a glass pill: min-height 34px, padding 6px 14px, 14px 600 ("Northside Café").
2. Vertically centred block: the clock (1.11), then 18px lower a glass location pill (min-height 36px, padding 6px 14px 6px 12px, `MapPin` 16px, 15px 600, "Main Street") and the date "Saturday, November 7" at 20px 500 in on-band-2.
3. Foot: a glass status box (radius 18px, padding 12px 16px): an 8px dot `#7EF0C7` with a 3px 25% halo, "Tablet connected" at 14.5px 600, then the time zone and the tablet's name at 13px on separate lines. Last line "Powered by VELANI LLC" at 13px.

Task card (line 107): `max-width: 472px; padding: 30px 32px 26px; border-radius: 22px; background: #fff;` elevation 1. Titles 30px 700, -0.03em (line 193). Buttons (lines 231-241): `min-height: 56px; padding: 12px 24px; border-radius: 10px; font-size: 17px; font-weight: 700;` primary `#0C726C` white with the teal glow, hover `#0A5F5A`; secondary white with the hairline edge; disabled primary `#E3E7E8` with `#5E666B` text.

States:

- **Sign in.** Default is Employee ID, then PIN. The opt-in alternative is "Name picker + PIN": title "Choose your name", a "Search names" field, tiles in three columns (initials circle and "Ana C."), the line "Not on the list? Use your employee ID.", a button "Use employee ID", and "Español" with a `Globe`.
- **PIN.** A back arrow and the title "Enter your PIN" with the person's short name under it ("Alexandra R."). PIN field (lines 314-320): `height: 60px; border-radius: 14px; background: #F2F5F4; box-shadow: inset 0 0 0 2px #D3D9DB;` focused `inset 0 0 0 2px #0B6E69, 0 0 0 4px rgb(11 110 105 / .18)`; four 16px circles, 18px apart, outlined `inset 0 0 0 2px #7A8489`, filled `#0B6E69`. Help line, verbatim: "Your PIN is not your NEVORA password." Keys (lines 326-331): 3 columns, 12px gap, each `height: 76px; border-radius: 22px; background: #F0F2F3; box-shadow: inset 0 0 0 1px #D3D9DB; font: 600 30px/1 Inter;` pressed `#CFE7E3` with a 2px teal edge. "Clear" and backspace are transparent with a 2px `#D3D9DB` edge and 16px ink 2 text. Then "Continue" (primary, with `ArrowRight`), then "Español".
- **Ready (PIN accepted).** A 52px initial circle (22px 700) with a 24px green tick badge at its lower right (line 379), the title "Hi, Alexandra.", a dot label "Off clock" (grey dot, 15px 700 ink 2; line 386). Action buttons (lines 396-406): `min-height: 84px; border-radius: 22px; padding: 12px 22px 12px 14px; font-size: 20px; font-weight: 700;` a 56px icon circle at the left (`rgb(255 255 255 / .16)` on the teal one), the label, an arrow at the right. Primary "Clock in" is `#0C726C`. Below: white "Done", a "Refresh" link, and "This screen clears after 30 seconds."
- **Clocked in (receipt).** The done disc (lines 435-437): `width: 96px; height: 96px; border-radius: 50%; background: #239A6D; color: #fff; box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.22), 0 0 0 10px rgb(35 154 109 / 0.14), 0 6px 14px -6px rgb(35 154 109 / 0.55);` white `Check`. Title "Clock in recorded" (two words, no hyphen). The time "7:58 AM" at 56px 700, -0.04em (line 448). "Have a good shift, Alexandra." at 18px 600 in `#1D6B45` (line 450). "This screen clears in 8 seconds." with a bar 70% wide, 6px tall, track `#E7F4EC`, fill `#1D8A55` (lines 454-455). A teal link "Reference" with a caret. A white "Done" button. **The receipt shows no pay, no weekly total, no full name and no shift details** (`N/DESIGN.MD:479-485`).

## 10. Sign in

Sources: `N/src/components/auth-premium/auth-b.css:64-127, 247, 342`; `N/src/components/auth-premium/auth-shell.tsx:22`; `N/DESIGN.MD:592-614`; captures `N/docs/handoffs/2026-12-01-sign-in-evidence/after/layout-1440x900.webp` and `layout-390x844.webp`.

Desktop 1440 by 900: a two-column grid `600fr / 840fr` (`auth-b.css:88`).

- Left brand panel: the band gradient. White wordmark (about 134px wide) at 56px from the left, 44px from the top. The brand line "Your week," / "in one place." in white, about 44px 700 with tight tracking, breaking after the comma. Under it the illustration (a worker arriving, greeted at a counter) in a card about 480 by 320px, radius 22px, glass background, 1px glass edge (`auth-b.css:342`). At the bottom three lines with 20px icons: `ShieldCheck` "Encrypted sign-in. Your employer controls your records."; `Translate` "Sign-in and account help in English and Spanish."; `Lifebuoy` "Help at **support@thevelani.com**. We aim to reply within two business days."
- Right: canvas `#F2F5F4`. A white pill "Español" at the top right (`height: 40px; padding: 0 16px;` 600; `auth-b.css:122`). One card, 440px wide, starting 144px from the top: `padding: 32px; border-radius: 22px; background: #fff` (`auth-b.css:100`). Title "Good evening" (about 34px 700). A workspace pill (`height: 32px; padding: 0 12px; border-radius: 999px; background: #F0F2F3; color: #3F464B;` 600; `auth-b.css:117`). Label "Employee ID" (14px 600); field `height: 48px; border-radius: 14px; background: #fff; box-shadow: inset 0 0 0 1px #D5DADC` (`auth-b.css:68`), placeholder "e.g. 10482"; hint "The ID you got when you set up your account. Ask your manager if you don’t have it." Label "Password"; field with an `Eye` button. Button "Sign in": `height: 52px; border-radius: 999px; background: #0C726C; color: #fff; font-weight: 700` (`auth-b.css:70`). **Sign-in buttons are pills; this is the one surface that keeps them.** Under the card two teal 600 links: "Forgot password?" and "New here? Set up your account". Footer "© 2026 VELANI LLC · Privacy · Terms · Support".

Phone: the band on top with the wordmark and a glass "Español" pill (36px), the same single card overlapping it (padding 22px 20px).

---

# Replica differences

Replicas live in `V/src/day/screens.html` (markers `<!--@NAME-->`) and are styled by `V/src/day/devices.css`. Differences are ordered by how visible they are. "Real" means section "True current UI" above.

## Differences shared by every replica (fix these once in `devices.css`)

1. **Font.** `.nv` uses a system font stack (`--app`). Real: Inter, self-hosted. This changes every glyph and the width of every line.
2. **Buttons are pills.** `.ac` (34px pills), `.cont`, the white "Add shift", "Find cover", "Review timecards", "Approve". Real: 10px corners (8px at 36px), teal primary with the glow, white-surface secondary (1.4).
3. **Status pills.** `.cp` draws tinted, filled pills ("In 7:00", "Late", "Approved", "Waiting", "Starts 8:00", "8 h"). Real: a 6px dot and ink-2 words with no fill (1.5).
4. **Count pills.** `.pl` draws a teal-50 pill beside card titles ("Needs you 2"). Real: a plain grey numeral.
5. **Band gradient.** `.band` uses `linear-gradient(160deg, #0E7A74 0%, #0B6E69 40%, #06403C 100%)` plus two radial highlights. That is Clocker's band. Real app band: `linear-gradient(160deg, #0C726C 0%, #0B6E69 40%, #08504C 100%)`, no radials, plus the ruled-line overlay, which the replica lacks. Keep the radial version only on the Clocker replicas.
6. **Dark band.** `.band.ink` (used by PAY) does not exist in the product any more.
7. **Glass.** `.glass` is 12% white with no blur. Real in the app: 8% white, `backdrop-filter: blur(12px)`. The replica draws stats as separate rounded boxes (`.stats`, radius 16px); real is one strip, radius 18px, with hairline dividers.
8. **Bottom tab bar.** `.tabs` is a floating rounded bar (inset 12px, 24px above the bottom, radius 33px, 66px tall). Real: edge to edge, flush with the bottom, 96% white with a 24px blur, a top hairline, a 56 by 30px teal-50 pill behind the active icon, filled active glyph (1.10). The replica's icons are also wrong: Pay is `wallet` (real `Receipt`), Requests is `paper-plane-tilt` (real `ClipboardText`).
9. **Avatars.** `.av` is 34px and the clocked-in ring is drawn outside the circle (`0 0 0 2px #fff, 0 0 0 4px #2FB37F`). Real: 36px, ring inside (`inset 0 0 0 2px #239A6D, inset 0 0 0 4px #FFFFFF`), late ring `#B8760F`, a soft per-person tint.
10. **Row metrics.** `.r` is 60px min height, 11px 20px padding, title 14.5px. Real: 64px, 12px 18px, title 15.5px/22px 600, sub 13.5px/18px.
11. **Card header.** `.ch` is 15.5px 700. Real: 17px/22px 700, -0.01em.
12. **Date ranges and durations.** "Nov 2 – 8" should be "Nov 2–8". "8:02", "24:00", "167:44 h" should be "8 h 02", "24 h", "167 h 44". "8:00 to 4:00" should be "8:00 AM – 4:00 PM".
13. **Phone header.** The replica's wordmark is 12px tall and the avatar is a text circle. Real: 13px white wordmark, bell and avatar as 40px glass circles, coral dot on the bell.
14. **Icons.** Icons in tinted circles should be duotone, 18px in a 36px circle.

## OWNER (`screens.html` lines 1-49) against Owner Home

1. The sidebar count on "Things to do" is a **red** badge (`.snav em`, `#B42318`). Real: teal `#0B6E69` pill.
2. The band has a **breadcrumb** "Northside Café / Home" and a search pill reading "Search or jump to" on the left. Real: no breadcrumb; a flat 64px top bar with "Search" + "⌘K", the bell and the account pill ("Carmen …") at the right.
3. **Four** glass stat boxes: "Clocked in 3 / 5 on shift now", "Late 1 Jordan", "Open shifts 1 Sunday, 12 PM", "Scheduled this week 168 h 21 shifts". Real: **three** tiles in one strip, each a label and a figure only ("Clocked in 2/5", "Not clocked in 1", "Open shifts 1"), no sub-lines, and the four shortcut pills to their right.
4. Band buttons "Open Clocker" (glass) and "Add shift" (white pill). Real Home has neither; it has the shortcut pills "Add shift", "Add employee", "Send update", "Time off".
5. Card title "**Needs you** 2". Real: "**Things to do**" with a grey numeral.
6. The Jordan row has a grey "Message" pill and reads "hasn't clocked in / Due at 7:30 AM · Kitchen". Real: no button, a chevron, amber inset ring, "Not clocked in · shift began 7:30 AM".
7. The cover row reads "Cover Sunday, 12:00 to 8:00 / Register · 1 open shift" with a **teal** pill "Find cover". Real: "Cover 1 open shift / Next: Sun, Nov 8, 12:00 PM – 8:00 PM" with a **white-surface** 10px button "Find cover".
8. The clocked-in people (Ana, Alexandra, green pills "In 7:00") sit inside the same "Needs you" card. Real: they belong to a separate "**Today**" card, which the replica does not have at all: three figures, the hourly bar chart, people rows with dot labels.
9. Payday tile: "PAYDAY" in capitals, an amber "Submit by Monday" chip, "Pay period Nov 2 – 8 · 5 people", three progress segments, a white pill "Review timecards". Real: "Scheduled payday" + plain "In 6 days", "Friday, Nov 13", "Pay period Nov 2–8", a fact row "Approve timecards / From Mon, Nov 9", a white 10px button "Prepare payroll"; no segments. "Submit" is not a NEVORA word.
10. "Coverage this week" with seven day tiles and bars. Real: card "This week" + link "Schedule": three figures ("168 h Planned", "21 Shifts", "5 Staff"), the staffing line, the caption "Shifts by day", a count over each bar, thin bars with today solid teal.
11. Sidebar: missing "WORKFORCE" under the wordmark, the toggle, the "More" group (Rondo AI, Insights, Updates, Settings), Help and "Powered by VELANI LLC". The workspace card shows "N / Northside Café / Owner · Main Street"; real shows a teal gradient square "NC" and the name only. Width 240px against 232px; active item and hover per section 2.
12. Title is 36px (`.dh`). Real: 32px/38px.
13. Body grid `1.55fr / 1fr`, gap 18px, overlap 72px. Real: `2fr / 1fr`, gap 20px, overlap 52px.

## SCHED (lines 50-77) against Schedule week

1. **Shift chips are filled teal-50 blocks with 12px corners, and Saturday's are solid teal** (`.sh`, `.sh.t`). Real: white capsules, 10px corners, hairline and soft shadow, ink time over grey position, a 3px teal foot (1.8). No solid teal shifts exist.
2. Chip text is "7 / 3". Real: "7a – 3p" with the position under it ("Barista").
3. Header buttons "Templates" and "Publish changes". Real: "…" and "+ Add shift", plus the white "✓ Published" chip beside the week stepper.
4. Title "Week of Nov 2 – 8" and sub "Main Street · Published Friday, Oct 30 · 168 hours". Real: title "Schedule", sub the day's date, and the week in a stepper "‹ Nov 2–8 ›".
5. A right-hand "Week" totals column (60px). Real: none; each person's weekly hours sit under the name, and each day head carries the day's hours.
6. The open shift is a row labelled "Open shift" with an outlined chip. Real: the row "Open shifts" + count, with a white "1 open" pill chip (amber dot, caret) in the day cell; an expanded open shift is a dashed amber capsule.
7. Missing: the grid head line ("Covered this week", "Staffing 95%", bar, "168 h of 176 h", legend Published / Draft / Open), today's column tint, the avatar in each person cell.

## CLOCK_LIVE and CLOCK_DONE (lines 78-122) against Clocker

1. **Done mark** is an outlined green ring with a tick. Real: a solid `#239A6D` disc, 96px, white tick, 10px halo, glow.
2. The done card shows a **person box** with "Alexandra Rivera", "Barista · 8:00 AM to 4:00 PM", an "In 7:58" pill, and facts "Time", "Place", "**This week 24:00 h**". Real: the title "Clock in recorded", the big time "7:58 AM", "Have a good shift, Alexandra.", "This screen clears in 8 seconds." with a bar, "Reference", "Done". No full name, no shift, no weekly total on a shared tablet.
3. Title "Clock-in recorded" (hyphen). Real: "Clock in recorded".
4. The flow skips the "Hi, Alexandra. / Off clock / Clock in" step, which is the product's most recognisable Clocker screen (84px teal action with an icon circle and an arrow).
5. PIN card copy "Type your four digits, then Continue." Real: title "Enter your PIN" with "Alexandra R." under it and the line "Your PIN is not your NEVORA password." The interactive kiosk in `V/` (`nevora.body.html`) says "Your PIN is separate from your portal password."; same fix.
6. Keys are 64px tall with 18px corners on `#F0F3F2`. Real: 76px, 22px corners, `#F0F2F3` with a 1px `#D3D9DB` edge, 30px 600 digits; "Clear" and backspace are outlined, not filled.
7. "Continue" is a 54px pill. Real: 56px, 10px corners, `#0C726C`, 17px 700, with an arrow; grey `#E3E7E8` until four digits are in.
8. PIN field: radius 16px with a 2px teal edge at rest. Real: 60px tall, 14px corners, canvas fill, 2px `#D3D9DB` edge at rest and teal with a 4px soft ring only when focused; 16px dots 18px apart.
9. Band: the clock is at the bottom at 120px; the status line reads "Tablet registered · Main Street iPad". Real: the clock is vertically centred, about 130px with a small "AM" (1.11), a glass "Main Street" location pill with a map pin and the date under it; the foot is a glass box "Tablet connected" with the time zone and tablet name on their own lines, then "Powered by VELANI LLC". The top has the wordmark, "TIME CLOCK" and the workspace name ("Northside Café") in a glass pill; the replica puts "Main Street" there.
10. Missing "Español" under Continue.

## EMP (lines 123-142) against Employee Home

1. A **teal pill button** "Clock in on the Main Street tablet". Real: that sentence is plain text; a button there promises phone clock-in, which the product does not offer. The card's real button is "Shift details".
2. Missing the two glass tiles ("Hours 24 h of 32 h worked this week", "Scheduled payday Fri, Nov 13 in 6 days").
3. Card label "NEXT SHIFT" in capitals. Real: a normal card header "Next shift" with the meta "Today".
4. "This week / 24:00 so far" with rows "Tue 3 … 8:00 – 4:00" and a chip "Starts 8:00". Real: the "Your week" card (hours by day) and day rows in the form "TUE / 3 / 8:00 AM – 4:00 PM … 8 h".
5. Header: "AR" text avatar, no bell. Real: bell and avatar glass circles.
6. Band line order: replica has the greeting then the date. Real: the meta line "Saturday, Nov 7 · Main Street" first, then the title.
7. Tab bar and icons (shared items 8).

## LOCK (lines 143-153)

Not an app screen. The product has push routes (`N/src/app/app/api/push/`), but I did not verify the notification's wording or that push is enabled. Keep it only as an honest illustration: product Spanish for the schedule is "Horario"; the range should read "9–15 de nov." in the product's closed form.

## RONDO (lines 154-176) and RONDO_ES (lines 177-200) against Rondo AI

1. **The whole screen is a chat** (user bubble, answer card with an "R" avatar, input bar with a send arrow). Real: a page of cards: "Needs your attention" issues with source lines and four actions, three tool rows, a "Conversation" card with starter questions. No bubbles, no bottom input bar.
2. **"Approve / Edit" proposal card** ("Add Dana Kim on Sunday, Nov 8"). Real: Rondo saves a **draft** ("Coverage · Draft only / Draft saved") and states that no schedule was published and nobody was notified. There is no one-tap Approve that changes the schedule.
3. **Typed questions answered.** In the product the conversation card says "Answers to typed questions are off" until the Owner approves an AI service. A replica that shows typed questions being answered shows something a new customer will not get on day one.
4. Title "Rondo", sub "Answers from Northside Café's records", back "‹ Home", "CO" avatar. Real: "Rondo AI", back "‹ More", the Owner's own initials.
5. The source chip "Published schedule · Nov 2 – 8" is a pill. Real: a grey source line under the issue ("Published shifts and recorded punches") and a white-surface button "Review source".
6. RONDO_ES: "marcó entrada a las 7:52". The product's Spanish for clocking is "ponchar" ("Sin ponchar", `N/src/components/owner-b/owner-b-copy.ts:136`). Durations "40:00", "32:04" should be "40 h", "32 h 04".

## TIME (lines 201-221) against Timecards

1. "Today, by first punch" as a per-day list does not exist. Real: a week per person with the columns Recorded, Breaks, Status, a total row, and tabs "All | In progress | Approved".
2. Glass tiles "On the clock 2 / Late today 1" are not on Timecards. Real band: "Timecards", "Nov 2–8 · 5 people · Approval opens Mon, Nov 9", and the segmented control "This week | Last week | Earlier".
3. "Late" is a tinted pill; "In since 7:58" is a pill. Real: "Clocked in now" with a green dot; lateness is "Clocked in late · 22 min" with an amber dot.
4. Durations "8:02", "35:47 h". Real: "8 h 02", "Total 155 h 48".
5. Owner tabs are correct in name (Home, Schedule, Time, Payroll, Team) but drawn as the floating bar.

## PAY (lines 222-243) against Payroll

1. **Dark ink band.** Real: the standard teal band.
2. **No scope sentence.** Real Payroll always says "Calculate pay and share statements. You pay your team outside NEVORA."
3. "Hours approved 167:44 / Pay, calculated $2,516.00" as two glass tiles, and a list "5 people / Calculated" with dollar amounts per person. Real Payroll front page: "Up next" with the period and scheduled payday, the Timecards row, three numbered steps, and "Recent payrolls" with amounts labelled "Net". Per-person pay belongs to step 2, "Review pay / Hours, rates and deductions", whose labels are "Gross pay", "Deductions", "Net pay", "Pay rate".
4. "Sample rate $15.00 an hour" is marketing wording inside the replica. The product has a pay rate per person.
5. "Payday Friday, Nov 13" should read "Scheduled payday Fri, Nov 13".
6. **Timing.** The story shows this at 10:00 PM on Saturday, Nov 7 for the period Nov 2–8. In the product the period ends Sunday and timecards "can be approved from Mon, Nov 9"; the totals include Luis Medina's Sunday shift. See the data plan for the fix.

## EMP_SCHED (lines 257-275) against Employee Schedule

1. The week strip (`.wkstrip`) uses single letters "M 9 … S 15". Real: "Mon 9 … Sun 15" (12px label over a 17px number, a 5px dot under days with shifts) inside a glass card headed "Nov 9–15" with two arrows; the selected day is a white tile with teal text.
2. Title "Schedule", sub "Week of Nov 9 – 15 · 4 shifts · 32 h". Real sub: "4 shifts · 32 h this week"; the week is in the strip's header. A glass "Availability" button sits beside the title.
3. Rows carry a tinted "8 h" pill. Real: a day block ("TUE" over "10"), "8:00 AM – 4:00 PM", "Barista · Main Street", a chevron, and a relative word ("Tomorrow") where it applies.
4. Card header "Coming up" is missing.

## EMP_REQ (lines 276-293) against Requests

1. "Yours +" card with "Approved" and "Waiting" tinted pills. Real: a hub with two rows ("Time off requests / Waiting and decided", "Shift requests / Swaps and covers"); the Time off page has a white "+ Request time off" button, a "Waiting 2 | Decided" segmented control, rows with a teal-50 calendar icon, and dot labels.
2. The block "NEW REQUEST … The Owner approves it. / Start a request" does not exist.
3. Sub "Time off and swaps" under the title is not in the product.

## KDS (lines 244-256)

Relay concept, not NEVORA. No product exists to compare it with. Keep it visibly labelled as a concept.

## Spanish pairs (`V/src/day/es/screens.json`)

Not audited line by line. Use the product's own Spanish (`N/src/components/owner-b/owner-b-copy.ts:130-201`): "Pendientes" (Things to do), "En turno" (Clocked in), "Sin ponchar" (Not clocked in), "Turnos disponibles" (Open shifts), "Hoy" / "Ver a todos", "Día de pago programado", "Preparar nómina", "Esta semana" / "Horario", "Cubrir" (Find cover), "Añadir turno", "Empleado", "Enviar aviso", "Días libres", "Personas programadas por hora", "Turnos por día".

---

# Fictional data plan

One workplace, one week, checked so every screen agrees with every other.

## The workplace

- **Northside Café**, one location, **Main Street**. With one location the product hides the location picker and leaves the place out of most row sub-lines.
- Owner: **Carmen** (account pill "Carmen", initials "C"; give her a surname only if one is agreed, since none was supplied).
- Week **Mon, Nov 2 to Sun, Nov 8, 2026** ("Nov 2–8"). Today is **Saturday, November 7**.
- Weekly pay period Nov 2–8. **Scheduled payday Fri, Nov 13.** Timecards can be approved from **Mon, Nov 9**.
- Clocker tablet: "Main Street iPad". Workspace pill "Northside Café".

## People and the published schedule

| Person | Position | Mon 2 | Tue 3 | Wed 4 | Thu 5 | Fri 6 | Sat 7 | Sun 8 | Scheduled |
|---|---|---|---|---|---|---|---|---|---|
| Ana Colón | Barista | 7a – 3p | 7a – 3p | | 7a – 3p | 7a – 3p | 7a – 3p | | 40 h |
| Dana Kim | Register | 7:30a – 3:30p | | 7:30a – 3:30p | 7:30a – 3:30p | | 7:30a – 3:30p | | 32 h |
| Alexandra Rivera | Barista | | 8a – 4p | 8a – 4p | | 8a – 4p | 8a – 4p | | 32 h |
| Jordan Torres | Kitchen | 7:30a – 3:30p | 7:30a – 3:30p | | | 7:30a – 3:30p | 7:30a – 3:30p | | 32 h |
| Luis Medina | Kitchen | | | 12p – 8p | 12p – 8p | | 12p – 8p | 12p – 8p | 32 h |
| Open shift | Register | | | | | | | 12p – 8p | 8 h |

- Day heads: Mon 24 h, Tue 24 h, Wed 24 h, Thu 24 h, Fri 24 h, **Sat 40 h**, Sun 8 h. Total **168 h, 21 shifts, 5 people**, plus one 8 h open shift.
- Shifts by day (for the bars): 3, 3, 3, 3, 3, 5, 1. Saturday is today's solid teal bar.
- Staffing line, if shown: "Staffing 95%", "168 h of 176 h" (amber bar, because the open shift is unfilled).
- Saturday by hour, 7 AM to 7 PM (13 bars): 3, 4, 4, 4, 4, 5, 5, 5, 4, 1, 1, 1, 1. "5 People", "40 h Scheduled", "5 Peak, 12 PM".

## Saturday's punches

| Person | Shift | In | Out | Recorded |
|---|---|---|---|---|
| Ana Colón | 7:00 AM – 3:00 PM | 7:00 AM | 3:02 PM | 8 h 02 |
| Dana Kim | 7:30 AM – 3:30 PM | 7:30 AM | 3:31 PM | 8 h 01 |
| Jordan Torres | 7:30 AM – 3:30 PM | **7:52 AM** (late 22 min) | 3:30 PM | 7 h 38 |
| Alexandra Rivera | 8:00 AM – 4:00 PM | **7:58 AM** | 4:00 PM | 8 h 02 |
| Luis Medina | 12:00 PM – 8:00 PM | 11:56 AM | 7:56 PM | 8 h 00 |

## What each moment shows

| Time | Screen | Figures |
|---|---|---|
| 5:45 AM | Lock screen notice | Next week Nov 9–15 is published; Alexandra has 4 shifts, 32 h (Tue 10, Wed 11, Fri 13, Sat 14, 8:00 AM – 4:00 PM). |
| 7:41 AM | Employee Home (Alexandra) | "Hours 24 h of 32 h"; "Scheduled payday Fri, Nov 13 · in 6 days"; Next shift "Today · 8:00 AM – 4:00 PM · Barista". |
| **7:45 AM** | Owner Home | "Good morning, Carmen"; "2 things need you"; Clocked in **2/5** (Ana, Dana); Not clocked in **1** (Jordan, "shift began 7:30 AM"); Open shifts **1**. Things to do: "Cover 1 open shift / Next: Sun, Nov 8, 12:00 PM – 8:00 PM" and Jordan. Today rows: Ana "Clocked in", Dana "Clocked in", Jordan "Not clocked in · 15 min", Alexandra and Luis with no status yet. |
| 7:52 AM | (off screen) | Jordan clocks in, 22 minutes late. |
| 7:58 AM | Clocker | Alexandra: PIN, "Hi, Alexandra.", "Clock in", receipt "Clock in recorded / 7:58 AM / Have a good shift, Alexandra." Band clock "7:58 AM". |
| 12:30 PM | Rondo AI | Issue: the open Register shift on Sun, Nov 8, 12:00 PM – 8:00 PM. Facts Rondo may cite: Dana Kim is off Sunday and at 32 h, so the shift takes her to 40 h; Ana Colón is already at 40 h; Luis Medina works Kitchen that day. Outcome: a saved **draft**, not a published change. |
| 4:00 PM | Timecards | Week so far: Ana 40 h, Dana 32 h 04, Alexandra 32 h 02 (clocked in now), Jordan 31 h 38, Luis 20 h 04 (clocked in now). Total **155 h 48**. Saturday alone: 8 h 02, 8 h 01, 7 h 38, 8 h 02, 4 h 04 = 35 h 47. |
| After Sunday | Payroll | Final week below. |

The current OWNER replica cannot be true at any single minute: it shows Alexandra clocked in at 7:58 and Jordan still missing, while TIME and RONDO_ES say Jordan clocked in at 7:52. The 7:45 AM moment above removes the contradiction. If the hero must show Alexandra clocked in, use 8:05 AM instead: "Clocked in 4/5", "Not clocked in 0", title "1 thing needs you", Jordan's row reads "Clocked in late · 22 min".

## Final week and pay

| Person | Recorded | Gross at $15.00 |
|---|---|---|
| Ana Colón | 40 h 00 (8 h 00, 7 h 58, 8 h 00, 8 h 00, 8 h 02) | $600.00 |
| Dana Kim | 32 h 04 (8 h 01, 8 h 00, 8 h 02, 8 h 01) | $481.00 |
| Alexandra Rivera | 32 h 02 (8 h 00, 8 h 00, 8 h 00, 8 h 02) | $480.50 |
| Jordan Torres | 31 h 38 (8 h 00, 8 h 00, 8 h 00, 7 h 38) | $474.50 |
| Luis Medina | 32 h 00 (8 h 00, 8 h 00, 8 h 00, 8 h 00) | $480.00 |
| **5 people** | **167 h 44** | **$2,516.00** |

All sums check. Label the money "Gross pay" (the product's word). Do not label it "Net": net needs deductions, and none are defined here. Every person has the same $15.00 rate in this sample; show it as each person's "Pay rate", not as a "sample rate" inside the product frame.

**The 10:00 PM problem, and two ways to fix it.** These totals include Sunday, and the product opens timecard approval on Monday, so "payroll is calculated at 10:00 PM on Saturday" cannot show 167 h 44 for Nov 2–8.

- Option A (recommended): keep the Saturday story to the evening state the product really shows, the Payroll page's "Up next" for Nov 2–8 with "Scheduled payday Fri, Nov 13" and the Timecards row "Can be approved from Mon, Nov 9", and move the 167 h 44 / $2,516.00 figures to a clearly dated closing beat ("Monday, Nov 9: payroll is calculated").
- Option B: at 10:00 PM show the previous, closed period (Oct 26–Nov 1, payday Fri, Nov 6) as an approved row in "Recent payrolls". This needs a second set of numbers and loses the link to Jordan's late Saturday.

## Other fixed values

- Employee requests (Alexandra): time off "Nov 27", sub "Fri · All day", status "Approved" (it belongs under "Decided"); a swap for Sat, Nov 21 with Dana Kim, status "Waiting".
- Short names on the Clocker: "Alexandra R.", "Ana C.", "Dana K.", "Jordan T.", "Luis M.".
- Avatar initials: AC, DK, AR, JT, LM. Workspace mark "NC".
- No real person's name anywhere. The product captures show "Jose Natal", "James Ortiz", "Gabriela Santos", "Northside Café & Bakery", "Calle Loíza", "Condado", "Puerto Rico time", "Northside QA Workforce": none of these may be copied into the site.

---

# Things the marketing site must not show

Each item names what is wrong and where the evidence is.

1. **Rondo answering typed questions in a chat.** The conversation card states "Answers to typed questions are off" / "They need an AI service that you approve. The checks on this page work without it." Evidence: `N/src/components/owner-advisor/advisor-copy.ts:40-42`, `N/DESIGN.MD:769`. Rondo AI is also behind a feature flag (`N/src/lib/feature-flags.ts:15`, `NEVORA_OWNER_ADVISOR_ENABLED`); a workspace without it sees "Rondo AI is off" (`N/docs/handoffs/2026-11-18-claude-rondo-ai-ui/rondo-st-off-1440-fold.png`). Show what works without an AI service: the "Needs your attention" issues, their sources, and coverage drafts.
2. **Rondo changing the schedule with "Approve".** The product saves drafts and says so: "No schedule was published and no employee notification was created." and "Planning coverage does not confirm employee acceptance, attendance or resolved business coverage." Evidence: `N/docs/product/review-2026-11-21-qa/claude-cloud-session/jose-screenshots/rondo-coverage-draft-desktop.png`. The briefing itself says "Your briefing choices do not change schedules or time records."
3. **Sparkle, wand, robot or brain glyphs, gradients or glows for Rondo.** Evidence: `N/DESIGN.MD:760-781`; `N/src/components/nav-icon.tsx:55-57`. The glyph is `ChatsCircle`.
4. **"No pay rates for this week's shifts" and the "Base scheduled pay / Estimate" card in its empty state.** It appears in the reference capture `S/ref/nevora/schedule-week-1440.png` because the QA workspace has no rates. Evidence for the state: `N/DESIGN.MD:822-824`. Either show the card filled or leave it out.
5. **Overdue payroll warnings.** "Nov 2–8 has no payroll", "2 pay periods have no payroll", "Scheduled payday was Fri, Nov 13", the red notice and "Prepare Nov 2–8". They are QA leftovers in `S/ref/nevora/owner-home-1440.png` and `S/ref/nevora/payroll-1440.webp` (strings at `N/src/components/owner-b/owner-b-copy.ts:56-59`). Also leave out "Correction" and struck-through "Replaced by a correction" payroll rows.
6. **"Finish setting up — 5 of 7 done" and any "17 things need you" backlog.** Setup and QA noise from the same captures.
7. **Anything that says NEVORA pays people or files taxes.** No "Submit payroll", "Submit by Monday", "Run payroll", "Pay your team", direct deposit or tax filing. The product's own line is "Calculate pay and share statements. You pay your team outside NEVORA." (`N/DESIGN.MD:717-720`), and the employee Pay page says "Your employer pays you. NEVORA shows your pay statement." The current OWNER replica's "Submit by Monday" chip breaks this.
8. **Payroll calculated before the period closes.** Timecards for Nov 2–8 "can be approved from Mon, Nov 9" (pattern in `S/ref/nevora/timecards-1440.webp`: "Approval opens Mon, Nov 30" for Nov 23–29). See the data plan.
9. **Clocking in from the phone.** Employee Home says "Clock in on the Main Street tablet" as text. A button with that label, as in the EMP replica, implies phone clock-in.
10. **Pay, weekly totals, full names or shift details on the Clocker receipt.** Evidence: `N/DESIGN.MD:479-485`; the receipt markup has only the time, a greeting, the countdown and a reference.
11. **Insights with invented charts.** Insights is a real page (`N/src/lib/navigation.ts:32`, `N/DESIGN.MD:1491`), but I did not capture or study it, and `N/DESIGN.MD:1498` lists "Payroll cost on Insights" as not available. Do not draw an Insights screen or promise payroll cost reporting without checking the live page first.
12. **A dark Payroll or Pay band, floating tab bars, tinted status pills, pill buttons inside the app, a red sidebar badge, a breadcrumb.** All are retired or never existed (see "Read this first").
13. **"Open Clocker", "Templates", "Publish changes", "Message" as visible buttons on Home or Schedule.** None is on those screens in the captures or the source I read.
14. **QA data and real names** (listed at the end of the data plan), and the "WORKFORCE" workspace name "Northside QA Workforce".
15. **A "sample rate" label inside a product frame.** Put the "$15.00 sample rate" disclosure in the page's own caption, outside the device.
16. **Lock-screen push wording presented as verbatim product copy.** Push routes exist (`N/src/app/app/api/push/`), but the notice text in the LOCK replica is not taken from the product.

## What I could not verify

- The Owner's phone Timecards screen and the Payroll "Review pay" screen (no capture viewed; labels come from string searches).
- The Employee Requests hub's exact rows (taken from the Owner copy at `owner-b-copy.ts:92` and the Time off sub-page capture).
- Exact sizes inside the Timecards table and the hourly chart's grid gap and height (measured from captures, not read from source).
- Whether the "This week" shift count includes open shifts.
- `V/src/day/es/screens.json` was not compared line by line.
- The remaining replica captures (lock, EMP_SCHED, EMP_REQ, RONDO_ES, kiosk, KDS) were compared from their HTML, not from the rendered images.

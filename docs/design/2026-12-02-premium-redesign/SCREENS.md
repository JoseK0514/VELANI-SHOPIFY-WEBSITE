# The drawn NEVORA screens

The marketing site shows NEVORA with drawings, not screenshots: static HTML and CSS with sample data, sharp at any
size. This guide covers what exists, how a screen is sized and placed, the hooks for motion, the sample data, and what
was left out. The audit the drawings follow is `SCREEN-FIDELITY.md` in this folder.

| File | What it holds |
| --- | --- |
| `src/day/screens.html` | Every screen (`<!--@SCR_NAME-->`) and the shared parts (`<!--@PART_NAME-->`). English is the one source. |
| `src/day/es/screens.json` | Spanish: exact phrase pairs per part and per screen. A pair that no longer matches stops the build. |
| `src/day/devices.css` | Section 1 font, 2 sizes and the plain presentation, 3 device frames, 4 the app kit, 5 scenes, 6 lock screen and Relay, 7 plan cards, 8 older drawings the NEVORA and Rondo pages still use. |
| `src/day.mjs` | Fills screens into page bodies (`{{SCR_NAME}}`), builds the Spanish versions, exports `dayScreen(key, { lang })` and `DAY_SCREENS`. |
| `public/assets/nevora-inter-latin.woff2` | Inter 4 variable, Latin subset, SIL OFL 1.1 (`docs/licenses/inter-OFL.txt`). Only `.nv-screen` uses it. |

## Screens

| Key | `data-screen` | Size | What it shows |
| --- | --- | --- | --- |
| `SCR_OWNER` | `owner-home` | desktop | Owner Home, Saturday 7:45 AM: greeting, live figures, shortcuts, Things to do, Today, payday, This week |
| `SCR_SCHED` | `owner-schedule` | desktop | Schedule week grid, Nov 2–8, published, one open shift on Sunday |
| `SCR_TIMECARDS_D` | `owner-timecards` | desktop | Timecards, Saturday 4:00 PM: five people, recorded hours, breaks, status, total |
| `SCR_PAYROLL_D` | `owner-payroll` | desktop | Payroll: weekly payroll amounts, gross total, Up next steps, Approve payroll |
| `SCR_TEAM_D` | `owner-team` | desktop | Team list with who is on the clock, Team tools |
| `SCR_RONDO_D` | `owner-rondo` | desktop, 1250 tall | Rondo AI: Needs your attention, coverage draft waiting for approval, Conversation with source, ask field, tools, Owner priorities |
| `SCR_EMP` | `employee-home` | phone | Employee Home (Alexandra, 7:41 AM): hours, payday, next shift, Your week |
| `SCR_EMP_SCHED` | `employee-schedule` | phone | Employee Schedule, week of Nov 9–15: confirm the week, Coming up |
| `SCR_EMP_TIME` | `employee-time` | phone | Employee Time, Saturday noon: clocked in, this week's rows |
| `SCR_EMP_PAY` | `employee-pay` | phone | Employee Pay: scheduled payday, last pay statement, earlier statements (no amounts) |
| `SCR_EMP_REQ` | `employee-requests` | phone | Requests, Time off: two requests waiting |
| `SCR_TIME` | `owner-timecards-phone` | phone | Owner Timecards on the phone (plays on Home: rows land one by one) |
| `SCR_PAY` | `owner-payroll-phone` | phone | Owner Payroll on the phone (plays on Home: amounts resolve) |
| `SCR_RONDO` | `owner-rondo-phone` | phone | Rondo AI on the phone (plays on Home and the Rondo page) |
| `SCR_RONDO_ES` | `owner-rondo-phone-es` | phone | Rondo AI answering in Spanish; Spanish on every page |
| `SCR_CLOCK_READY` | `clocker-names` | tablet | Clocker: big clock and the name picker |
| `SCR_CLOCK_PIN` | `clocker-pin` | tablet | Clocker: PIN pad, two digits in |
| `SCR_CLOCK_LIVE` | `clocker-ready` | tablet | Clocker: "Hi, Alexandra." with Clock in; the band clock follows the visitor's time on Home |
| `SCR_CLOCK_DONE` | `clocker-flow` | tablet | Clocker: PIN pad then "Clock in recorded" (plays on Home) |
| `SCR_LOCK` | `lock-screen` | phone | The phone's own lock screen with the "Horario publicado" notice (system look, not NEVORA) |
| `SCR_KDS` | `relay-kitchen` | wall | Relay kitchen screen. A concept, and it says so on the screen |

Shared parts: `PART_SIDE on=` (sidebar; `home schedule time payroll team todo rondo`), `PART_TOP` (search, bell, account),
`PART_PHEAD who=` and `PART_PBACK who= to=` (phone header), `PART_TABS_OWNER on=` and `PART_TABS_EMP on=` (five tabs),
`PART_CKBAND a=data-live|data-fixed time=` (Clocker's band). A part is included with `{{>PART_NAME key=value}}`.
Icons are Phosphor: `{{I:name}}` bold, `{{I:name:fill}}`, `{{I:name:duotone}}`, `{{I:name:regular}}`.

## How a screen is sized

Every screen is one element, `.nv-screen` plus a size class, drawn in the app's own pixels at a fixed natural size:

| Class | Natural size | `.shot` class |
| --- | --- | --- |
| `.nv-desk` | 1440 × 900 (`--h` can be raised inline; Rondo AI uses `--h:1250px`) | `.shot` |
| `.nv-phone` | 390 × 844 | `.shot.shot-phone` |
| `.nv-tab` | 1180 × 820 | `.shot.shot-tab` |
| `.nv-wall` | 1300 × 730 | `.shot.shot-wall` |

A screen never reads its container. It sets its own font, colours, line height and box sizing, and every class inside it
starts with `n-`, so page styles do not reach in and the screen does not leak out. To fit a space, a wrapper scales the
whole screen with a transform. Text and icons are vector, so any scale is sharp.

### Placing a screen flat (no hardware)

```html
<div class="shot flat">{{SCR_SCHED}}</div>                              <!-- desktop -->
<div class="shot shot-phone flat">{{SCR_EMP}}</div>                     <!-- phone -->
<div class="shot shot-tab flat">{{SCR_CLOCK_PIN}}</div>                 <!-- tablet -->
<div class="shot flat" style="--sh:1250">{{SCR_RONDO_D}}</div>          <!-- the tall page -->
<div class="shot shot-phone flat bare" style="--sh:560">{{SCR_EMP_TIME}}</div>
```

- `.shot` takes the width of its parent and scales the screen to it with CSS alone (container units; no script). Give
  the parent a width, or put `.shot` in a grid or flex cell that has one.
- `--sw` and `--sh` are the natural width and the height to show. A smaller `--sh` crops from the top; a larger one shows
  more of a tall page. `--k` replaces the scale with a plain number if a fixed scale is wanted.
- `.flat` adds a 1px hairline (always one line, whatever the scale) and the screen's own corner radius (`--sr`: 14
  desktop, 40 phone, 26 tablet, at natural size; it scales with the screen).
- `.bare` on a phone removes the status bar and home-indicator space, for a phone screen that should read as a page.
- A Spanish screen on an English page: `{{ES_SCR_NAME}}`. On Spanish pages `{{SCR_NAME}}` is already Spanish.

### Placing a screen in a device frame

The frames are unchanged. They hold the screen at natural size and the `.fit[data-nw]` wrapper is scaled by the page
script (`data-nw` is the frame's natural width):

```html
<div class="fit" data-nw="1500"><div class="mac"><div class="lid"><div class="sc"><div class="notch"></div>{{SCR_OWNER}}</div></div><div class="base"></div></div></div>
<div class="fit" data-nw="422"><div class="iph"><div class="bz"><div class="sc"><span class="di"></span>{{SCR_EMP}}<span class="hb"></span></div></div></div></div>
<div class="ipd"><div class="bz"><span class="cam"></span><div class="sc">{{SCR_CLOCK_LIVE}}</div></div></div>
<div class="fit" data-nw="1340"><div class="kd"><div class="bz"><div class="sc">{{SCR_KDS}}</div></div><div class="arm"></div>…</div></div>
```

The MacBook's panel is 1280 wide and the desktop app is drawn at 1440, so `.mac .sc > .nv-desk` sits at 8/9 scale.

## Hooks for motion

Stable `data-*` attributes; scripts and tests should select these, not the `n-` classes.

**Every screen**: `data-screen` (root), `data-card="…"` (each card), `data-action="…"` (each button a story may press),
`data-status` (a status label).

**Owner Home**: `data-greet="Carmen"` (the Home page rewrites the greeting by time of day), `data-headline`, `data-stats`
and `data-stat="clocked-in|not-clocked-in|open-shifts"` with `data-stat-value` inside, `data-todo="open-shift|not-clocked-in"`
(Things to do rows), `data-todo-count`, `data-on-now="ac|dk|jt|ar|lm"` (Today rows), `data-chart="hours|days"`
(bars are the `<i>` children; `data-state="now"`, `data-today`), `data-card="payday"`, `data-action="find-cover|prepare-payroll"`.

**Schedule**: `data-shift="<person>-<day>"` on every capsule (`ar-tue` … `lm-sun`) and `data-shift="open-sun"` on the open
shift; `data-person` and `data-week-hours` on each name cell. Publish: the root carries `data-state="published"`. Set it to
`draft` and the Publish button (`data-publish`) and the Draft status (`data-publish-status` with `data-when="draft"`)
appear, by CSS. The draft capsule Rondo proposes is in the grid, hidden: `[data-shift="dk-sun"][data-draft][hidden]`;
remove `hidden` to show it, remove `data-draft` to turn it into a published capsule.

**Timecards**: `data-timecard-row="<person>"` with `data-minutes`, `data-timecard-recorded` inside, `data-timecard-totals`
(the total row) and `data-timecard-total`. On the phone the same, plus the scene hooks below.

**Payroll**: `data-pay-row="<person>"`, `data-pay-amount` with `data-v` (cents), `data-pay-totals`, `data-pay-total`,
`data-pay-hours`, `data-pay-status`, `data-scope` (the "You pay your team outside NEVORA" line), `data-step="done|now|"`.

**Rondo AI**: `data-rondo-question`, `data-rondo-answer`, `data-rondo-source`, `data-rondo-ask` (the ask field block),
`data-rondo-change` (the proposed assignment), `data-rondo-consent`, `data-rondo-approve` (the approve control),
`data-rondo-status`; on the desktop also `data-attention-row`, `data-attention-source`,
`data-action="review-source|track|later|dismiss"`. The phone's answer is `data-words` (scripts split it into words).

**Clocker**: `data-clock`, `data-clock-digits`, `data-clock-meridiem`; `data-live-time`, `data-live-mer`, `data-live-date`
only on `SCR_CLOCK_LIVE` (other tablets carry `data-fixed-*` so they keep 7:57 or 7:58); `data-name="<person>"`
(name picker); `data-pin`, `data-pin-dot` (four), `data-pin-keys`, `data-pin-key="0…9|clear|back"`, `data-pin-continue`;
`data-clocked-in` (the confirmation card), `data-clocked-in-mark`, `data-clocked-in-time`, `data-countdown`.

**Employee**: `data-stat="hours|payday|week|breaks"`, `data-shift="ar-<day>"` (Coming up rows), `data-timecard-row`,
`data-statement`, `data-request`, `data-back`.

**Lock screen and Relay**: `data-notification`; `data-ticket="<number>"`, `data-ticket-timer`, `data-action="bump"`.

**Scenes that already play** (one attribute, every state is CSS; kept from the previous screens so `home.js` and
`rondo.js` work unchanged):

| Screen | Set | States |
| --- | --- | --- |
| `.ck-scene` | `data-ck` | 0 empty, 1 to 4 PIN dots fill (4 enables Continue), 5 the confirmation replaces the PIN card and the check draws |
| `.ro-scene` | `data-ro` | 0 question in the ask field, 1 asked, 2 answer shown, 3 source and the draft card follow |
| `.tm-scene` | class `off` on `.tr[data-h]` rows | a row with `off` has not landed; `[data-tm-total]` holds the sum |
| `.py-scene` | class `pend` on `[data-v]` | not calculated yet; `[data-py-total]`, `[data-py-top]`, `[data-py-chip][data-state="pending|done"]` |
| lock screen | `--n0` (0 to 1) on an ancestor | the notice `.lk-n` arrives |

Two script changes went with the rebuild, both in `src/day/home.js`: the timecard total now reads like the product
("155 h 48", not "155:48 h"), and the payroll status sets `data-state` instead of the old chip classes.

## Sample data (fictional)

| | |
| --- | --- |
| Workplace | Northside Café, one location: Main Street (tablet "Main Street iPad", Eastern time) |
| Owner | Carmen |
| Team (listed A to Z by first name, as the app does) | Alexandra Rivera, Barista · Ana Colón, Barista · Dana Kim, Register · Jordan Torres, Kitchen · Luis Medina, Kitchen |
| The day | Saturday, November 7. Week Nov 2–8. Next week Nov 9–15 |
| Planned week | 21 shifts, 168 h of 176 h needed (Staffing 95%); one open shift, Sunday 12:00 PM – 8:00 PM, Register |
| Shifts | Alexandra 8a–4p Tue Wed Fri Sat (32 h) · Ana 7a–3p Mon Tue Thu Fri Sat (40 h) · Dana 7:30a–3:30p Mon Wed Thu Sat (32 h) · Jordan 7:30a–3:30p Mon Tue Fri Sat (32 h) · Luis 12p–8p Wed Thu Sat Sun (32 h) |
| Saturday 7:45 AM (Owner Home, Team, Rondo AI) | Ana and Dana clocked in (2/5), Jordan not clocked in for his 7:30 shift, 1 open shift; "2 things need you" |
| Saturday 7:58 AM | Alexandra clocks in on the tablet, two minutes early |
| Saturday 4:00 PM (Timecards) | Alexandra 32 h 02 (clocked in), Ana 40 h, Dana 32 h 04, Jordan 31 h 38, Luis 20 h 04 (clocked in). Total 155 h 48 |
| Week closed (Payroll) | 167 h 44 at $15.00/h: $480.50, $600.00, $481.00, $474.50, $480.00. Gross pay $2,516.00. Scheduled payday Fri, Nov 13 |
| Rondo | "Who can cover the open shift on Sunday?" Dana Kim is off Sunday at 32 h; the shift brings her to 40 h. Source: Published schedule · Nov 2–8 |
| Alexandra's phone | Hours 24 h of 32 h before her Saturday shift; next week 4 shifts, 32 h; time off requests Dec 24 and Dec 31 |

Conflicts in the old screens and how they were settled: the week is Nov 2–8 everywhere; durations use the product's
"32 h 02" form, never "32:02"; every shift is 8 hours including one 30 minute break; the hourly rate is $15.00 for
everyone so the gross total can be checked by hand (167 h 44 × $15.00 = $2,516.00); payroll says "Gross pay" and
never shows net pay, taxes or a bank transfer.

Additions that the audit's plan did not specify and that are invented to fill real columns: break totals on Timecards
(2 h, 2 h 30, 2 h, 2 h, 1 h; total 9 h 30), Alexandra's two time off requests, earlier pay statement dates (Oct 23,
Oct 30, Nov 6), the Owner priorities text, and the Relay tickets.

## Spanish

Latin American Spanish as spoken in Puerto Rico (ponchar, talonario, patrono), the product's short dates ("2–8 de nov.",
"vie, 13 nov") and lower-case day names, as the app prints them. Clock times follow one rule in `day.mjs`
("7:58 AM" becomes "7:58 a. m.", with no-break spaces so a time never splits across lines). The Clocker's language button
shows the other language ("Español" on English screens, "English" on Spanish ones). People, the café, Main Street and
menu items keep their names.

## Left out on purpose

- **Net pay, taxes, deductions amounts, bank or card details, "Pay now"**: NEVORA calculates pay; the Owner pays outside it.
- **Recent payrolls, corrections history, "2 pay periods have no payroll"**: real, but they tell a problem story the site does not tell.
- **Insights content, "What this measures", Base scheduled pay card, location picker**: secondary panels; one location keeps the sample simple.
- **Employee Home's "Right now" warning and Things to do list, open shifts to pick up, "What changed"**: the real page is long; the drawing keeps the first screenful.
- **Employee pay amounts**: the pay statement belongs to the employee; the site shows that it exists, not a number.
- **Glass blur behind the figures and the tab bar**: over a smooth gradient it changes nothing visible and costs paint time when a screen is scaled or animated. The lock screen notice keeps its blur.
- **Portrait Clocker**: the real captures are portrait; the site's iPad is landscape, so the drawing uses the app's wide layout (band on the left).

## Known differences to raise before launch

- **Payroll is a composite.** The real Payroll page lists pay runs and the review step is a separate page. The drawing puts
  the review amounts on the Payroll page so one screen shows hours, rate and gross pay. It is dated after the week closes
  (timecards "Approved Mon, Nov 9"), so the Home story's "10:00 PM Saturday" beat is earlier than the screen it shows.
- **Rondo shows an answered typed question.** In the product, typed answers are off until the Owner turns on an AI service;
  the drawing shows the state after that.
- **The word "draft" appears in drawn screens** (schedule legend, Rondo's coverage draft). `tests/site.test.mjs` still
  bans "preview", "draft" and "unpublished" on every page, and lets through only the exact product labels listed in
  `APP_DRAFT_LABELS`.
- **Share images** (`scripts/og/`) were not regenerated; they still show the previous drawings.
- **The NEVORA page's own kiosk, schedule and timecard drawings and the Rondo page's question cards** are written in those
  page bodies with the older classes (devices.css section 8). They were not rebuilt here.

## Looking at the screens

A screen can be rendered on its own with `dayScreen(key, { lang })` from `src/day.mjs`, wrapped in `.shot`, with
`/assets/velani-day.css` and `/assets/velani-day-devices.css` linked, and served by `node scripts/serve.mjs`.

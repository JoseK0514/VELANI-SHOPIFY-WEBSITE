# The drawn NEVORA screens

The marketing site shows NEVORA with drawings, not screenshots: static HTML and CSS with sample data, sharp at any
size. This guide covers what exists, how a screen is sized and placed, the hooks for motion, the sample data, and what
was left out. The audit the drawings follow is `SCREEN-FIDELITY.md` in this folder.

| File | What it holds |
| --- | --- |
| `src/day/screens.html` | Every screen (`<!--@SCR_NAME-->`) and the shared parts (`<!--@PART_NAME-->`). English is the one source. |
| `src/day/es/screens.json` | Spanish: exact phrase pairs per part and per screen, copied from the product's own Spanish. A pair that no longer matches stops the build. |
| `src/day/devices.css` | Section 1 font, 2 sizes, 3 device frames, 4 the app kit, 5 scenes, 6 lock screen and Relay, 7 plan cards, 8 the small cards pages draw themselves (NEVORA highlights, Rondo answers and approval). |
| `src/day.mjs` | Fills screens into page bodies, builds the Spanish versions, exports `dayScreen(key, { lang })` and `DAY_SCREENS`. |
| `public/assets/nevora-inter-latin.woff2` | Inter 4 variable, Latin subset, SIL OFL 1.1 (`docs/licenses/inter-OFL.txt`). Only `.nv-screen` uses it. A test checks the file, the licence and that the stylesheet names no other origin. |

## Screens

| Key | `data-screen` | Size | What it shows |
| --- | --- | --- | --- |
| `SCR_OWNER` | `owner-home` | desktop | Owner Home, Saturday morning: "2 things need you", live figures, shortcuts, Things to do, Today, payday, This week |
| `SCR_SCHED` | `owner-schedule` | desktop | Schedule week grid, Nov 2–8, published, one open shift on Sunday |
| `SCR_SCHED_NEXT` | `owner-schedule` (`data-week="2026-11-09"`) | desktop | Next week, Nov 9–15, as a draft: 21 draft shifts, the Publish button and the Draft status. The NEVORA page's Publish demo |
| `SCR_TIMECARDS_D` | `owner-timecards` | desktop | Timecards, Saturday 4:00 PM: five people, recorded hours, breaks, status, total; approval opens Mon, Nov 9 |
| `SCR_PAYROLL_D` | `owner-payroll` | desktop | Payroll's front page: Recent payrolls with Payroll history, Up next (period, timecards, three numbered steps) |
| `SCR_TEAM_D` | `owner-team` | desktop | Team list with who is on the clock, and the three team tools |
| `SCR_RONDO_D` | `owner-rondo` | desktop, 1140 tall | Rondo AI in the product's order: Conversation (Answer and reasoning, source, ask field), the coverage draft, then "Tools and saved work" folded closed |
| `SCR_EMP` | `employee-home` | phone | Employee Home (Alexandra, 7:41 AM): "Welcome back, Alexandra", hours, payday, next shift, Your week |
| `SCR_EMP_SCHED` | `employee-schedule` | phone | Employee Schedule on Saturday, looking at the published week of Nov 9–15: confirm the week, Coming up |
| `SCR_EMP_TIME` | `employee-time` | phone | Employee Time, Saturday noon: clocked in, this week's rows |
| `SCR_EMP_PAY` | `employee-pay` | phone | Employee Pay: scheduled payday, last pay statement, earlier statements (no amounts) |
| `SCR_EMP_REQ` | `employee-requests` | phone | Requests, Time off: two requests waiting |
| `SCR_TIME` | `owner-timecards-phone` | phone | Owner Timecards on the phone (plays on Home: rows land one by one) |
| `SCR_PAY` | `owner-payroll-phone` | phone | Owner Payroll on Saturday 10:00 PM: Up next for Nov 2–8, scheduled payday, the three steps, Recent payrolls. Nothing is calculated yet |
| `SCR_PAY_PEOPLE` | `owner-payroll-people` (`data-day="2026-11-09"`) | phone | Review payroll, People, on Monday Nov 9 after the week closed: totals and each person's amount (plays on Home: amounts resolve) |
| `SCR_RONDO` | `owner-rondo-phone` | phone | Rondo AI on the phone (plays on Home and the Rondo page) |
| `SCR_RONDO_ES` | `owner-rondo-phone-es` | phone | Rondo AI answering in Spanish, with the earlier exchange folded; Spanish on every page |
| `SCR_CLOCK_READY` | `clocker-names` | tablet | Clocker: big clock and the name picker (five tiles, no search, as the product does under 12 names) |
| `SCR_CLOCK_PIN` | `clocker-pin` | tablet | Clocker: PIN pad, two digits in |
| `SCR_CLOCK_LIVE` | `clocker-ready` | tablet | Clocker: "Hi, Alexandra." with Clock in; the band's clock digits follow the visitor's time on Home, the date does not |
| `SCR_CLOCK_DONE` | `clocker-flow` | tablet | Clocker's whole flow in one scene: PIN pad, the person's card with Clock in, then "Clock in recorded" (plays on Home; works on the NEVORA page) |
| `SCR_LOCK` | `lock-screen` | phone | The phone's own lock screen with the "Horario publicado" notice (system look, not NEVORA) |
| `SCR_KDS` | `relay-kitchen` | wall | Relay kitchen screen. A concept, and it says so on the screen |

Shared parts: `PART_SIDE on=` (sidebar; `home schedule time payroll team todo rondo`), `PART_TOP` (search, bell, account),
`PART_PHEAD who=` and `PART_PBACK who= to=` (phone header), `PART_TABS_OWNER on=` and `PART_TABS_EMP on=` (five tabs),
`PART_CKBAND a=data-live|data-fixed time=` (Clocker's band). A part is included with `{{>PART_NAME key=value}}`.
Icons are Phosphor: `{{I:name}}` bold, `{{I:name:fill}}`, `{{I:name:duotone}}`, `{{I:name:regular}}`. A phone's status
bar is `{{SB:h:mm}}`; each screen carries the time of its moment in the story.

## How a screen is sized

Every screen is one element, `.nv-screen` plus a size class, drawn in the app's own pixels at a fixed natural size:

| Class | Natural size |
| --- | --- |
| `.nv-desk` | 1440 × 900 (`--h` can be set inline; Rondo AI uses `--h:1140px`) |
| `.nv-phone` | 390 × 844 |
| `.nv-tab` | 1180 × 820 |
| `.nv-wall` | 1300 × 730 |

A screen never reads its container. It sets its own font, colours, line height and box sizing, and every class inside it
starts with `n-`, so page styles do not reach in and the screen does not leak out. Text and icons are vector, so any
scale is sharp.

### Placing a screen

A screen always sits in a device frame. The frame holds it at natural size and the `.fit[data-nw]` wrapper is scaled by
the page script (`data-nw` is the frame's natural width):

```html
<div class="fit" data-nw="1500"><div class="mac"><div class="lid"><div class="sc"><div class="notch"></div>{{SCR_OWNER}}</div></div><div class="base"></div></div></div>
<div class="fit" data-nw="422"><div class="iph"><div class="bz"><div class="sc"><span class="di"></span>{{SCR_EMP}}<span class="hb"></span></div></div></div></div>
<div class="ipd"><div class="bz"><span class="cam"></span><div class="sc">{{SCR_CLOCK_LIVE}}</div></div></div>
<div class="fit" data-nw="1340"><div class="kd"><div class="bz"><div class="sc">{{SCR_KDS}}</div></div><div class="arm"></div>…</div></div>
```

The MacBook's panel is 1280 wide and the desktop app is drawn at 1440, so `.mac .sc > .nv-desk` sits at 8/9 scale.
`SCR_SCHED` and `SCR_SCHED_NEXT` are shorter than 900 pixels of content; the space under the grid is the app's own
canvas and shows only inside the MacBook.

The frameless `.shot` / `.flat` / `.bare` scaling classes from the first round were removed: no page used them and
their scale had no fallback for older browsers.

Language tokens in a page body:

| Token | Result |
| --- | --- |
| `{{SCR_NAME}}` | English on English pages, Spanish on Spanish pages |
| `{{ES_SCR_NAME}}` | Spanish on every page |
| `{{EN_SCR_NAME}}` | English on every page (the NEVORA page's time clock carries both languages this way) |

### On a phone

A MacBook at phone width would be too small to read, so each page chooses what a phone sees:

- Home hero and NEVORA hero (600 px and under): the MacBook and iPad are hidden and one phone screen stands in at a
  size that reads. The NEVORA hero does not pin or zoom at that width.
- NEVORA Schedule and Timecards: the MacBook keeps a minimum width of 760 px (about half size) and its panel scrolls
  sideways, starting past the app's sidebar.
- NEVORA team phones: one row to swipe instead of the fan. Payroll phones stack.
- NEVORA time clock (760 px and under): the Clocker's cards without the iPad around them.

## Hooks for motion

Stable `data-*` attributes; scripts and tests should select these, not the `n-` classes.

**Every screen**: `data-screen` (root), `data-card="…"` (each card), `data-action="…"` (each button a story may press),
`data-status` (a status label).

**Owner Home**: `data-headline`, `data-stats` and `data-stat="clocked-in|not-clocked-in|open-shifts"` with
`data-stat-value` inside, `data-todo="open-shift|not-clocked-in"` (Things to do rows), `data-on-now="ac|dk"` (Today rows),
`data-chart="hours|days"` (bars are the `<i>` children; `data-state="now"`, `data-today`),
`data-card="things-to-do|payday|…"`, `data-action="find-cover|prepare-payroll"`. The greeting is fixed text; no script
rewrites it. The NEVORA hero's callouts name their target with `data-at` (`stats`, `things-to-do`, `payday`) and are
placed from that element's position, so a change to the screen cannot leave a label on the wrong card; a test checks
each name exists on the screen.

**Schedule**: `data-shift="<person>-<day>"` on every capsule (`ar-tue` … `lm-sun`) and `data-shift="open-sun"` on the open
shift; `data-person` and `data-week-hours` on each name cell. The root carries `data-state="published|draft"`: in `draft`
the Publish button (`data-publish`) and the Draft status (`data-publish-status`, with `data-when="draft|published"`
spans) show, by CSS. A capsule with `data-draft` is drawn as a draft; remove the attribute to publish it. On
`SCR_SCHED` the capsule Rondo proposes is in the grid, hidden: `[data-shift="dk-sun"][data-draft][hidden]`. On
`SCR_SCHED_NEXT` every capsule starts as a draft; the NEVORA page's Publish button sets `data-state="published"` and
removes `data-draft`, and Reset puts both back.

**Timecards**: `data-timecard-row="<person>"` with `data-minutes`, `data-timecard-recorded` inside, `data-timecard-totals`
(the total row) and `data-timecard-total`. On the phone the same, plus the scene hooks below.

**Payroll**: on the front page `data-up-next="period|timecards"`, `data-step`, `data-payroll="<period>"` (Recent payrolls
rows), `data-pay-period`, `data-scope` (the "You pay your team outside NEVORA" line). On the People page
`data-pay-row="<person>"`, `data-pay-amount` with `data-v` (cents), `data-pay-totals`, `data-pay-total`.

**Rondo AI**: `data-rondo-question`, `data-rondo-answer`, `data-rondo-source`, `data-rondo-ask` (the ask field block),
`data-rondo-askbtn`, `data-rondo-change` (the proposed assignment), `data-rondo-consent`, `data-rondo-approve` (the save
control), `data-fold="earlier|tools"` (the folded rows). The phone's answer is `data-words` (scripts split it into words).

**Clocker**: `data-clock`, `data-clock-digits`, `data-clock-meridiem`, `data-clock-date`; `data-live-time` and
`data-live-mer` only on `SCR_CLOCK_LIVE` (other tablets carry `data-fixed-*` so they keep 7:57 or 7:58; the date is
never live); `data-name="<person>"` (name picker); `data-pin`, `data-pin-dot` (four), `data-pin-keys`,
`data-pin-key="0…9|clear|back"`, `data-pin-continue`, `data-pin-help` (the line under the PIN box, which also carries the
"PIN not recognized" message), `data-pin-live` (a screen-reader status line), `data-lang-toggle`;
`data-action="clock-in"` (on the person's card), `data-done`; `data-clocked-in` (the receipt), `data-clocked-in-mark`,
`data-clocked-in-time`, `data-countdown`.

**Employee**: `data-stat="hours|payday|week|breaks"`, `data-shift="ar-<day>"` (Coming up rows), `data-timecard-row`,
`data-statement`, `data-request`, `data-back`.

**Lock screen and Relay**: `data-notification`; `data-ticket="<number>"`, `data-ticket-timer`, `data-action="bump"`.

**Scenes that play** (one attribute, every state is CSS):

| Screen | Set | States |
| --- | --- | --- |
| `.ck-scene` | `data-ck` | 0 empty, 1 to 4 PIN dots fill (4 enables Continue), 5 the person's card ("Hi, Alexandra." with Clock in) replaces the PIN card, 6 Clock in pressed, 7 the receipt replaces it and the check draws. The library default is 7 |
| `.ro-scene` | `data-ro` | 0 question typed in the ask field, 1 asked (the button reads "Investigating…": spans with `data-when="idle|busy"`), 2 answer shown, 3 source and the draft card follow. The library default is 3 |
| `.tm-scene` | class `off` on `.tr[data-h]` rows | a row with `off` has not landed; `[data-tm-total]` holds the sum |
| `.py-scene` | class `pend` on `[data-v]` | not calculated yet; `[data-py-total]` and `[data-py-top]` hold the totals (a dash until every amount is in) |
| lock screen | `--n0` (0 to 1) on an ancestor | the notice `.lk-n` arrives |

Home's day has six moments: 5:45 AM schedule published, 7:58 AM clock in, 12:30 PM Rondo, 4:00 PM timecards, 10:00 PM
"Payroll is already lined up" (`SCR_PAY`), and Monday 9:00 AM "the pay is calculated" (`SCR_PAY_PEOPLE`).

**The NEVORA page's time clock** is `SCR_CLOCK_DONE` twice, one pane per language
(`.kio-pane[data-pane="en|es"]`, the other `hidden`), inside `[data-kio][data-lang]`. `nevora.js` turns the drawn keys,
Continue, Clock in, Done and the language button into buttons (role, tab order, keyboard digits, Backspace, Enter,
Escape), moves `data-ck` through its states, shows the product's "PIN not recognized" message for 0000, and clears the
receipt after 8 seconds as the screen says. It is clock-in only. Nothing typed is kept or sent.

## Sample data (fictional)

| | |
| --- | --- |
| Workplace | Northside Café, one location: Main Street (tablet "Main Street iPad", New York time) |
| Owner | Carmen |
| Team (listed A to Z by first name, as the app does) | Alexandra Rivera, Barista · Ana Colón, Barista · Dana Kim, Register · Jordan Torres, Kitchen · Luis Medina, Kitchen |
| The day | Saturday, November 7. Week Nov 2–8. Next week Nov 9–15 |
| Planned week | 21 shifts, 168 h of 176 h needed (Staffing 95%); one open shift, Sunday 12:00 PM – 8:00 PM, Register |
| Shifts | Alexandra 8a–4p Tue Wed Fri Sat (32 h) · Ana 7a–3p Mon Tue Thu Fri Sat (40 h) · Dana 7:30a–3:30p Mon Wed Thu Sat (32 h) · Jordan 7:30a–3:30p Mon Tue Fri Sat (32 h) · Luis 12p–8p Wed Thu Sat Sun (32 h) |
| Next week (Nov 9–15) | The same pattern: 21 shifts, 168 h, one open shift on Sunday. A draft until the Owner publishes |
| Saturday morning (Owner Home, Team) | Ana and Dana clocked in (2/5), Jordan not clocked in for his 7:30 shift, 1 open shift; "2 things need you" |
| Saturday 7:52 and 7:58 AM | Jordan clocks in late at 7:52; Alexandra clocks in on the tablet at 7:58, two minutes early |
| Saturday 12:30 PM (Rondo) | "Who can cover the open shift on Sunday?" Dana Kim is off Sunday at 32 h; the shift brings her to 40 h. Source: Published schedule, observed 12:30 PM |
| Saturday 4:00 PM (Timecards) | Alexandra 32 h 02 (clocked in), Ana 40 h, Dana 32 h 04, Jordan 31 h 38, Luis 20 h 04 (clocked in). Total 155 h 48. Approval opens Mon, Nov 9 |
| Saturday 10:00 PM (Payroll) | Up next: weekly payroll Nov 2–8, scheduled payday Fri, Nov 13, in 6 days; timecards can be approved from Mon, Nov 9 |
| Monday, Nov 9, 9:00 AM (Review payroll) | 167 h 44 at $15.00/h: $480.50, $600.00, $481.00, $474.50, $480.00. Gross pay $2,516.00, deductions and contributions $0.00, net pay $2,516.00 |
| Recent payrolls | Oct 26–Nov 1 $2,460.00 · Oct 19–25 $2,490.75 · Oct 12–18 $2,437.50, each approved and paid the following Friday |
| Alexandra's phone | Hours 24 h of 32 h before her Saturday shift; next week 4 shifts, 32 h; time off requests Dec 24 and Dec 31 |

Rules the data keeps: the week is Nov 2–8 everywhere; every device in one picture shows the same day; durations use the
product's "32 h 02" form, never "32:02"; every shift is 8 hours including one 30 minute break; the hourly rate is $15.00
for everyone so the gross total can be checked by hand (167 h 44 × $15.00 = $2,516.00); nothing is calculated before the
pay period closes.

Invented to fill real columns: break totals on Timecards (2 h, 2 h 30, 2 h, 2 h, 1 h; total 9 h 30), Alexandra's two time
off requests, earlier pay statement dates (Oct 23, Oct 30, Nov 6), the three recent payroll amounts, and the Relay tickets.

## Spanish

The Spanish on the screens is the product's own, copied from its copy files and not translated again: "Horas",
"Informes", "Ponchar entrada", "Tarjetas de tiempo", "comprobante de pago" (not "talonario"), "Días libres",
"2 asuntos pendientes", "Hora de New York". "Powered by VELANI LLC" and the tablet's name "Main Street iPad" stay as
they are in both languages, as the app prints them. Dates are the product's short forms ("2–8 de nov.", "vie, 13 nov")
with lower-case day names. Clock times follow one rule in `day.mjs` ("7:58 AM" becomes "7:58 a. m.", with no-break
spaces so a time never splits across lines). The Clocker's language button shows the other language ("Español" on
English screens, "English" on Spanish ones). People, the café, Main Street and menu items keep their names. The page
copy around the screens uses the same words.

## Left out on purpose

- **Taxes, bank or card details, "Pay now"**: NEVORA calculates pay; the Owner pays outside it. In the sample, deductions
  and contributions are $0.00, so net pay equals gross pay.
- **Corrections history, "2 pay periods have no payroll"**: real, but they tell a problem story the site does not tell.
- **Insights content, "What this measures", Base scheduled pay card, location picker**: secondary panels; one location keeps the sample simple.
- **Employee Home's four shortcut tiles (Time off, Can't work, Swap shift, Fix my time), the "Right now" warning, the Things to do list, open shifts to pick up, "What changed"**: the real page is long; the drawing keeps the first screenful and goes from Next shift to Your week.
- **Employee pay amounts**: the pay statement belongs to the employee; the site shows that it exists, not a number.
- **Glass blur behind the figures and the tab bar**: over a smooth gradient it changes nothing visible and costs paint time when a screen is scaled or animated. The lock screen notice keeps its blur.
- **Portrait Clocker**: the real captures are portrait; the site's iPad is landscape, so the drawing uses the app's wide layout (band on the left).
- **Clocking out, breaks and the Employee ID path on the working time clock**: the demo is one clock-in.

## Known differences to raise before launch

- **Rondo shows an answered typed question.** In the product, typed answers are off until the Owner turns on an AI
  service; the drawing shows the state after that. This needs the owner's decision; it was kept because the Rondo story
  on Home and on the Rondo page is that exchange.
- **The Review payroll People page was drawn from the product's source, not from a capture.** No capture of that page
  was available; check it against the running app before launch.
- **The Employee Schedule phone is Saturday looking at next week.** The week strip selects Mon 9 (the first day of the
  week shown), not today, and the status bar reads 7:41 like the phones beside it.
- **The word "Draft" appears in drawn screens** (schedule legend and status, Rondo's coverage draft), as in the product.
  `tests/site.test.mjs` still bans "preview", "draft" and "unpublished" in every page's own copy: it takes the
  `.nv-screen` blocks out first (`tests/support/screens.mjs`) and checks the rest. Page copy says "Approve" and
  "saved", and that the Owner publishes when ready.
- **Share images** (`scripts/og/make-share-images.mjs`) were regenerated from these screens. The script carries the
  screens' font inside the page and stops if it does not load.

## Looking at the screens

A screen can be rendered on its own with `dayScreen(key, { lang })` from `src/day.mjs`, placed in a device frame, with
`/assets/velani-day.css` and `/assets/velani-day-devices.css` linked, and served by `node scripts/serve.mjs`.

# Screen 3 build plan — Morning report & invoice

**Owner:** Tyler Bisbee (Screen owner C) · **File:** `screen-3.html` · **Branch:** `tyler/screen-3`
**Who uses it:** the customer's ops manager (the 6 a.m. report) and office manager (the invoice).
**Rules (from CLAUDE.md):** plain HTML/CSS/JS, link `styles.css`, load `data.js`, copy the nav from `index.html` exactly, use the shared Screen 3 classes (`.stats`, `.stat`, `.invoice`, `.invoice-row`, `.invoice-total`, `.pay-options`, `.tag.due`), and edit only `screen-3.html`.

> Status: a first version of everything below is already built and committed (`0fef374`). This plan records the design and covers what's left (see "Still to do").

---

## Sections, top to bottom

### 1. Masthead + nav bar (shared)
- **Data:** none.
- **Classes:** `.masthead`, `.logo`, `.tagline`, `.nav`. Copied from `index.html`. The only change is that `aria-current="page"` goes on "Report & invoice".

### 2. Page header
- Kicker "Screen 3 · Ops & office manager", h1 "Morning report & invoice", one-line lede.
- **Data:** none.

### 3. The 6 a.m. fill report
- **Meta line:** night date, time the report was emailed, who it went to, the driver.
  - Data: `runSheet.date`, `fillReport.sentAt`, `customer.reportEmail`, `runSheet.driver`
- **Stats row** (`.stats`): Vehicles filled · Skipped (red when above 0) · Gallons · Fuel cost.
  - Data: counted from `runSheet.stops[].fills[]`, not copied from `fillReport`, so the stats always match the table. Fuel cost is each fill's `gallons` × `fuelCost.gasolinePerGal` or `fuelCost.dieselPerGal`.
- **Vehicle table** (`.table`): one row per fill, with columns Unit (+ type) · Lot · Fuel · Status · Gallons · Fuel cost.
  - Data: `runSheet.stops[].lotId` → `lots[].name`; `fills[].unit` → `vehicles[]` (`type`, `fuel`); `fills[].gallons`; `fills[].skipped` (reason)
  - Status tags: `Filled` (`.tag.done`), `Skipped` + reason (`.tag.skipped`), `Not logged` (`.tag.next`, when gallons is `null` and the fill isn't skipped)
  - Footer row: total gallons and total fuel cost of filled vehicles
  - Caption: `customer.name`, plus a count of vehicles not logged yet
- **Price note:** this week's price per gallon. Data: `fuelCost.weekOf`, `gasolinePerGal`, `dieselPerGal`

### 4. This month's invoice (`.invoice`)
- **Head:** month, invoice number, customer, status tag.
  - Data: `invoice.month`, `invoice.id`, `customer.name`, `invoice.status`
- **Line items** (`.invoice-row`):
  - Fuel at our cost, with gallons delivered. Data: `invoice.fuelCost`, `invoice.gallons`
  - Service fee, shown as vehicles × fee. Data: `invoice.serviceFee`, `invoice.vehicles`, `invoice.perVehicleFee`
- **Total** (`.invoice-total`). Data: `invoice.total`
- **Pay by** (`.pay-options`): one radio per method. Data: `invoice.payBy` (Card, ACH)
- **Pay and download buttons:** see the button table below. The CSV file name comes from `invoice.quickbooksCsv`.
- **Status message** (`.notice`, `role="status"`): hidden until Pay is clicked.

### 5. Footer
- Billing reminder: "Fuel at our cost + $40 per vehicle per month".

---

## Every button and link, and where it goes

| Control | Where | What it does / where it goes |
|---|---|---|
| NightFuel logo | Masthead | `index.html` |
| Home | Nav | `index.html` |
| Landing | Nav | `landing.html` |
| Tonight's fills | Nav | `screen-1.html` |
| Driver run sheet | Nav | `screen-2.html` |
| Report & invoice | Nav | `screen-3.html` (this page, marked current) |
| **Print report** (`.btn.secondary`) | Fill report | Opens the browser's print dialog (`window.print()`) |
| **Card / ACH** radio | Invoice | Picks the payment method; updates the Pay button label and the hint below it |
| **Pay $X by Card/ACH** (`.btn`, primary red) | Invoice | Demo only: shows "Payment of $X by … scheduled for Dec 10", changes the status tag to "Payment scheduled", and disables itself. Collects no payment details and moves no money. |
| **Download QuickBooks CSV** (`.btn.secondary`) | Invoice | Downloads `invoice.quickbooksCsv`, one line per invoice item (Fuel, Service fee), with columns InvoiceNo, Customer, InvoiceDate, DueDate, Item, Description, Qty, Rate, Amount |

No page links to another page's tabs or sections, and no other screen needs to change.

---

## Build order

1. **Shell:** masthead, nav (copied from `index.html`), header and footer. Check that the nav matches every other page.
2. **Helpers:** money and gallon formatting, a local-date parser (so `2026-11-30` doesn't shift a day), HTML escaping, and lookups from lot id → lot and unit → vehicle.
3. **Fill report table:** build the rows from `runSheet`, with the three statuses.
4. **Stats row and table footer:** use the totals from step 3, so the numbers always agree.
5. **Meta line, caption and price note.**
6. **Invoice:** head, line items and total.
7. **Pay by and Pay button:** demo flow with a status message.
8. **QuickBooks CSV download.**
9. **Check it:**
   - desktop and phone (375px)
   - no console errors
   - totals match `data.js` by hand: 72.1 gal, $238.54, $3,261.40
   - Print report
   - the CSV opens in Excel
10. **Commit on `tyler/screen-3`, push in GitHub Desktop, open a PR to `main`.**

## Still to do
- [ ] Open the downloaded CSV in Excel/QuickBooks and confirm the columns import cleanly.
- [ ] Ask the Integrator whether print styles belong in `styles.css`. For example, hiding the nav and buttons when printing would make the printed report cleaner.
- [ ] Ask Philip (Data & QA) whether `fillReport` should keep its own `filled`/`skipped`/`totalGallons`, since Screen 3 now calculates them from `runSheet`.
- [ ] Push and open the pull request.

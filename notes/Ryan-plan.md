# Screen 2 build plan — Driver run sheet

Owner: Ryan Bushnell (Screen owner B) · File: `screen-2.html`

**Who and why:** the overnight driver, on a phone at the lot, in the dark. They need to get through each lot, log how many gallons went into every vehicle, or say why one was skipped. Their entries feed the 6 a.m. report on Screen 3.

**Status:** the first version is built and pushed (commit `bafe4c7`). This plan describes that version, so the team can review it and so later changes have a reference.

---

## Sections, top to bottom

| # | Section | What it shows | Data from `data.js` |
|---|---------|---------------|---------------------|
| 1 | Masthead + nav | Standard header; "Driver run sheet" marked as the current page | none (copied from `index.html`) |
| 2 | Title block | Kicker "Screen 2 · Driver (phone)", heading, owner line | none |
| 3 | Night info line | "Tonight, Monday, Nov 30 · Driver: Sample Driver · 2 stops" | `runSheet.date`, `runSheet.driver`, `runSheet.stops.length` |
| 4 | Progress stats | Stops done (1/2) · Vehicles left · Gallons logged; updates as the driver types | worked out from `runSheet.stops[].fills[]` |
| 5 | Save notice | "Entries save on this phone as you type", or a red warning if the phone can't save | none (browser storage) |
| 6 | Stop cards (one per lot, in route order) | Lot number and name, status tag (Done / Next / Later). **Open stop:** address, Directions link, gate code. **Done stop:** one-line summary (filled · skipped · gallons) | `runSheet.stops[].lotId`, `.status` → `lots[]` `name`, `address`, `gateCode`, `lat`, `lng` |
| 6a | Vehicle rows (inside each open stop) | Unit ID, Gas/Diesel tag, vehicle type, tank size, gallons box, skip control, error line | `stops[].fills[]` `unit`, `gallons`, `skipped` → `vehicles[]` `type`, `fuel`, `tankGal` |
| 6b | Skip reason (when skipping) | Reason picker: Blocked in · Not on lot · Tank already full · No fuel door access · Other (free text) | `fills[].skipped` (sample: "Blocked in by another truck") |
| 7 | Run complete (only after the last stop) | "4 vehicles filled, 2 skipped, 102.6 gallons total. These go into the 6 a.m. report to …" | totals from the stops + `customer.name` |
| 8 | Reset link | Clears the driver's saved entries | none |
| 9 | Footer | Standard footer | none |

**Not used on this screen (other screens own them):** `lots[].fillNights`, `stormTopOff` (Screen 1), `fuelCost`, `fillReport`, `invoice` (Screen 3).

---

## Buttons and links

| Control | Where | What it does / where it goes |
|---------|-------|------------------------------|
| NightFuel logo | Masthead | → `index.html` |
| Nav: Home · Landing · Tonight's fills · Driver run sheet · Report & invoice | Nav bar | → `index.html`, `landing.html`, `screen-1.html`, `screen-2.html` (this page), `screen-3.html` |
| **Directions ↗** | Open stop card | Opens Google Maps directions to the lot's lat/lng in a new tab (the phone's maps app) |
| **Can't fill? Skip with a reason** | Vehicle row | Same screen: turns the row into a skip, shows the reason picker, greys out the gallons box |
| **Undo skip, log gallons** | Skipped vehicle row | Same screen: back to the gallons box |
| **Finish stop** (big red button) | Bottom of each open stop | Same screen. If any vehicle has no gallons and no skip reason, it lists them and jumps to the first one. Otherwise it marks the stop Done, collapses it, and scrolls to the next stop (or to Run complete) |
| **Edit** | Done stop summary | Same screen: reopens that stop for corrections |
| **See the 6 a.m. report** | Run complete section | → `screen-3.html` |
| **Clear my entries and start over** | Bottom of page | Same screen: asks first, then resets to the original sample run sheet |

**Rules for gallons:** must be more than 0 and no more than the vehicle's `tankGal`. Going over the tank warns right away while typing; "missing" only shows when the driver taps Finish stop, so they aren't nagged mid-entry.

---

## Build order

1. ✅ **Page shell:** nav copied from `index.html`, `.phone` wrapper, title block, `styles.css` and `data.js` linked.
2. ✅ **Read the data:** look up each stop's lot and each fill's vehicle, and hold tonight's entries in one state object.
3. ✅ **Stop cards:** name, status tag, address, Directions link, gate code.
4. ✅ **Vehicle rows:** unit, fuel tag, type, tank size, gallons box.
5. ✅ **Skip flow:** skip button, reason picker with "Other" text box, undo.
6. ✅ **Checks:** gallons > 0 and ≤ tank; a skip needs a reason.
7. ✅ **Finish stop:** check every row, list what's missing, otherwise mark Done, collapse, and move to the next stop. Edit reopens it.
8. ✅ **Progress stats** at the top, updated live.
9. ✅ **Run complete** summary and link to Screen 3.
10. ✅ **Save on the phone,** so a reload or dead screen doesn't lose entries, plus the reset link.
11. ✅ **Test at phone size:** full flow, over-tank warning, reload keeps entries, no sideways scrolling, no console errors.
12. ⬜ **Team review:** open a PR into `main` and get the Integrator's OK. The page carries its own styles, because `styles.css` on `main` is now base look only.

---

## Open questions for the team

- **Screen 3 can't see the driver's entries.** They're saved only on the driver's phone, and with no backend Screen 3 shows the sample `fillReport`. Fine for a prototype; Data & QA should know.
- **Storm top-off night:** should the run sheet show a banner when `stormTopOff` is on, so the driver knows to fill everything? That needs Screen 1's owner to agree on the meaning.
- **Skip reasons:** is the list right? Ask ops what the real reasons are.
- **Partial fills / tank full:** should "topped off, 0 gal" count as filled or skipped? Right now it's a skip ("Tank already full").

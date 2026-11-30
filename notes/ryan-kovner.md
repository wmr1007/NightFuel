Ryan Kovner — Screen owner A — owns `screen-1.html` (tonight's fills, ops manager, web)

## What Screen 1 does
- **Weather bulletin + "Top off everything tonight"** (feature 2): a confirm dialog shows vehicles, estimated gallons and fuel cost per lot, and Undo works.
- **Tonight:** vehicle count, lot, driver window (11 p.m. – 4 a.m.), estimated gallons, a countdown to the driver, a progress bar (Scheduled → Filling → Done → Report) and the vehicle list.
- **This month:** vehicles fueled, gallons, crew hours saved, amount due (from `invoice`).
- **Lots, vehicles & fill nights** (features 1 + 2): each lot's address, gate code and vehicles. Fill nights can be turned on or off by tapping a day. Also "Add a vehicle" and "Skip a night".
- **Recent activity**, this week's fuel cost and quick links to Screens 2 and 3.

## Data
- Reads `NIGHTFUEL.customer`, `lots`, `vehicles`, `stormTopOff`, `fuelCost`, `runSheet`, `fillReport` and `invoice`, and never edits `data.js`.
- The ops manager's changes are saved in the browser under `localStorage["nightfuel.screen1"]`. "Reset this page to the sample data" clears them.

## Assumptions (labeled in the code)
- A top-off adds about 80% of each tank.
- A crew spends about 20 minutes at the pump per fill. Crew hours saved = scheduled fills in the invoice month × 20 min.
- The storm alert text is written into the page itself, because `data.js` has no weather field.

## Questions for the team
- **Data & QA:** should `data.js` get a `stormAlert` field (title + details) so the text isn't hard-coded?
- **Screen 2 (Ryan B.):** the run sheet could read `stormTopOff` from `localStorage["nightfuel.screen1"]` to show "Fill everything tonight" to the driver.
- **Screen 3 (Tyler):** "View this morning's report", "See the full report & invoice" and "Pay invoice" all link to `screen-3.html`. Tell me if you add anchors such as `#report` or `#invoice`, and I'll point them there.

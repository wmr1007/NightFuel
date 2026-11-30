/* data.js — sample records for NightFuel. Every page loads this file.
   NightFuel fuels a service company's trucks and equipment overnight at their lot,
   so crews roll out at 6 a.m. already fueled.
   All values are made up; replace with real data later.
   Owner: Data & QA (Philip Blouin). Need a field added or changed? Ask me.

   QA: open any page, then run NIGHTFUEL.check() in the browser console.
   It returns [] when the sample data is consistent, or a list of problems. */
window.NIGHTFUEL = {
  // The customer: a southern NH service company (one pilot account).
  customer: {
    id: "cu1",
    name: "Sample Landscaping & Snow Co.",
    opsManager: "Sample Ops Manager",
    officeManager: "Sample Office Manager",
    reportEmail: "ops@example.com",       // gets the 6 a.m. fill report
  },

  // Feature 1: lots (address, gate code) and the vehicles parked there overnight.
  // fillNights: the nights the driver visits that lot (short day names).
  lots: [
    { id: "l1", name: "Main Yard", address: "100 Example Rd, Nashua, NH", gateCode: "4821",
      lat: 42.7654, lng: -71.4676, fillNights: ["Mon", "Wed", "Fri"] },
    { id: "l2", name: "North Lot", address: "25 Sample St, Manchester, NH", gateCode: "1907",
      lat: 42.9956, lng: -71.4548, fillNights: ["Mon", "Thu"] },
  ],

  // 12 vehicles (customers run 10–100). tankGal = tank size in gallons.
  vehicles: [
    { unit: "T-101", lotId: "l1", type: "Pickup + plow",   fuel: "Gasoline", tankGal: 36 },
    { unit: "T-102", lotId: "l1", type: "Pickup + plow",   fuel: "Gasoline", tankGal: 36 },
    { unit: "T-103", lotId: "l1", type: "Pickup + plow",   fuel: "Gasoline", tankGal: 36 },
    { unit: "T-114", lotId: "l1", type: "Dump truck",      fuel: "Diesel",   tankGal: 50 },
    { unit: "T-115", lotId: "l1", type: "Dump truck",      fuel: "Diesel",   tankGal: 50 },
    { unit: "E-07",  lotId: "l1", type: "Skid steer",      fuel: "Diesel",   tankGal: 25 },
    { unit: "T-201", lotId: "l2", type: "Box truck",       fuel: "Diesel",   tankGal: 40 },
    { unit: "T-202", lotId: "l2", type: "Pickup + plow",   fuel: "Gasoline", tankGal: 36 },
    { unit: "T-203", lotId: "l2", type: "Pickup",          fuel: "Gasoline", tankGal: 26 },
    { unit: "T-220", lotId: "l2", type: "Cargo van",       fuel: "Gasoline", tankGal: 25 },
    { unit: "E-12",  lotId: "l2", type: "Zero-turn mower", fuel: "Gasoline", tankGal: 12 },
    { unit: "E-14",  lotId: "l2", type: "Wheel loader",    fuel: "Diesel",   tankGal: 30 },
  ],

  // Feature 2: "Top off everything tonight" (storm top-off) on/off.
  // When true, every lot is filled tonight, even if it isn't a fill night.
  stormTopOff: false,

  // Admin enters fuel cost weekly (no live price feed). Dollars per gallon.
  fuelCost: { weekOf: "2026-11-30", gasolinePerGal: 3.05, dieselPerGal: 3.62 },

  // Feature 3: tonight's driver run sheet (Mon 2026-11-30, in progress).
  // status: "Done" | "Next" | "Later". gallons: null = not logged yet.
  // A skipped vehicle has gallons: null and a skipped reason.
  runSheet: {
    date: "2026-11-30",
    driver: "Sample Driver",
    stops: [
      { lotId: "l1", status: "Done", fills: [
        { unit: "T-101", gallons: 21.4 },
        { unit: "T-102", gallons: 18.0 },
        { unit: "T-103", gallons: 24.6 },
        { unit: "T-114", gallons: 32.7 },
        { unit: "T-115", gallons: 29.9 },
        { unit: "E-07",  gallons: null, skipped: "Blocked in by another truck" },
      ]},
      { lotId: "l2", status: "Next", fills: [
        { unit: "T-201", gallons: null },
        { unit: "T-202", gallons: null },
        { unit: "T-203", gallons: null },
        { unit: "T-220", gallons: null },
        { unit: "E-12",  gallons: null },
        { unit: "E-14",  gallons: null },
      ]},
    ],
  },

  // Feature 4: 6 a.m. fill report, emailed the morning after a fill night.
  // This one covers Fri night 2026-11-27 (Main Yard only), sent Sat 2026-11-28.
  fillReport: {
    date: "2026-11-28", sentAt: "6:00 AM", nightOf: "2026-11-27",
    filled: 5, skipped: 1, totalGallons: 122.2,
    lines: [
      { unit: "T-101", lotId: "l1", gallons: 19.8 },
      { unit: "T-102", lotId: "l1", gallons: 22.5 },
      { unit: "T-103", lotId: "l1", gallons: null, skipped: "Not on lot (out on a job)" },
      { unit: "T-114", lotId: "l1", gallons: 35.1 },
      { unit: "T-115", lotId: "l1", gallons: 30.2 },
      { unit: "E-07",  lotId: "l1", gallons: 14.6 },
    ],
  },

  // Feature 5: monthly invoice = fuel at our cost + $40 per vehicle per month.
  // fuelCost = sum of lines; serviceFee = vehicles × perVehicleFee; total = both.
  invoice: {
    id: "INV-2026-11", month: "November 2026",
    vehicles: 12, perVehicleFee: 40,
    lines: [
      { fuel: "Gasoline", gallons: 612.4, perGal: 3.05, amount: 1867.82 },
      { fuel: "Diesel",   gallons: 803.1, perGal: 3.62, amount: 2907.22 },
    ],
    gallons: 1415.5, fuelCost: 4775.04,
    serviceFee: 480.00, total: 5255.04,
    status: "Due Dec 10",
    payBy: ["Card", "ACH"],   // display only, no real payment data
    quickbooksCsv: "nightfuel-invoice-2026-11.csv",
  },

  // QA self-check. Returns a list of problems ([] = all good).
  check() {
    const d = this, problems = [];
    const near = (a, b) => Math.abs(a - b) < 0.006;
    const sum = (xs) => xs.reduce((a, b) => a + b, 0);
    const day = (iso) => new Date(iso + "T12:00").toLocaleDateString("en-US", { weekday: "short" });
    const lot = (id) => d.lots.find((l) => l.id === id);
    const veh = (u) => d.vehicles.find((v) => v.unit === u);

    d.vehicles.forEach((v) => { if (!lot(v.lotId)) problems.push(`${v.unit}: unknown lot ${v.lotId}`); });
    if (d.vehicles.length < 10) problems.push(`Only ${d.vehicles.length} vehicles; customers have 10–100`);

    const checkFill = (where, f) => {
      const v = veh(f.unit);
      if (!v) return problems.push(`${where}: unknown unit ${f.unit}`);
      if (f.gallons != null && f.gallons > v.tankGal) problems.push(`${where}: ${f.unit} got ${f.gallons} gal, tank is ${v.tankGal}`);
      if (f.gallons == null && f.skipped === "") problems.push(`${where}: ${f.unit} skipped with no reason`);
    };

    const night = day(d.runSheet.date);
    d.runSheet.stops.forEach((s) => {
      const l = lot(s.lotId);
      if (!l) return problems.push(`Run sheet: unknown lot ${s.lotId}`);
      if (!d.stormTopOff && !l.fillNights.includes(night)) problems.push(`Run sheet: ${l.name} isn't filled on ${night}`);
      s.fills.forEach((f) => checkFill("Run sheet", f));
      d.vehicles.filter((v) => v.lotId === s.lotId && !s.fills.some((f) => f.unit === v.unit))
        .forEach((v) => problems.push(`Run sheet: ${v.unit} at ${l.name} is missing`));
    });

    const r = d.fillReport, filled = r.lines.filter((x) => x.gallons != null);
    r.lines.forEach((x) => checkFill("Fill report", x));
    if (filled.length !== r.filled) problems.push(`Fill report: filled says ${r.filled}, lines show ${filled.length}`);
    if (r.lines.length - filled.length !== r.skipped) problems.push(`Fill report: skipped count is off`);
    if (!near(sum(filled.map((x) => x.gallons)), r.totalGallons)) problems.push(`Fill report: totalGallons doesn't match lines`);

    const inv = d.invoice;
    inv.lines.forEach((x) => { if (!near(Math.round(x.gallons * x.perGal * 100) / 100, x.amount)) problems.push(`Invoice: ${x.fuel} amount is off`); });
    if (!near(sum(inv.lines.map((x) => x.gallons)), inv.gallons)) problems.push("Invoice: gallons doesn't match lines");
    if (!near(sum(inv.lines.map((x) => x.amount)), inv.fuelCost)) problems.push("Invoice: fuelCost doesn't match lines");
    if (inv.vehicles !== d.vehicles.length) problems.push(`Invoice: ${inv.vehicles} vehicles billed, ${d.vehicles.length} on file`);
    if (!near(inv.vehicles * inv.perVehicleFee, inv.serviceFee)) problems.push("Invoice: serviceFee ≠ vehicles × fee");
    if (!near(inv.fuelCost + inv.serviceFee, inv.total)) problems.push("Invoice: total ≠ fuelCost + serviceFee");
    return problems;
  },
};

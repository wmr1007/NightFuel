/* data.js — sample records for NightFuel. Every page loads this file.
   NightFuel fuels a service company's trucks and equipment overnight at their lot,
   so crews roll out at 6 a.m. already fueled.
   All values are made up; replace with real data later. */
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
  lots: [
    { id: "l1", name: "Main Yard", address: "100 Example Rd, Nashua, NH", gateCode: "4821",
      lat: 42.7654, lng: -71.4676, fillNights: ["Mon", "Wed", "Fri"] },
    { id: "l2", name: "North Lot", address: "25 Sample St, Manchester, NH", gateCode: "1907",
      lat: 42.9956, lng: -71.4548, fillNights: ["Tue", "Thu"] },
  ],

  vehicles: [
    { unit: "T-101", lotId: "l1", type: "Pickup + plow",  fuel: "Gasoline", tankGal: 36 },
    { unit: "T-102", lotId: "l1", type: "Pickup + plow",  fuel: "Gasoline", tankGal: 36 },
    { unit: "T-114", lotId: "l1", type: "Dump truck",     fuel: "Diesel",   tankGal: 50 },
    { unit: "E-07",  lotId: "l1", type: "Skid steer",     fuel: "Diesel",   tankGal: 25 },
    { unit: "T-201", lotId: "l2", type: "Box truck",      fuel: "Diesel",   tankGal: 40 },
    { unit: "E-12",  lotId: "l2", type: "Zero-turn mower", fuel: "Gasoline", tankGal: 12 },
  ],

  // Feature 2: "Top off everything tonight" (storm top-off) on/off.
  stormTopOff: false,

  // Admin enters fuel cost weekly (no live price feed).
  fuelCost: { weekOf: "2026-11-30", gasolinePerGal: 3.05, dieselPerGal: 3.62 },

  // Feature 3: tonight's driver run sheet. gallons: null = not logged yet.
  runSheet: {
    date: "2026-11-30",
    driver: "Sample Driver",
    stops: [
      { lotId: "l1", status: "Done", fills: [
        { unit: "T-101", gallons: 21.4 },
        { unit: "T-102", gallons: 18.0 },
        { unit: "T-114", gallons: 32.7 },
        { unit: "E-07",  gallons: null, skipped: "Blocked in by another truck" },
      ]},
      { lotId: "l2", status: "Next", fills: [
        { unit: "T-201", gallons: null },
        { unit: "E-12",  gallons: null },
      ]},
    ],
  },

  // Feature 4: 6 a.m. fill report (emailed each morning).
  fillReport: {
    date: "2026-11-30", sentAt: "6:00 AM",
    filled: 3, skipped: 1, totalGallons: 72.1,
  },

  // Feature 5: monthly invoice = fuel at our cost + $40 per vehicle per month.
  invoice: {
    id: "INV-2026-11", month: "November 2026",
    vehicles: 6, perVehicleFee: 40,
    gallons: 912.6, fuelCost: 3021.40,
    serviceFee: 240.00, total: 3261.40,
    status: "Due Dec 10",
    payBy: ["Card", "ACH"],   // display only, no real payment data
    quickbooksCsv: "nightfuel-invoice-2026-11.csv",
  },
};

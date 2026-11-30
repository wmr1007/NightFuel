/* data.js — sample records for NightFuel. Every page loads this file.
   All values are made up; replace with real data later. */
window.NIGHTFUEL = {
  user: { id: "u1", name: "Sample User", city: "Boston, MA", notifications: true },

  // Late-night food & drink spots shown on the Home and Company/map screens.
  companies: [
    { id: "c1", name: "Midnight Slice",   category: "Pizza",    lat: 42.3505, lng: -71.0763, opensUntil: "3:00 AM", rating: 4.6, deliveryMins: 25 },
    { id: "c2", name: "Owl Noodle Bar",   category: "Ramen",    lat: 42.3467, lng: -71.0972, opensUntil: "2:00 AM", rating: 4.4, deliveryMins: 30 },
    { id: "c3", name: "Late Shift Deli",  category: "Sandwiches", lat: 42.3601, lng: -71.0589, opensUntil: "4:00 AM", rating: 4.2, deliveryMins: 20 },
    { id: "c4", name: "Moonbean Coffee",  category: "Coffee",   lat: 42.3398, lng: -71.0892, opensUntil: "1:00 AM", rating: 4.7, deliveryMins: 15 },
  ],

  orders: [
    { id: "o1001", companyId: "c1", total: 18.5, status: "Delivered", placedAt: "2026-11-28T00:42:00" },
    { id: "o1002", companyId: "c4", total: 7.25, status: "On the way", placedAt: "2026-11-30T23:10:00" },
  ],

  // Fake display-only payment methods (no real card data).
  paymentMethods: [
    { id: "p1", label: "Visa ending 0000", isDefault: true },
    { id: "p2", label: "Apple Pay", isDefault: false },
  ],
};

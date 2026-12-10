/*
 * YMT AUTO REPAIR: SITE SETTINGS
 * Change a value here and the whole page updates.
 * Leave a value "" and the site shows "Coming soon" (or hides that button).
 */
window.SITE = {
  name: "YMT Auto Repair",

  // Main "Call" and "Text" number (promoted on the YMT Facebook page).
  phone: { show: "0919 743 7740", dial: "+639197437740" },

  // Older number from 2022 posts: 0948 012 8256. Add it here only after the owner confirms it still works:
  // { show: "0948 012 8256", dial: "+639480128256" }
  otherPhones: [],

  email: "",

  facebook: "https://www.facebook.com/GuilSanDiagDoctor/",
  messenger: "https://m.me/GuilSanDiagDoctor",

  // Opening hours, Philippine time (from the Google listing; confirm with the owner).
  // Days: 0 = Sunday … 6 = Saturday. Bookings for "today" stop at lastBooking (24h clock).
  hours: { days: [1, 2, 3, 4, 5, 6], open: 8, close: 17, lastBooking: 15 },

  location: {
    lat: 13.9424459,
    lng: 121.6255554,
    directions: "https://www.google.com/maps/dir/?api=1&destination=13.9424459,121.6255554",
    waze: "https://waze.com/ul?ll=13.9424459,121.6255554&navigate=yes",
    embed: "https://maps.google.com/maps?q=13.9424459,121.6255554&z=17&output=embed",
  },
};

/* ============================================================
   Solar calculator settings. The only file you need to edit.
   Prices and tariff rates marked PLACEHOLDER need the client's real figures.
   ============================================================ */

window.SOLAR_CONFIG = {
  companyName: "Midlands Solar Installations",
  phone: "0800 654 6343",

  /* Photos (paste an image URL, or leave empty for a grey placeholder) */
  heroPhoto: "../assets/img/home-drone-1.jpg",        // right-hand side of the first screen
  bookCallPhoto: "../assets/img/home-1.jpg",    // top of the "book a call" card

  /* --- API keys -------------------------------------------------
     googleApiKey: Google Cloud key with Solar API, Maps JavaScript API
       and Geocoding API enabled, restricted to your website.
       Empty = demo mode with a sample roof.
     idealPostcodesKey: ideal-postcodes.co.uk key, lists the houses
       at a postcode. Empty = customer types their house number.
     leadEndpoint: where bookings are sent (e.g. a Formspree URL).
       Empty = shows the confirmation but sends nothing. */
  googleApiKey: "AIzaSyBznmrYo0ZRl8j_V14O1ho50HKvSniJfSE",
  idealPostcodesKey: "ak_PISdKps5nmqC1stNUiZ0jK6gtAmio",
  leadEndpoint: "",

  /* AI mapping: Claude finds where the home starts and ends along its row
     (its party walls) so only this home's roof gets panels.
     Works when the site runs on Netlify with ANTHROPIC_API_KEY set; otherwise
     the page falls back to Google's own roof outline. Set to "" to turn off. */
  aiEndpoint: "/.netlify/functions/map-house",
  aiRowMeters: 30,        // length of the row of homes shown to the AI
  aiTimeoutMs: 45000,

  /* --- Wording ---------------------------------------------------- */
  // PLACEHOLDER headline: the client hasn't chosen the final wording yet.
  headline: "See your roof's solar potential in under a minute.",

  /* --- Panels ----------------------------------------------------
     LONGi Hi-MO X10 480W all-black. The model suffix ("HVB"?) is still to be
     confirmed with the client before it is named anywhere customers see it. */
  panelWatts: 480,
  panelName: "LONGi 480W all-black panels",
  minPanels: 4,
  /* Google measures a whole terrace or pair of semis as one roof, so for
     these house types only panels inside one house's width are used.
     Widths in metres (0 = use the whole roof). */
  houseWidths: { detached: 0, semi: 7, end: 5.5, terrace: 5 },
  houseDepthMeters: 24,
  roofPhotoRadiusMeters: 25,  // size of Google's roof photo shown after the pin step
  gardenMeters: 4,            // how far the dashed property box reaches past the house, front and back
  detachedReachMeters: 9,     // detached homes: only trace roof within this distance of the pin
  flatRoofPitch: 10,          // roofs flatter than this (degrees) get panels lined up with the walls
  maxPanels: 30,

  /* --- Internal price list ------------------------------------------
     Customers only ever see ONE total. Every figure marked PLACEHOLDER
     needs the real number from the client before going live. */
  prices: {
    panel: 110,                 // PLACEHOLDER: per LONGi 480W all-black panel
    mountingPerPanel: 35,       // PLACEHOLDER: Fastensol roof-mounting kit, per panel
    inverters: [                // EcoFlow PowerOcean 2. The smallest size at or above the array kWp is used.
      { kw: 3.68, price: 1300 },  // PLACEHOLDER
      { kw: 5,    price: 1500 },  // PLACEHOLDER
      { kw: 6,    price: 1650 },  // PLACEHOLDER
      { kw: 8,    price: 1900 },  // PLACEHOLDER
      { kw: 10,   price: 2150 },  // PLACEHOLDER
      { kw: 12,   price: 2400 }   // PLACEHOLDER
    ],
    batteries: { 5: 2600, 8: 3600 },   // PLACEHOLDER: EcoFlow PowerOcean battery, by kWh
    battery8Warranty: 300,      // 15-year extended warranty, per 8 kWh battery (standard on 5 kWh)
    installFirstRoof: 500,      // CONFIRM WITH CLIENT: labour for the first roof face
    installExtraRoof: 200,      // CONFIRM WITH CLIENT: labour for each additional roof face
    scaffoldPerSide: 500,       // ASSUMPTION: one side of scaffold per roof face that has panels
    commissioning: 300,         // DNO notification and MCS commissioning
    markup: 1.25                // the customer's total is the sum above plus 25%
  },

  /* --- Packages: the "type of solar" -------------------------------- */
  packages: [
    { id: "solar", name: "Solar PV", blurb: "Panels and an EcoFlow inverter. The lowest price to get started.",
      batteryKwh: 0, tag: "Lowest price" },
    { id: "b5", name: "Solar PV + 5 kWh battery", blurb: "Stores the day's sun so you can use it in the evening.",
      batteryKwh: 5, recommended: true, tag: "Most popular" },
    { id: "b8", name: "Solar PV + 8 kWh battery", blurb: "More of your evenings and mornings run on your own power.",
      batteryKwh: 8, tag: "Biggest saving" }
  ],

  /* --- Electricity use (asked after the address) --------------------- */
  defaultUsageKwh: 2700,      // "Not sure": a typical UK home
  usagePresets: [
    { label: "Flat or small home", kwh: 1800 },
    { label: "Typical home", kwh: 2700 },
    { label: "Large home or EV", kwh: 4100 }
  ],
  // turning a monthly bill into yearly kWh: (bill × 12 − standing charge) ÷ unit rate
  standingChargePerDay: 0.53, // PLACEHOLDER: £ a day
  systemLifeYears: 30,         // matches the 30-year panel guarantee

  /* --- Tariffs and savings ---------------------------------------------
     Solar PV on its own is costed on a standard tariff with SEG export.
     Packages with a battery are costed on an Octopus Flux-style tariff:
     cheap overnight charging, a pricier late-afternoon peak, and export
     rates by time band. ALL RATES BELOW ARE PLACEHOLDERS: replace them with
     the Flux rates and time bands the client supplied. */
  standardTariff: { importRate: 0.28, exportRate: 0.15 },     // top end: price-cap unit rate, best fixed SEG rate (£/kWh)
  flux: {                                                      // top end of Octopus Flux rates (£/kWh)
    offPeak: { start: "02:00", end: "05:00", importRate: 0.17, exportRate: 0.07 },
    day:     {                               importRate: 0.28, exportRate: 0.17 },
    peak:    { start: "16:00", end: "19:00", importRate: 0.39, exportRate: 0.30 }
  },
  directUseShare: 0.45,       // share of solar used as it's made, with no battery
  daytimeUseShare: 0.5,       // most of a home's use that can fall in daylight
  batteryUsable: 0.95,        // usable share of a battery's capacity
  batterySolarDays: 0.85,     // share of days with enough spare sun to fill the battery
  eveningUseShare: 0.8,       // share of grid use a charged battery can cover (evening and night)
  solarCoverMax: 0.8,         // most of a year's use solar can cover, even with a battery (winter is dark)
  dcToAc: 0.9,
  /* Top-end extras */
  batteryPeakExport: 0.5,     // share of spare battery capacity sold back at the Flux peak export rate (charged off-peak)
  priceRiseYearly: 0.04,      // electricity prices rise this much a year (used for payback and lifetime savings)

  /* --- Booking calendar ----------------------------------------- */
  // Link to the diary (e.g. Dave's booking page). When set, the final button opens it
  // instead of the built-in calendar below. Empty = use the built-in calendar.
  bookingUrl: "",
  // One-hour calls, Monday to Friday, 9am to 5pm (the 16:00 call is the last one).
  callTimes: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
  callDays: [1, 2, 3, 4, 5],      // 0 = Sunday ... 6 = Saturday
  callWeeks: 4,                   // how far ahead people can book
  callNoticeMinutes: 60,          // earliest a same-day slot can be booked
  // Remembers which slots are taken so nobody can book them twice (netlify/functions/slots.mjs).
  // Empty = every slot always shows as free.
  bookingEndpoint: "/.netlify/functions/slots",
  installText: "Full installation by certified installers, including all paperwork"
};

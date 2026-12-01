/* =====================================================================
   HAMMERLAND — SITE SETTINGS
   This is the only file you need to edit for day-to-day updates.
   ===================================================================== */

const SITE = {
  instagram: "https://www.instagram.com/kminiaturepainting/",
  instagramHandle: "@kminiaturepainting",

  /* ---------- INSTAGRAM FEED (Behold.so) ----------
     1. Sign up at behold.so, connect your Instagram, create a widget feed
     2. Copy the feed ID from the embed code: <behold-widget feed-id="THIS-PART">
     3. Paste it below. Leave it empty to show only a "Follow on Instagram" button.
  */
  beholdFeedId: "",

  /* ---------- COMMISSION SLOTS ----------
     maxSlotsPerMonth : how many commissions you accept each month
     monthsToShow     : how many months the calendar shows (starting from this month)
     booked           : slots already taken, per month ("YYYY-MM": number)
     closed           : months you don't accept work at all (holidays, events...)
     Example:
       booked: { "2026-12": 2, "2027-01": 1 },
       closed: ["2027-08"]
  */
  maxSlotsPerMonth: 2,
  monthsToShow: 6,
  lastBookingDay: 20,   // after this day, the calendar starts from next month
  booked: {
  },
  closed: [],

  /* ---------- PRICING ----------
     Reference prices = official GW retail price x multiplier.
     usdRate is an indicative EUR -> USD conversion (update it now and then).
  */
  multipliers: { tabletop: 2, advanced: 3.5 },

  // extras, as a percentage added to the painting price
  addons: { scenicBase: 0.30, conversion: 0.50 },

  // indicative tracked shipping (EUR) by destination — CHECK THESE with your courier
  shipping: [
    { zone: "Italy", eur: 10 },
    { zone: "European Union", eur: 18 },
    { zone: "UK, Switzerland & rest of Europe", eur: 25 },
    { zone: "USA & Canada", eur: 35 },
    { zone: "Rest of the world", eur: 45 },
  ],
  usdRate: 1.10,
  depositPercent: 30,

  /* ---------- PORTFOLIO ----------
     Add a photo: put the file in site/img/ and add a line below.
     category: "40k", "aos", "display" or "other" (used by the filters)
     The home page shows 3 random photos from this list, different at every visit
     (featured: true is no longer needed).
  */
  portfolio: [
    { src: "img/oracle-display.jpg", title: "Celestial Oracle", note: "Resin display piece, freehand backdrop", category: "display", featured: true },
    { src: "img/captain-4.jpg",      title: "Roboute Guilliman, Deathwatch", note: "Conversion with scenic base and OSL blade", category: "40k", featured: true },
    { src: "img/custodes.jpg",       title: "Adeptus Custodes", note: "Warm gold armour, plume and gemstones", category: "40k", featured: true },
    { src: "img/mortarion.jpg",      title: "Mortarion", note: "Daemon Primarch of Nurgle", category: "40k" },
    { src: "img/da-captain.jpg",     title: "Lion El'Jonson", note: "Primarch of the Dark Angels, scenic base with ruins", category: "40k" },
    { src: "img/rider-mounted.jpg",  title: "Armoured Rider", note: "Non-GW miniature, mounted on a great beast", category: "other" },
    { src: "img/tau-suit-1.jpg",     title: "T'au Battlesuit", note: "Lava base with glow effect", category: "40k" },
    { src: "img/grey-knight.jpg",    title: "Dark Angels Deathwing Terminator", note: "Custom desert base", category: "40k" },
    { src: "img/da-intercessor.jpg", title: "Dark Angels Intercessor", note: "Desert base with tufts", category: "40k" },
    { src: "img/da-heavy.jpg",       title: "Dark Angels Heavy Intercessor", note: "Scenic driftwood base", category: "40k" },
    { src: "img/rider-foot.jpg",     title: "Armoured Rider", note: "Non-GW miniature, on foot", category: "other" },
    { src: "img/tau-commander.jpg",  title: "T'au Battlesuit", note: "Alternative colour scheme", category: "40k" },
  ],
};

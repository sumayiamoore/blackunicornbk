/* ============================================================
   EDIT THIS FILE to change the shop. Nothing else needs touching.
   ============================================================ */
const SHOP = {
  instagram: "https://www.instagram.com/blackunicornbk/",

  // Paste the Google Apps Script web app link here (see SETUP.md).
  // Until then, the form asks people to copy their order and message it to you on Instagram.
  orderLink: "https://script.google.com/macros/s/AKfycbxJW_ImmoHrUI9Cn23TjiUGDqdZ4pLTpIxDAuPuWwoQp1mnOLFjA04JDAvqP5c0M6EC/exec",

  // Paste your booking page link here (Calendly or Google Calendar).
  // Until then, the "Book a consultation" button starts an email to you instead.
  bookingLink: "https://calendly.com/info-bubk/30min",
  email: "info.bubk@gmail.com",

  // Prices in dollars.
  slidesPrice: 75,      // one pair of slides with poms
  extraPomsPrice: 25,   // extra poms, flat

  // Soonest day a customer can ask for, counted from today.
  leadDays: 7,

  sizes: ["5", "6", "7", "8", "9", "10", "11", "12"],

  // Past work, top to bottom. Photos live in the "media" folder and always show whole.
  // title: how the photo is named in an order, so you know which one they liked
  // place: "main" is the big one at the top of the site. The rest hang in the gallery:
  //        "full", "left", "right", "center", "half", "third", "tall" or "wide"
  works: [
    { photo: "media/three-colors.jpg",     w: 2576, h: 859,  place: "main",  title: "Yellow, blue and pink" },
    { photo: "media/window.jpg",           w: 1200, h: 2141, place: "tall",  title: "Marble stand" },
    { photo: "media/clay-jug.jpg",         w: 1500, h: 1500, place: "right", title: "Clay jug" },
    { photo: "media/circle.jpg",           w: 2200, h: 1466, place: "wide",  title: "Circle of six" },
    { photo: "media/reed-mat.jpg",         w: 1500, h: 1500, place: "left",  title: "Reed mat" },
    { photo: "media/studio.jpg",           w: 2200, h: 1466, place: "right", title: "Studio trio" },
    { photo: "media/yellow-bench.jpg",     w: 2200, h: 1466, place: "full",  title: "Yellow bench" },
    { photo: "media/purple-circle.jpg",    w: 1500, h: 1500, place: "half",  title: "Purple and teal" },
    { photo: "media/pink-navy-wall.jpg",   w: 1500, h: 1500, place: "half",  title: "Pink and navy on the wall" },
    { photo: "media/black-white-hand.jpg", w: 2000, h: 1333, place: "third", title: "Black and white in hand" },
    { photo: "media/sky-blue-hand.jpg",    w: 2200, h: 1466, place: "third", title: "Sky blue in hand" },
    { photo: "media/patchwork-hand.jpg",   w: 2200, h: 1466, place: "third", title: "Patchwork in hand" }
  ]
};

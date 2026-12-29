// Edit this file to change the site's content. You do not need to touch index.html.
// Images live in the "images" folder next to index.html.
// all: true    = shown under "All". Under Church Flyers these show first; the rest are under "View more"
window.CONTENT = {
  name: "Evans Kakai",
  email: "evankakai8@gmail.com",
  whatsapp: "254790910475", // your number with country code, digits only, e.g. "2547XXXXXXXX"
  portrait: "evans-kakai.png",

  // The 6 posters in the 3D ring, in order. The first one starts at the front.
  featured: [
    { title: "AGM 2026",                category: "Church Flyers",    file: "agm-2026.jpg" },
    { title: "Carrying the Fire",       category: "Church Flyers",    file: "carrying-the-fire.jpg" },
    { title: "Welfare Sunday 2",        category: "Church Flyers",    file: "welfare-sunday-2.jpg" },
    { title: "Cross Over Service",      category: "Church Flyers", file: "cross-over-service.jpg" },
    { title: "Constitution Amendments", category: "Campaigns", file: "constitution-amendments.jpg" },
    { title: "Prayer Kesha 1",          category: "Church Flyers",  file: "prayer-kesha-1.png" }
  ],

  // type: Events or Services (Church Flyers only)
  // Small copies for fast loading live in "previews" (same name, ending .webp)
  // Categories: Church Flyers, Campaigns, Holidays, Birthdays, Others
  projects: [
    { title: "Ngoigwa Mission", category: "Church Flyers", type: "Events", file: "ngoigwa-mission.jpg", all: true },
    { title: "Adventure - Karura Forest", category: "Church Flyers", type: "Events", file: "adventure-karura-forest.jpg", all: true },
    { title: "Mission Fundraiser", category: "Church Flyers", type: "Events", file: "mission-fundraiser.jpg" },
    { title: "Welfare Sunday", category: "Church Flyers", type: "Events", file: "welfare-sunday.jpg" },
    { title: "Lungalunga Mission", category: "Church Flyers", type: "Events", file: "lungalunga-mission.jpg" },
    { title: "Maua Mission", category: "Church Flyers", type: "Events", file: "maua-mission.jpg" },
    { title: "Theme Expo", category: "Church Flyers", type: "Services", file: "theme-expo.jpg", all: true },
    { title: "Prayer Kesha", category: "Church Flyers", type: "Services", file: "prayer-kesha.jpg", all: true },
    { title: "Associates Sunday", category: "Church Flyers", type: "Services", file: "associates-sunday.png" },
    { title: "Child of God", category: "Church Flyers", type: "Services", file: "child-of-god.jpg" },
    { title: "Walking in Truth", category: "Church Flyers", type: "Services", file: "walking-in-truth.jpg" },
    { title: "Heart vs Seasons", category: "Church Flyers", type: "Services", file: "heart-vs-seasons.jpg" },
    { title: "JKUSA Delegate Elections", category: "Campaigns", file: "jkusa-delegate-elections.jpg", all: true },
    { title: "Merry Christmas", category: "Holidays", file: "merry-christmas.jpg", all: true },
    { title: "Happy Birthday", category: "Birthdays", file: "happy-birthday.jpg" },
    { title: "Outgoing Executive", category: "Others", file: "outgoing-executive.png", all: true },
    { title: "Prayer Service", category: "Others", file: "prayer-service.jpg" }
  ]
};

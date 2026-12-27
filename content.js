// Edit this file to change the site's content. You do not need to touch index.html.
// Images live in the "images" folder next to index.html.
// later: true  = hidden until the visitor presses "View more" (Events and Services only)
window.CONTENT = {
  name: "Evans Kakai",
  email: "evankakai8@gmail.com",
  whatsapp: "", // your number with country code, digits only, e.g. "2547XXXXXXXX"
  portrait: "evans-kakai.png",

  // The 6 posters in the 3D ring, in order. The first one starts at the front.
  featured: [
    { title: "AGM 2026",                category: "Events",    file: "agm-2026.jpg" },
    { title: "Carrying the Fire",       category: "Events",    file: "carrying-the-fire.jpg" },
    { title: "Welfare Sunday 2",        category: "Events",    file: "welfare-sunday-2.jpg" },
    { title: "Worship Night",           category: "Services",  file: "worship-night.jpg" },
    { title: "Constitution Amendments", category: "Campaigns", file: "constitution-amendments.jpg" },
    { title: "Prayer Kesha 1",          category: "Services",  file: "prayer-kesha-1.png" }
  ],

  // only: true   = shown under its own category, not under "All"
  // Small copies for fast loading live in "previews" (same name, ending .webp)
  // Categories: Events, Services, Campaigns, Birthdays, Others
  projects: [
    { title: "Ngoigwa Mission",          category: "Events",    file: "ngoigwa-mission.jpg" },
    { title: "Associates Sunday",        category: "Services",  file: "associates-sunday.png" },
    { title: "Mission Fundraiser",       category: "Events",    file: "mission-fundraiser.jpg" },
    { title: "JKUSA Delegate Elections", category: "Campaigns", file: "jkusa-delegate-elections.jpg" },
    { title: "Welfare Sunday",           category: "Events",    file: "welfare-sunday.jpg" },
    { title: "Child of God",             category: "Services",  file: "child-of-god.jpg" },
    { title: "Walking in Truth",         category: "Services",  file: "walking-in-truth.jpg" },
    { title: "Happy Birthday",           category: "Birthdays", file: "happy-birthday.jpg" },
    { title: "Merry Christmas",          category: "Others",    file: "merry-christmas.jpg" },
    { title: "Prayer Service",           category: "Others",    file: "prayer-service.jpg" },
    { title: "Outgoing Executive",       category: "Others",    file: "outgoing-executive.png", only: true },

    // Shown after "View more"
    { title: "Lungalunga Mission",       category: "Events",    file: "lungalunga-mission.jpg",   later: true },
    { title: "Maua Mission",             category: "Events",    file: "maua-mission.jpg",         later: true },
    { title: "Adventure - Karura Forest", category: "Events",   file: "adventure-karura-forest.jpg", later: true },
    { title: "Theme Expo",               category: "Services",  file: "theme-expo.jpg",           later: true },
    { title: "Heart vs Seasons",         category: "Services",  file: "heart-vs-seasons.jpg",     later: true },
    { title: "Prayer Kesha",             category: "Services",  file: "prayer-kesha.jpg",         later: true }
  ]
};

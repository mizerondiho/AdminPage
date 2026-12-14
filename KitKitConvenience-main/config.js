const SITE = {
  name: "Kikit Convenience",
  tagline: "Everyday essentials in Edmonton",
  logoImage: "images/icon.jpg",

  theme: {
    primary: "#e31b23",
    primaryDark: "#a60f17",
    primaryDeep: "#c5161f",
    primaryBright: "#f43b43",
    secondary: "#ffffff",
    background: "#ffffff",
    surface: "#ffffff",
    text: "#161616",
    muted: "#686868",
    activePalette: "Kikit Red",
    palettes: [
      { name: "Kikit Red", primary: "#e31b23", primaryDark: "#a60f17", primaryDeep: "#c5161f", primaryBright: "#f43b43", secondary: "#ffffff", background: "#ffffff", surface: "#ffffff", text: "#161616", muted: "#686868" },
      { name: "Cherry", primary: "#b20e1b", primaryDark: "#740711", primaryDeep: "#940d18", primaryBright: "#d51f2c", secondary: "#fff5f5", background: "#fffafa", surface: "#ffffff", text: "#261214", muted: "#735b5d" },
      { name: "Soft Rose", primary: "#cf4b56", primaryDark: "#8f2631", primaryDeep: "#b73a46", primaryBright: "#e97881", secondary: "#ffffff", background: "#fff8f8", surface: "#ffffff", text: "#35191c", muted: "#7a6062" }
    ]
  },

  fonts: {
    heading: "Archivo Black",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Sans:wght@400;500;600;700&display=swap"
  },

  phone: "",
  address: ["117 Avenue NW", "Edmonton, Alberta  T5G 0X9"],

  hours: [
    { days: "Monday – Sunday", time: "Call for today's hours" }
  ],

  links: {
    skipTheDishes: "",
    doorDash: "",
    maps: "https://maps.app.goo.gl/py9e2vQ2QM7N8KaF7"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.5690887,-113.4956027&z=17&output=embed",

  hero: {
    eyebrow: "Your neighbourhood convenience store",
    line1: "Everyday Needs.",
    line2: "Easy to Find.",
    text: "Snacks, drinks, household essentials and convenient everyday items in Edmonton.",
    image: "images/hero-image.jpg"
  },

  offers: {
    eyebrow: "What we offer",
    title: "Convenience for Every Day",
    subtitle: "A practical stop for quick essentials, snacks and household needs.",
    items: [
      { icon: "🥤", title: "Drinks & Snacks", text: "Cold drinks, chips and grab-and-go favourites.", image: "images/snacksAndDrinks.jpg" },
      { icon: "🍫", title: "Candy & Treats", text: "Sweet treats and chocolates for every craving.", image: "images/candyAndTreats.jpg" },
      { icon: "🧼", title: "Household Essentials", text: "Everyday basics for home, cleaning and personal care.", image: "images/houseHold.jpg" },
      { icon: "🏧", title: "ATM", text: "Convenient cash access for your everyday needs.", image: "images/atm.jpg" }
    ]
  },

  about: {
    eyebrow: "About Kikit",
    title: "Your Neighbourhood Convenience Stop",
    paragraphs: [
      "Kikit Convenience is a local stop for quick snacks, drinks and useful everyday essentials in Edmonton.",
      "Whether you need something for the kitchen, the household or the road, the goal is simple: make everyday errands faster and easier."
    ],
    image: "images/hero-image.jpg"
  }
};

if (typeof document !== "undefined" && SITE.theme) {
  const theme = SITE.theme;
  const root = document.documentElement;
  root.style.setProperty("--red-900", theme.primaryDark);
  root.style.setProperty("--red-800", theme.primaryDeep);
  root.style.setProperty("--red-700", theme.primary);
  root.style.setProperty("--red-600", theme.primaryBright);
  root.style.setProperty("--yellow", theme.secondary);
  root.style.setProperty("--cream", theme.background);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--ink", theme.text);
  root.style.setProperty("--muted", theme.muted);
}

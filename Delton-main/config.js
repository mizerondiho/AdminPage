const SITE = {
  name: "Delton Grocery",
  tagline: "Fresh groceries for the neighbourhood",
  logoImage: "",

  theme: {
    primary: "#005f6b",
    primaryDark: "#163d2e",
    primaryDeep: "#285f49",
    primaryBright: "#6f9274",
    secondary: "#e5b84b",
    background: "#f4f1e8",
    surface: "#ffffff",
    text: "#183129",
    muted: "#66736d",
    activePalette: "Market Green",
    palettes: [
      { name: "Market Green", primary: "#1f5a43", primaryDark: "#163d2e", primaryDeep: "#285f49", primaryBright: "#6f9274", secondary: "#e5b84b", background: "#f4f1e8", surface: "#ffffff", text: "#183129", muted: "#66736d" },
      { name: "Forest", primary: "#315d46", primaryDark: "#1f3b2e", primaryDeep: "#3d7158", primaryBright: "#89a18c", secondary: "#d9ad52", background: "#f3f4ed", surface: "#ffffff", text: "#1d3027", muted: "#69746d" },
      { name: "Natural Plum", primary: "#68434d", primaryDark: "#45272f", primaryDeep: "#7a505b", primaryBright: "#a57a82", secondary: "#d9b86c", background: "#f7f3ef", surface: "#ffffff", text: "#34272a", muted: "#75686a" }
    ]
  },

  fonts: {
    heading: "Fraunces",
    body: "Manrope",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700&display=swap"
  },

  phone: "(780) 479-5033",
  address: ["8810–8820 122 Avenue NW", "Edmonton, Alberta  T5B 3S6"],

  hours: [
    { days: "Monday", time: "8:30 AM – 7:30 PM" },
    { days: "Tuesday", time: "8:30 AM – 7:30 PM" },
    { days: "Wednesday", time: "8:30 AM – 7:30 PM" },
    { days: "Thursday", time: "8:30 AM – 7:30 PM" },
    { days: "Friday", time: "8:30 AM – 7:30 PM" },
    { days: "Saturday", time: "9:00 AM – 7:30 PM" },
    { days: "Sunday", time: "9:00 AM – 7:00 PM" }
  ],

  links: {
    skipTheDishes: "",
    doorDash: "",
    maps: "https://maps.app.goo.gl/NVusx3a9VDzq7NCe8"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.5768455,-113.4764173&z=17&output=embed",

  hero: {
    eyebrow: "Fresh food close to home",
    line1: "Good food.",
    line2: "Good neighbours.",
    text: "Fresh produce, pantry favourites and everyday groceries in Edmonton's Delton neighbourhood.",
    image: "images/deltonExterior.jpg"
  },

  offers: {
    eyebrow: "Shop the market",
    title: "Fresh choices for every table",
    subtitle: "From seasonal produce to pantry staples, find useful everyday ingredients close to home.",
    items: [
      { icon: "🥤", title: "Drinks & Beverages", text: "Cold drinks and everyday beverages for at home or on the go.", image: "images/deltonProduce.jpg" },
      { icon: "🍫", title: "Snacks & Packaged Food", text: "Convenient snacks and packaged foods for quick cravings and meals.", image: "images/snacksAndEssentials.jpg" },
      { icon: "🥫", title: "Pantry Essentials", text: "Canned goods and practical packaged staples for the cupboard.", image: "images/deltonVegetables.jpg" },
      { icon: "🧻", title: "Convenience Essentials", text: "Tissues, household items and everyday necessities in one stop.", image: "images/deltonExterior.jpg" }
    ]
  },

  about: {
    eyebrow: "About Delton Grocery",
    title: "A neighbourhood market built around good food",
    paragraphs: [
      "Delton Grocery serves the Avenue District with everyday groceries, fresh choices and familiar neighbourhood service.",
      "Visit 122 Avenue NW for produce, pantry essentials and practical groceries for busy households.",
    ],
    image: "images/deltonExterior.jpg"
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

const SITE = {
  name: "Faded Barbershop",
  tagline: "Clean Cuts. No Shortcuts.",
  logoImage: "",

  theme: {
    primary: "#171717",
    primaryDark: "#101010",
    primaryDeep: "#262626",
    primaryBright: "#3A3A3A",
    secondary: "#C49A55",
    background: "#F7F6F2",
    surface: "#FFFFFF",
    text: "#171717",
    muted: "#777777",
    activePalette: "Faded Black",
    palettes: [
      {
        name: "Faded Black",
        primary: "#171717",
        primaryDark: "#101010",
        primaryDeep: "#262626",
        primaryBright: "#3A3A3A",
        secondary: "#C49A55",
        background: "#F7F6F2",
        surface: "#FFFFFF",
        text: "#171717",
        muted: "#777777"
      },
      {
        name: "Classic",
        primary: "#252525",
        primaryDark: "#151515",
        primaryDeep: "#353535",
        primaryBright: "#4A4A4A",
        secondary: "#D0C3A5",
        background: "#F4F0E8",
        surface: "#FFFFFF",
        text: "#202020",
        muted: "#77716A"
      },
      {
        name: "Steel",
        primary: "#28343B",
        primaryDark: "#172127",
        primaryDeep: "#35464F",
        primaryBright: "#526570",
        secondary: "#A8B2B7",
        background: "#F2F4F4",
        surface: "#FFFFFF",
        text: "#1B2429",
        muted: "#6C777D"
      }
    ]
  },

  fonts: {
    heading: "Oswald",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap"
  },

  phone: "780-665-6465",

  address: [
    "6610 127 Ave NW",
    "Edmonton, Alberta T5C 1P9"
  ],

  hours: [
    { days: "Monday", time: "9:30 AM – 7:00 PM" },
    { days: "Tuesday", time: "9:30 AM – 7:00 PM" },
    { days: "Wednesday", time: "9:30 AM – 7:00 PM" },
    { days: "Thursday", time: "9:00 AM – 7:00 PM" },
    { days: "Friday", time: "9:00 AM – 7:00 PM" },
    { days: "Saturday", time: "9:00 AM – 6:00 PM" },
    { days: "Sunday", time: "10:00 AM – 5:00 PM" }
  ],

  links: {
    skipTheDishes: "",
    doorDash: "",
    maps: "https://www.google.com/maps/place/Faded+Barbershop/"
  },

  mapEmbedUrl: "https://www.google.com/maps?q=53.5853054,-113.4435655&z=16&output=embed",

  hero: {
    eyebrow: "Edmonton · Barbershop",
    line1: "Sharp Cuts.",
    line2: "Clean Fades.",
    text: "Good barbering starts with attention to detail. Come in for a fresh cut, a clean fade, or a beard trim at Faded Barbershop.",
    image: "images/hero-image.jpg"
  },

  offers: {
    eyebrow: "What we do",
    title: "The Barbering Essentials",
    subtitle: "From everyday haircuts to detailed fades and grooming, get the finish you're looking for.",
    items: [
      {
        icon: "✂",
        title: "Men's Haircuts",
        text: "Clean, well-shaped haircuts tailored to the look you want.",
        image: "images/barber-at-work.jpg"
      },
      {
        icon: "●",
        title: "Skin Fades & Tapers",
        text: "Sharp fades and smooth transitions, finished with attention to detail.",
        image: "images/fade-haircut.jpg"
      },
      {
        icon: "◆",
        title: "Beard Trims",
        text: "Keep your beard neat, shaped, and well maintained.",
        image: "images/beard-grooming.jpg"
      },
      {
        icon: "✂",
        title: "Kids' Haircuts",
        text: "Comfortable haircuts for younger clients.",
        image: "images/shop-interior.jpg"
      }
    ]
  },

  about: {
    eyebrow: "About Faded",
    title: "Your Neighbourhood Barbershop.",
    paragraphs: [
      "Faded Barbershop is a local Edmonton barbershop focused on clean cuts, detailed fades, and dependable grooming. Whether you're stopping in for your regular haircut or looking for a fresh style, the focus is on good work and a comfortable experience.",
      "Find us on 127 Avenue NW in Edmonton."
    ],
    image: "images/shop-interior.jpg"
  },
  forms: {
    booking: {
      enabled: true,
      provider: "formspree",
      endpoint: "",
      submitLabel: "Request Appointment",
      successMessage: "Appointment request submitted.",
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "email", label: "Email", type: "email", required: false },
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Men's Haircuts", "Skin Fades & Tapers", "Beard Trims", "Kids' Haircuts"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "text", required: false, placeholder: "Example: 2 PM" },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false }
      ]
    }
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

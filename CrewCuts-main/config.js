const SITE = {
  name: "Crew Cuts",
  tagline: "Barber Shop in North Edmonton",
  logoImage: "",

  theme: {
    primary: "#172C40",
    primaryDark: "#102131",
    primaryDeep: "#172C40",
    primaryBright: "#34516A",
    secondary: "#C77B4A",
    background: "#F5F0E7",
    surface: "#FFFFFF",
    text: "#102131",
    muted: "#777E83"
  },

  fonts: {
    heading: "Barlow Condensed",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap"
  },

  phone: "(780) 478-9995",
  address: ["8314 144 Ave NW", "Edmonton, AB T5E 2H4", "Canada"],

  hours: [
    { days: "Monday–Friday", time: "10 AM–8 PM" },
    { days: "Saturday", time: "10 AM–6 PM" },
    { days: "Sunday", time: "11 AM–5 PM" }
  ],

  links: {
    maps: "https://www.google.com/maps/place/Crew+Cuts/",
    directions: "https://www.google.com/maps/dir/?api=1&destination=53.6073005,-113.4689213"
  },

  mapEmbedUrl: "https://www.google.com/maps?q=53.6073005,-113.4689213&z=16&output=embed",

  hero: {
    eyebrow: "Edmonton · Established barbering",
    line1: "Good cuts.",
    line2: "No shortcuts.",
    text: "Experienced barbers, careful attention to detail, and a welcoming place to get your next haircut.",
    image: "images/hero.jpg"
  },

  offers: {
    eyebrow: "What we do",
    title: "Everyday barbering",
    subtitle: "",
    items: [
      { icon: "01", title: "Haircuts", text: "Classic cuts and modern styles.", image: "images/haircut.jpg" },
      { icon: "02", title: "Fades", text: "Clean blending and detailed finishing.", image: "images/fade.jpg" },
      { icon: "03", title: "Beard Grooming", text: "Beard and moustache trimming.", image: "images/beard.jpg" },
      { icon: "04", title: "Hot Shaves", text: "Traditional straight-razor shaving.", image: "images/shave.jpg" }
    ]
  },

  about: {
    eyebrow: "About Crew Cuts",
    title: "More than just a haircut.",
    paragraphs: [
      "Crew Cuts brings traditional barbering and personal service together.",
      "The barbers take their time, pay attention to the details, and work with customers to get the cut they're looking for.",
      "Public listings describe walk-ins as welcome; confirm current availability with the shop."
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
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Haircuts", "Fades", "Beard Grooming", "Hot Shaves"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "text", required: false, placeholder: "Example: 2 PM" },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false }
      ]
    }
  }
};

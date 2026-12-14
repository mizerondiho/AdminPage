const SITE = {
  name: "Maqxter Barbershop",
  tagline: "A great cut. A friendly face.",
  logoImage: "",

  theme: {
    primary: "#28483B",
    primaryDark: "#28483B",
    primaryDeep: "#1F392F",
    primaryBright: "#A8B6A0",
    secondary: "#B96F52",
    background: "#F5F0E7",
    surface: "#FFFFFF",
    text: "#302C27",
    muted: "#77776F"
  },

  fonts: {
    heading: "DM Serif Display",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap"
  },

  phone: "(780) 474-5155",
  address: ["A-8153 112 Avenue NW", "Edmonton, AB T5B 0G1", "Canada"],

  hours: [
    { days: "Monday", time: "10 AM–4:30 PM" },
    { days: "Tuesday–Friday", time: "9 AM–6 PM" },
    { days: "Saturday", time: "9 AM–4:30 PM" },
    { days: "Sunday", time: "Closed" }
  ],

  links: {
    maps: "https://www.google.com/maps/place/Maqxter+Barbershop/@53.5608687,-113.4667501,16z/",
    directions: "https://www.google.com/maps/dir/?api=1&destination=53.5608687,-113.4667501"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.5608687,-113.4667501&z=16&output=embed",

  hero: {
    eyebrow: "112 Avenue · Edmonton",
    heading: "A great cut. A friendly face.",
    text: "Good haircuts, friendly service and a place where customers feel welcome. Visit Maqxter for your next cut.",
    image: "images/hero.jpg"
  },

  offers: {
    eyebrow: "At the chair",
    title: "A cut for every part of life",
    subtitle: "Confirm current services and availability with the shop.",
    items: [
      { title: "Men's Haircuts", description: "Everyday and classic men's cuts.", image: "images/haircut.jpg", layout: "wide" },
      { title: "Children's Haircuts", description: "Haircuts in a friendly, comfortable setting.", image: "images/barber-at-work.jpg", layout: "portrait" },
      { title: "Haircut & Shave", description: "A complete haircut and shave service.", image: "images/beard.jpg", layout: "small" },
      { title: "Eyebrow Trimming", description: "Neat, careful eyebrow grooming.", image: "images/barber-at-work.jpg", layout: "small" },
      { title: "Hair Colouring", description: "Ask the shop about current colour services.", image: "images/haircut.jpg", layout: "wide" }
    ]
  },

  about: {
    eyebrow: "About Maqxter",
    title: "Good people. Good haircuts.",
    paragraphs: [
      "Maqxter is a neighborhood Edmonton barbershop built around friendly service and careful barbering.",
      "Customers describe an approachable atmosphere, dependable work and attention to the details of each haircut."
    ],
    image: "images/shop.jpg"
  },

  why: [
    { number: "01", title: "Friendly service", text: "A welcoming atmosphere for regular customers and new faces." },
    { number: "02", title: "Careful with the details", text: "Attention to the cut and finish, from the first pass to the last." },
    { number: "03", title: "Quality and value", text: "Good work and straightforward neighborhood pricing." }
  ],

  booking: {
    eyebrow: "Appointment request",
    title: "Book your next cut.",
    description: "Choose a service and preferred time. The shop will contact you to confirm.",
    note: "An appointment is not confirmed until Maqxter responds."
  },

  forms: {
    booking: {
      enabled: true,
      provider: "formspree",
      endpoint: "",
      method: "POST",
      submitLabel: "Request Appointment",
      successMessage: "Thank you. Your appointment request was submitted. Maqxter will contact you to confirm availability.",
      errorMessage: "Your request could not be sent. Please call the shop instead.",
      prefill: {
        businessName: "Maqxter Barbershop",
        name: "",
        phone: "",
        email: "",
        service: "",
        preferredDate: "",
        preferredTime: "",
        notes: ""
      },
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
        { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "780-555-0123" },
        { name: "email", label: "Email", type: "email", required: false, placeholder: "you@example.com" },
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Men's Haircuts", "Children's Haircuts", "Haircut & Shave", "Eyebrow Trimming", "Hair Colouring"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "select", required: false, options: ["Morning", "Afternoon", "Evening", "Flexible"] },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false, placeholder: "Anything else the shop should know?" }
      ],
      spamProtection: { honeypot: true, honeypotField: "_gotcha" }
    }
  }
};

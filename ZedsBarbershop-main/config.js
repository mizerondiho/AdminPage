const SITE = {
  name: "Zed's Barbershop",
  tagline: "A neighborhood Edmonton barbershop",
  logoImage: "",

  theme: {
    primary: "#00315f",
    primaryDark: "#171717",
    primaryDeep: "#171717",
    primaryBright: "#B9B8B2",
    secondary: "#D83A2E",
    background: "#F1EFE9",
    surface: "#FFFFFF",
    text: "#171717",
    muted: "#77776F"
  },

  fonts: {
    heading: "Oswald",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap"
  },

  phone: "(780) 757-6004",
  address: ["11309 95 St", "Edmonton, AB T5G 1L2", "Canada"],

  hours: [
    { days: "Monday", time: "10 AM–8 PM" },
    { days: "Tuesday", time: "10 AM–8 PM" },
    { days: "Wednesday–Saturday", time: "10 AM–9 PM" },
    { days: "Sunday", time: "10 AM–6 PM" }
  ],

  links: {
    maps: "https://www.google.com/maps/place/Zed's+Barbershop/@53.5629856,-113.4868958,16z/",
    directions: "https://www.google.com/maps/dir/?api=1&destination=53.5629856,-113.4868958"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.5629856,-113.4868958&z=16&output=embed",

  hero: {
    eyebrow: "Edmonton · North side",
    heading: "Cut clean. Leave sharp.",
    text: "A neighborhood barbershop for fresh fades, careful haircuts and friendly, everyday service.",
    image: "images/hero.jpg"
  },

  offers: {
    eyebrow: "Service menu",
    title: "The work",
    items: [
      { title: "Haircuts", description: "Clean, considered haircuts shaped to suit.", image: "images/haircut.jpg" },
      { title: "Fades", description: "Smooth blends and carefully finished fades.", image: "images/fade.jpg" },
      { title: "Beard Grooming", description: "Beard shaping and everyday grooming.", image: "images/beard.jpg" },
      { title: "Hot Towel Shaves", description: "Traditional shaving with a finished feel.", image: "images/tools.jpg" },
      { title: "Children's Cuts", description: "Patient, practical haircuts for younger clients.", image: "images/haircut.jpg" }
    ]
  },

  about: {
    eyebrow: "About Zed's",
    title: "Good work. Good people. No shortcuts.",
    paragraphs: [
      "Zed's is known locally as a welcoming neighborhood barbershop with attention to detail.",
      "The focus is simple: listen, work carefully and send customers out looking and feeling sharp."
    ],
    image: "images/shop.jpg"
  },

  booking: {
    eyebrow: "Appointment request",
    title: "Get in the chair.",
    description: "Choose a service and send your preferred time.",
    note: "This is a booking request. The shop will contact you to confirm availability."
  },

  forms: {
    booking: {
      enabled: true,
      provider: "formspree",
      endpoint: "",
      method: "POST",
      title: "Request an appointment",
      submitLabel: "Send Booking Request",
      successMessage: "Thank you. Your request was submitted. Zed's will contact you to confirm availability.",
      errorMessage: "Your request could not be sent. Please call the shop instead.",
      prefill: {
        businessName: "Zed's Barbershop",
        name: "",
        phone: "",
        email: "",
        service: "",
        preferredDate: "",
        preferredTime: "",
        notes: ""
      },
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your name" },
        { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "780-555-0123" },
        { name: "email", label: "Email", type: "email", required: false, placeholder: "you@example.com" },
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Haircuts", "Fades", "Beard Grooming", "Hot Towel Shaves", "Children's Cuts"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "select", required: false, options: ["Morning", "Afternoon", "Evening", "Flexible"] },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false, placeholder: "Anything else the shop should know?" }
      ],
      spamProtection: {
        honeypot: true,
        honeypotField: "_gotcha"
      }
    }
  }
};

const SITE = {
  name: "Jim's Barber Shop & Hair Styling",
  tagline: "Traditional neighborhood barbering",
  logoImage: "",

  theme: {
    primary: "#193D32",
    primaryDark: "#242522",
    primaryDeep: "#193D32",
    primaryBright: "#315647",
    secondary: "#B69A62",
    background: "#F4EFE5",
    surface: "#FFFFFF",
    text: "#242522",
    muted: "#777E83"
  },

  fonts: {
    heading: "Barlow Condensed",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap"
  },

  phone: "(780) 471-1335",
  address: ["6523 118 Ave NW", "Edmonton, AB T5B 0P1", "Canada"],

  hours: [
    { days: "Monday", time: "9 AM–6 PM" },
    { days: "Tuesday–Saturday", time: "9 AM–6 PM" },
    { days: "Sunday", time: "Closed" }
  ],

  links: {
    maps: "https://www.google.com/maps/search/?api=1&query=6523+118+Ave+NW+Edmonton+AB+T5B+0P1",
    directions: "https://www.google.com/maps/dir/?api=1&destination=6523+118+Ave+NW+Edmonton+AB+T5B+0P1"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.5703,-113.4395&z=16&output=embed",

  hero: {
    eyebrow: "Edmonton · Established neighborhood barbering",
    heading: "A good haircut never goes out of style.",
    text: "Traditional barbering, careful attention to detail and a welcoming neighborhood atmosphere.",
    image: "images/hero.jpg"
  },

  offers: {
    eyebrow: "What we do",
    title: "Four classic services",
    subtitle: "",
    items: [
      { title: "Men's Haircuts", text: "Traditional and everyday men's haircuts.", image: "images/mens-haircut.jpg" },
      { title: "Beard Trims", text: "Careful beard trimming and shaping.", image: "images/beard-trim.jpg" },
      { title: "Head Shaves", text: "A close, carefully finished head shave.", image: "images/head-shave.jpg" },
      { title: "Hot Towel Shaves", text: "Traditional hot towel shave service.", image: "images/hot-towel.jpg" }
    ]
  },

  about: {
    eyebrow: "About Jim's",
    title: "A place to come back to.",
    paragraphs: [
      "Jim's Barber Shop & Hair Styling is an established neighborhood barbershop in Edmonton.",
      "Public reviews describe a friendly atmosphere, experienced barbering and loyal repeat customers.",
      "The shop is known for personal service and careful attention to a traditional haircut."
    ],
    image: "images/about.jpg"
  },

  booking: {
    eyebrow: "Appointment request",
    title: "Plan your visit.",
    description: "Choose a service and preferred time. Send the request to ask about availability.",
    note: "Appointments are requests until confirmed by the shop."
  },

  forms: {
    booking: {
      enabled: true,
      provider: "formspree",
      endpoint: "",
      method: "POST",
      title: "Request an Appointment",
      submitLabel: "Request Appointment",
      successMessage: "Thank you. Your appointment request has been submitted. The shop will need to confirm it.",
      errorMessage: "Your request could not be sent. Please call the shop instead.",
      prefill: {
        businessName: "Jim's Barber Shop & Hair Styling",
        name: "",
        phone: "",
        email: "",
        service: "",
        preferredDate: "",
        preferredTime: "",
        preferredBarber: "",
        notes: ""
      },
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
        { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "780-555-0123" },
        { name: "email", label: "Email", type: "email", required: false, placeholder: "you@example.com" },
        { name: "service", label: "Service Requested", type: "select", required: true, options: ["Men's Haircuts", "Beard Trims", "Head Shaves", "Hot Towel Shaves"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "select", required: false, options: ["Morning", "Afternoon", "Late Afternoon", "Flexible"] },
        { name: "preferredBarber", label: "Preferred Barber", type: "text", required: false, placeholder: "Optional" },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false, placeholder: "Anything else the shop should know?" }
      ],
      spamProtection: {
        honeypot: true,
        honeypotField: "_gotcha"
      }
    }
  }
};

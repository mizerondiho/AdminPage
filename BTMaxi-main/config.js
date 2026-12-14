const SITE = {
  name: "BT Maxi Cleaning and Maintenance",
  tagline: "Cleaning and property maintenance",
  logoImage: "",

  theme: {
    primary: "#183247",
    primaryDark: "#183247",
    primaryDeep: "#183247",
    primaryBright: "#2878A5",
    secondary: "#36A69A",
    background: "#F3F6F7",
    surface: "#FFFFFF",
    text: "#26343D",
    muted: "#687780"
  },

  fonts: {
    heading: "Manrope",
    body: "DM Sans",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
  },

  phone: "587-340-0175",
  address: ["13539 66 St NW", "Edmonton, AB", "Canada"],

  hours: [
    { days: "Availability", time: "24-hour availability listed" }
  ],

  links: {
    maps: "https://www.google.com/maps/place/BT+Maxi+cleaning+and+maintenance/@53.5982724,-113.452151,16z/",
    directions: "https://www.google.com/maps/dir/?api=1&destination=53.5982724,-113.452151"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.5982724,-113.452151&z=16&output=embed",

  hero: {
    eyebrow: "Edmonton cleaning and property maintenance",
    line1: "Cleaning and Maintenance",
    line2: "You Can Depend On.",
    text: "Get help from a dependable local team for cleaning and maintenance needs. Tell us about your property and request a quote.",
    image: "images/hero.jpg"
  },

  services: {
    eyebrow: "What we do",
    title: "Cleaning and maintenance",
    subtitle: "Choose a general service category. Confirm the exact work available when you request your quote.",
    items: [
      {
        title: "Cleaning",
        text: "Cleaning services for residential or commercial properties. Tell us what you need and the team can discuss the scope.",
        image: "images/cleaning.jpg"
      },
      {
        title: "Maintenance",
        text: "Property-maintenance help is available through inquiry. Add the maintenance work you need to your quote request.",
        image: "images/maintenance.jpg"
      }
    ]
  },

  offers: {
    eyebrow: "What we do",
    title: "Cleaning and maintenance",
    subtitle: "Choose a service category and tell us what your property needs.",
    items: []
  },

  about: {
    eyebrow: "About BT Maxi",
    title: "Practical help for your property.",
    paragraphs: [
      "BT Maxi Cleaning and Maintenance focuses on dependable local service and clear communication.",
      "Every property and job is different. Contact the team with details about your location and the work you need so they can discuss the right approach."
    ],
    image: "images/about.jpg"
  },

  why: {
    eyebrow: "Why choose us",
    title: "Straightforward service from the first call.",
    items: [
      { title: "Clear requests", text: "Describe the work, location and preferred timing in one quote request." },
      { title: "Local Edmonton address", text: "Based at 13539 66 St NW and available for customer inquiries." },
      { title: "24-hour availability listed", text: "Public listings show 24-hour availability. Confirm scheduling directly with the business." }
    ]
  },

  forms: {
    quote: {
      enabled: true,
      title: "Request a Free Quote",
      description: "Tell us what you need and we'll get in touch.",
      submitLabel: "Request a Quote",
      provider: "formspree",
      endpoint: "",
      method: "POST",
      successMessage: "Thank you. Your quote request has been submitted.",
      errorMessage: "Your request could not be sent. Please call 587-340-0175 instead.",
      prefill: {
        businessName: "BT Maxi Cleaning and Maintenance",
        service: "",
        propertyType: "",
        preferredDate: "",
        preferredTime: "",
        name: "",
        phone: "",
        email: "",
        location: "",
        message: "",
        details: ""
      },
      fields: [
        { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
        { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "587-555-0123" },
        { name: "email", label: "Email Address", type: "email", required: false, placeholder: "you@example.com" },
        { name: "service", label: "What Do You Need?", type: "select", required: true, options: ["Cleaning", "Maintenance", "Not Sure"] },
        { name: "propertyType", label: "Property Type", type: "select", required: false, options: ["House", "Apartment", "Commercial", "Other"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "select", required: false, options: ["Morning", "Afternoon", "Evening", "Flexible"] },
        { name: "location", label: "Property Address or Service Location", type: "text", required: false, placeholder: "Enter the service address" },
        { name: "message", label: "Describe the Work", type: "textarea", required: true, placeholder: "Tell us what work you need" },
        { name: "details", label: "Additional Details", type: "textarea", required: false, placeholder: "Anything else we should know?" }
      ],
      spamProtection: {
        honeypot: true,
        honeypotField: "_gotcha"
      }
    }
  }
};

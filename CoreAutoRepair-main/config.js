const SITE = {
  site: {
    id: "elegance-goldsmith",
    name: "Elegance Goldsmith",
    businessType: "jewellery"
  },
  business: {
    name: "Elegance Goldsmith",
    phone: "780-423-7929",
    address: {
      street: "10918 97 St NW",
      city: "Edmonton",
      province: "AB",
      postalCode: "T5H 2M5",
      country: "Canada"
    },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=10918+97+St+NW,+Edmonton,+AB+T5H+2M5",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=10918+97+St+NW,+Edmonton,+AB+T5H+2M5",
    email: null,
    hoursStatus: ""
  },
  logoImage: "",
  mapEmbedUrl: "https://www.google.com/maps?q=10918+97+St+NW,+Edmonton,+AB+T5H+2M5&z=15&output=embed",
  design: {
    theme: "editorial-atelier",
    colorScheme: {
      primary: "#242321",
      primaryDeep: "#242321",
      secondary: "#A88B58",
      background: "#F3F0E9",
      surface: "#FFFEF8",
      text: "#242321",
      muted: "#B8B1A5",
      mechanical: "#51483B"
    }
  },
  fonts: {
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;500;600&display=swap"
  },
  navigation: [
    { label: "Craft", destination: "#jewellery" },
    { label: "Workshop", destination: "#workshop" },
    { label: "Inquire", destination: "#service-inquiry" },
    { label: "Contact", destination: "#contact" }
  ],
  hero: {
    eyebrow: "Elegance Goldsmith · Edmonton",
    heading: "MADE WITH PRECISION. KEPT FOR A LIFETIME.",
    description: "Thoughtful craftsmanship, custom jewellery and careful restoration for the pieces that matter most.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1800&q=88",
    primaryButton: { label: "Explore Our Craft", destination: "#jewellery" },
    secondaryButton: { label: "Contact the Goldsmith", destination: "#service-inquiry" }
  },
  jewellery: {
    eyebrow: "Craftsmanship & services",
    heading: "The work begins with purpose.",
    description: "Each piece is considered individually, from the first proportion to the final finish."
  },
  trustFeatures: [],
  services: [
    { title: "Custom Jewellery", description: "Personalized jewellery design and custom engagement and wedding rings.", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=88", layout: "large" },
    { title: "Jewellery Repair", description: "Careful repair, restoration, resizing and maintenance.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=88", layout: "portrait" },
    { title: "Gemstones & Diamonds", description: "Precious gemstones, diamonds and considered stone settings.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=88", layout: "compact" },
    { title: "Appraisals & Engraving", description: "Jewellery appraisal and personal engraving services.", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=88", layout: "compact" }
  ],
  workshop: {
    eyebrow: "At the bench",
    heading: "BEHIND EVERY PIECE IS THE CRAFT.",
    description: "Close attention guides every stage: setting, polishing, goldwork and the final inspection.",
    image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1400&q=88",
  },
  heirloom: {
    eyebrow: "Heirloom redesign",
    heading: "New form. Familiar meaning.",
    description: "Existing jewellery and sentimental materials can be reworked into a piece made for the next chapter.",
    buttonLabel: "Discuss a Redesign",
    buttonDestination: "#service-inquiry",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=88"
  },
  forms: {
    serviceInquiry: {
      enabled: true,
      title: "HAVE SOMETHING IN MIND?",
      description: "Share a few details below. Your inquiry will be sent privately.",
      submitLabel: "Send Custom Inquiry",
      submission: {
        method: "POST",
        endpoint: "/api/forms/submit",
        recipientEnv: "ELEGANCE_GOLDSMITH_EMAIL",
        emailSubject: "New Appointment Inquiry - Elegance Goldsmith",
        sendCustomerConfirmation: false
      },
      fields: [
        { name: "name", label: "Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone", type: "tel", required: false },
        { name: "inquiryType", label: "Inquiry Type", type: "select", required: true, options: ["Custom jewellery", "Repair", "Resizing", "Appraisal", "Other"] },
        { name: "description", label: "Description of the Project", type: "textarea", required: true },
        { name: "projectImage", label: "Project Image", type: "file", required: false, accept: "image/*" }
      ],
      successMessage: "Thank you. Your inquiry has been received.",
      errorMessage: "Unable to send your inquiry. Please call 780-423-7929."
    }
  }
};

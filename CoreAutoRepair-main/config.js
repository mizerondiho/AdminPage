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
      primary: "#28231F",
      primaryDeep: "#28231F",
      secondary: "#B69A68",
      background: "#F5F1E9",
      surface: "#FFFEFB",
      text: "#28231F",
      muted: "#A69D91",
      mechanical: "#806744"
    }
  },
  fonts: {
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;500;600&display=swap"
  },
  navigation: [
    { label: "Collections", destination: "#jewellery" },
    { label: "Custom Design", destination: "#custom-design" },
    { label: "Repairs", destination: "#jewellery" },
    { label: "Contact", destination: "#contact" }
  ],
  hero: {
    eyebrow: "Independent jewellery atelier",
    heading: "CRAFTED WITH MEANING. MADE TO LAST.",
    description: "Custom jewellery, thoughtful craftsmanship and personal attention to every detail.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1800&q=88",
    primaryButton: { label: "Explore Custom Design", destination: "#custom-design" },
    secondaryButton: { label: "Contact the Goldsmith", destination: "#service-inquiry" }
  },
  jewellery: {
    eyebrow: "Jewellery & craftsmanship",
    heading: "Made for a life well lived.",
    description: "Personal attention, considered materials and work shaped by hand."
  },
  trustFeatures: [],
  services: [
    { title: "Custom Jewellery", description: "Personalized jewellery design, engagement rings and wedding bands.", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=88" },
    { title: "Repairs & Restoration", description: "Resizing, stone setting, engraving and jewellery repair.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=88" },
    { title: "Gemstones & Diamonds", description: "A selection of gemstones, diamonds and jewellery options.", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=88" }
  ],
  about: {
    eyebrow: "The custom design experience",
    heading: "A PIECE THAT IS YOURS.",
    description: "Every piece begins with a conversation. Together, we consider proportion, stones and the small details that make a design personal.",
    image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=1400&q=88",
    buttonLabel: "Discuss a Custom Design",
    buttonDestination: "#service-inquiry"
  },
  forms: {
    serviceInquiry: {
      enabled: true,
      title: "Begin a Conversation",
      description: "Share a few details and an inquiry will be sent privately.",
      submitLabel: "Send Appointment Inquiry",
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
        { name: "phone", label: "Phone", type: "tel", required: true },
        { name: "inquiryType", label: "Inquiry Type", type: "select", required: true, options: ["Custom Jewellery", "Engagement / Wedding Rings", "Jewellery Repair", "Ring Resizing", "Gemstones / Diamonds", "Appraisal", "Other"] },
        { name: "message", label: "Message", type: "textarea", required: true }
      ],
      successMessage: "Thank you. Your inquiry has been received.",
      errorMessage: "Unable to send your inquiry. Please call 780-423-7929."
    }
  }
};

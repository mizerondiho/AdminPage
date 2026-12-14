const SITE = {
  site: { id: "dollarwise-heating", name: "Dollarwise Plumbing & Heating", businessType: "plumbing-heating" },
  business: {
    name: "Dollarwise Plumbing & Heating",
    phone: "780-444-1166",
    address: { street: "10568 92 St NW", city: "Edmonton", province: "AB", postalCode: "T5H 1T9", country: "Canada" },
    mapUrl: "https://www.google.com/maps/place/10568+92+St+NW,+Edmonton,+AB+T5H+1T9/",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=10568+92+St+NW,+Edmonton,+AB+T5H+1T9",
    email: null
  },
  mapEmbedUrl: "https://www.google.com/maps?q=10568+92+St+NW,+Edmonton,+AB+T5H+1T9&z=15&output=embed",
  navigation: [
    { label: "Home", destination: "#home" },
    { label: "Services", destination: "#services" },
    { label: "About", destination: "#about" },
    { label: "Contact", destination: "#contact" }
  ],
  design: {
    theme: "premium-editorial",
    colorScheme: { primary: "#17313A", primaryDeep: "#10252C", secondary: "#C58A57", background: "#F4F1EA", surface: "#FFFFFF", text: "#20282A", muted: "#687276" }
  },
  fonts: { googleFontsUrl: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap" },
  hero: {
    eyebrow: "Edmonton plumbing & heating",
    heading: "Reliable Service. Fair and Straightforward.",
    description: "Professional plumbing, heating and drain services for Edmonton homes and businesses.",
    image: "images/hero-plumbing.jpg",
    primaryButton: { label: "Request Service", destination: "#service-inquiry" },
    secondaryButton: { label: "Call 780-444-1166", destination: "tel:+17804441166" }
  },
  services: [
    { title: "Plumbing & Repairs", description: "Practical help for everyday plumbing concerns and dependable repairs.", image: "images/plumbing.jpg" },
    { title: "Heating & Furnaces", description: "Residential heating service and practical solutions for furnace concerns.", image: "images/heating-technician.jpg" },
    { title: "Drain & Sewer Cleaning", description: "Focused service for drains, sewer lines and blocked systems.", image: "images/workshop.jpg" },
    { title: "Water Heaters & Installations", description: "Assessment and service for water heaters and plumbing installations.", image: "images/fixtures.jpg" }
  ],
  about: {
    eyebrow: "About Dollarwise",
    heading: "Dependable work. Practical solutions.",
    description: "Dollarwise Plumbing & Heating provides residential and commercial mechanical service. We focus on clear communication, dependable workmanship and finding the right solution for your property.",
    image: "images/heating-technician.jpg"
  },
  forms: {
    serviceInquiry: {
      enabled: true,
      title: "Tell us what you need.",
      description: "Send a service request and the team will follow up to discuss availability.",
      submitLabel: "Send Service Request",
      submission: { method: "POST", endpoint: "/api/forms/submit", recipientEnv: "DOLLARWISE_HEATING_EMAIL", emailSubject: "New Service Inquiry - Dollarwise Plumbing & Heating", sendCustomerConfirmation: false },
      fields: [
        { name: "name", label: "Name", type: "text", required: true },
        { name: "phone", label: "Phone", type: "tel", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "serviceCategory", label: "Service Category", type: "select", required: true, options: ["Plumbing & Repairs", "Heating & Furnaces", "Drain & Sewer Cleaning", "Water Heaters & Installations", "Other"] },
        { name: "problemDescription", label: "Brief Description", type: "textarea", required: false },
        { name: "photo", label: "Photo of the Issue", type: "file", required: false, accept: "image/*" }
      ],
      successMessage: "Your service inquiry has been received. We'll be in touch.",
      errorMessage: "Unable to send your inquiry. Please call 780-444-1166."
    }
  }
};

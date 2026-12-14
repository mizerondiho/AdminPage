const SITE = {
  site: {
    id: "core-auto-repair",
    name: "Core Auto Repair",
    businessType: "automotive"
  },
  business: {
    name: "Core Auto Repair",
    phone: "780-860-0919",
    address: {
      street: "12843 58 St NW",
      city: "Edmonton",
      province: "AB",
      postalCode: "T5A 4X1",
      country: "Canada"
    },
    mapUrl: "https://www.google.com/maps/place/Core+Auto+Repair/",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=12843+58+St+NW,+Edmonton,+AB+T5A+4X1",
    email: null,
    hoursStatus: "Business hours must be confirmed before publishing."
  },
  logoImage: "",
  mapEmbedUrl: "https://www.google.com/maps?q=12843+58+St+NW,+Edmonton,+AB+T5A+4X1&z=15&output=embed",
  design: {
    theme: "industrial-professional",
    colorScheme: {
      primary: "#243D59",
      primaryDeep: "#172B40",
      secondary: "#F2D9A0",
      background: "#F4F5F6",
      surface: "#FFFFFF",
      text: "#202832",
      muted: "#687480",
      mechanical: "#DCE8F0"
    }
  },
  fonts: {
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap"
  },
  navigation: [
    { label: "Home", destination: "#home" },
    { label: "Services", destination: "#services" },
    { label: "About", destination: "#about" },
    { label: "Contact", destination: "#contact" }
  ],
  hero: {
    eyebrow: "Independent automotive service",
    heading: "Reliable Auto Repair. Straightforward Service.",
    description: "Keeping your vehicle running with dependable automotive repair, maintenance and diagnostics.",
    image: "images/workshop-hero.jpg",
    primaryButton: { label: "Request a Service", destination: "#service-inquiry" },
    secondaryButton: { label: "Call 780-860-0919", destination: "tel:+17808600919" }
  },
  trustFeatures: [
    { title: "Honest Recommendations", description: "Clear explanations of what your vehicle needs." },
    { title: "Fair, Straightforward Pricing", description: "A focus on reasonable pricing and transparency." },
    { title: "Dependable Workmanship", description: "Attention to the actual problem and getting vehicles back on the road." }
  ],
  services: [
    { title: "General Automotive Repair", description: "General mechanical repair and service for the road ahead.", image: "images/general-repair.jpg" },
    { title: "Vehicle Maintenance", description: "Routine maintenance to help keep your vehicle in dependable condition.", image: "images/maintenance.jpg" },
    { title: "Diagnostics and Troubleshooting", description: "Help identifying vehicle problems and understanding what needs attention.", image: "images/diagnostics.jpg" },
    { title: "Mechanical Repairs", description: "Mechanical repair and vehicle servicing based on the issue found.", image: "images/workshop.jpg" },
    { title: "Work Vehicle Maintenance", description: "Maintenance inquiries for vehicles used for work. Contact us to discuss your needs.", image: "images/workshop-hero.jpg" }
  ],
  about: {
    eyebrow: "Inside the workshop",
    heading: "Getting to the Root of the Problem.",
    description: "Automotive problems aren't always straightforward. We believe in understanding what's happening with your vehicle and explaining the work that needs to be done.",
    image: "images/workshop.jpg"
  },
  forms: {
    serviceInquiry: {
      enabled: true,
      title: "What's Going on With Your Vehicle?",
      description: "Tell us a little about your vehicle and what you're experiencing. Send us a service inquiry and we'll get back to you.",
      submitLabel: "Send Service Inquiry",
      submission: {
        method: "POST",
        endpoint: "/api/forms/submit",
        recipientEnv: "CORE_AUTO_REPAIR_EMAIL",
        emailSubject: "New Service Inquiry - Core Auto Repair",
        sendCustomerConfirmation: false
      },
      fields: [
        { name: "customerName", label: "Customer Name", type: "text", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "vehicleYear", label: "Vehicle Year", type: "text", required: true },
        { name: "vehicleMake", label: "Vehicle Make", type: "text", required: true },
        { name: "vehicleModel", label: "Vehicle Model", type: "text", required: true },
        { name: "serviceCategory", label: "Service Category", type: "select", required: true, options: ["General Repair", "Vehicle Maintenance", "Diagnostics", "Mechanical Repair", "Work Vehicle Maintenance", "Other"] },
        { name: "problemDescription", label: "Description of Problem", type: "textarea", required: true },
        { name: "preferredContact", label: "Preferred Contact Method", type: "select", required: true, options: ["Phone", "Email"] },
        { name: "preferredDate", label: "Preferred Appointment Date", type: "date", required: false },
        { name: "additionalNotes", label: "Additional Notes", type: "textarea", required: false },
        { name: "issueImage", label: "Photo of the Issue", type: "file", required: false, accept: "image/*" }
      ],
      successMessage: "Your service inquiry has been received. We'll be in touch.",
      errorMessage: "Unable to send your inquiry. Please call 780-860-0919."
    }
  }
};

const SITE = {
  site: {
    id: "wild-rose-spa",
    name: "Wild Rose Spa Body Rub Massage",
    businessType: "spa"
  },
  business: {
    name: "Wild Rose Spa Body Rub Massage",
    phone: "780-716-8882",
    address: {
      street: null,
      city: "Edmonton",
      province: "AB",
      postalCode: null,
      country: "Canada"
    },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Wild+Rose+Spa+Body+Rub+Massage+Edmonton",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Wild+Rose+Spa+Body+Rub+Massage+Edmonton",
    hoursStatus: "Please call to ask about current availability."
  },
  mapEmbedUrl: "https://www.google.com/maps?q=Wild+Rose+Spa+Body+Rub+Massage+Edmonton&z=13&output=embed",
  navigation: [
    { label: "Home", destination: "#home" },
    { label: "Experience", destination: "#experience" },
    { label: "About", destination: "#about" },
    { label: "Contact", destination: "#contact" }
  ],
  design: {
    theme: "quiet-luxury",
    colorScheme: {
      primary: "#562332",
      primaryDeep: "#361822",
      rose: "#B98A96",
      champagne: "#D9C7A3",
      ivory: "#F7F2E9",
      surface: "#FFFCF7",
      text: "#30282A",
      muted: "#756A6D"
    }
  },
  fonts: {
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500;600;700&display=swap"
  },
  hero: {
    eyebrow: "Private spa experience",
    heading: "A Moment to Unwind.",
    description: "Step away from the everyday and enjoy a relaxing, comfortable spa experience.",
    image: "images/hero-spa.jpg",
    primaryButton: { label: "Contact Us", destination: "#contact" },
    secondaryButton: { label: "Call to Inquire", destination: "tel:+17807168882" }
  },
  experience: {
    eyebrow: "The experience",
    heading: "Quiet, comfortable and thoughtfully cared for.",
    description: "Massage services are available by inquiry. Contact the spa to discuss current options and find the experience that feels right for you.",
    image: "images/massage.jpg",
    features: [
      { title: "A Private Setting", text: "A calm, welcoming environment focused on comfort and discretion." },
      { title: "Relaxed Atmosphere", text: "Time set aside to step away from the everyday." },
      { title: "Personal Inquiry", text: "Ask about current massage options before arranging your visit." }
    ]
  },
  about: {
    eyebrow: "About Wild Rose Spa",
    heading: "Welcoming, private and relaxing.",
    paragraphs: [
      "Wild Rose Spa Body Rub Massage offers a comfortable environment for Edmonton guests seeking a quiet spa experience.",
      "Privacy, cleanliness and a welcoming atmosphere guide each visit."
    ],
    image: "images/spa-interior.jpg"
  },
  forms: {
    inquiry: {
      enabled: true,
      title: "Make an Inquiry",
      description: "Tell us how to reach you and we'll be glad to help.",
      submitLabel: "Send Inquiry",
      submission: {
        method: "POST",
        endpoint: "/api/forms/submit",
        recipientEnv: "WILD_ROSE_SPA_EMAIL",
        emailSubject: "New Spa Inquiry - Wild Rose Spa",
        sendCustomerConfirmation: false
      },
      fields: [
        { name: "name", label: "Name", type: "text", required: true },
        { name: "phone", label: "Phone Number", type: "tel", required: true },
        { name: "email", label: "Email Address", type: "email", required: false },
        { name: "preferredDate", label: "Preferred Appointment Date", type: "date", required: false },
        { name: "message", label: "Message", type: "textarea", required: false }
      ],
      successMessage: "Thank you. Your inquiry has been received.",
      errorMessage: "Unable to send your inquiry. Please call 780-716-8882."
    }
  }
};

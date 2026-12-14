const SITE = {
  name: "Marquis Hair Studio & Barbering UniSex",
  tagline: "Good Hair. Good Style. Your Way.",
  phone: "780-478-1322",
  phoneHref: "tel:+17804781322",
  address: ["Unit 253, Londonderry Mall", "1 Londonderry Mall NW", "Edmonton, AB T5C 3C8"],
  maps: "https://www.google.com/maps/place/Marquis+Hair+Studio+%26+Barbering+UniSex/",
  mapEmbed: "https://www.google.com/maps?q=53.602656,-113.444999&z=16&output=embed",
  hours: [
    { days: "Monday", time: "10:00 AM – 8:00 PM" },
    { days: "Tuesday", time: "10:00 AM – 8:00 PM" },
    { days: "Wednesday", time: "10:00 AM – 8:00 PM" },
    { days: "Thursday", time: "10:00 AM – 8:00 PM" },
    { days: "Friday", time: "10:00 AM – 8:00 PM" },
    { days: "Saturday", time: "9:30 AM – 6:00 PM" },
    { days: "Sunday", time: "12:00 PM – 5:00 PM" }
  ],
  hero: {
    image: "images/hero-salon.jpg",
    eyebrow: "Hair Studio & Barbering · Edmonton",
    heading: ["GOOD HAIR.", "GOOD STYLE.", "YOUR WAY."],
    copy: "Whether you're looking for a fresh haircut, a clean barbered finish, or a new hairstyle, Marquis brings hair services together for everyone."
  },
  about: {
    eyebrow: "About Marquis",
    title: "Your Local Hair Studio",
    copy: "Marquis Hair Studio & Barbering UniSex brings salon hairstyling and barbering together in one convenient location. Whether you're maintaining your usual look or thinking about a change, the goal is simple: help you find a style that feels right for you.",
    supporting: "Located inside Londonderry Mall in Edmonton.",
    image: "images/salon-interior.jpg"
  },
  services: [
    { title: "Barbering", copy: "Clean, well-finished cuts and grooming for a look that suits you.", image: "images/barbering.jpg" },
    { title: "Haircuts & Styling", copy: "Refresh your current style or explore a different look with professional hairstyling.", image: "images/hairstyling.jpg" },
    { title: "Colour & Highlights", copy: "Add dimension and personality with professional hair colour and highlighting services.", image: "images/hair-colouring.jpg" }
  ],
  enquiryEnabled: false,
  enquiryRecipient: "",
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
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Barbering", "Haircuts & Styling", "Colour & Highlights"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "text", required: false, placeholder: "Example: 2 PM" },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false }
      ]
    }
  }
};

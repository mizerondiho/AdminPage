const SITE = {
  name: "Eastside Barbershop",
  tagline: "Good Cuts. Good People. Eastside.",
  logoImage: "",
  theme: {
    primary:"#233B32", primaryDark:"#172A23", primaryDeep:"#30483D",
    primaryBright:"#69745B", secondary:"#C87545", background:"#F5F1E8",
    surface:"#FFFFFF", text:"#292B28", muted:"#77766F",
    activePalette:"Eastside Evergreen",
    palettes:[
      {name:"Eastside Evergreen",primary:"#233B32",primaryDark:"#172A23",primaryDeep:"#30483D",primaryBright:"#69745B",secondary:"#C87545",background:"#F5F1E8",surface:"#FFFFFF",text:"#292B28",muted:"#77766F"},
      {name:"Classic Neutral",primary:"#292B28",primaryDark:"#171816",primaryDeep:"#41443F",primaryBright:"#77766F",secondary:"#B58B62",background:"#F3F0E9",surface:"#FFFFFF",text:"#292B28",muted:"#77766F"},
      {name:"Deep Navy",primary:"#273B4A",primaryDark:"#172733",primaryDeep:"#344F60",primaryBright:"#657D8C",secondary:"#C87545",background:"#F4F1EA",surface:"#FFFFFF",text:"#252B30",muted:"#737B80"}
    ]
  },
  fonts:{
    heading:"Oswald", body:"DM Sans",
    googleFontsUrl:"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap"
  },
  phone:"587-524-3278",
  address:["5019 118 Ave NW","Edmonton, Alberta, Canada"],
  hours:[
    {days:"Monday",time:"Call to confirm"},
    {days:"Tuesday – Sunday",time:"Call to confirm"}
  ],
  links:{
    skipTheDishes:"",
    doorDash:"",
    maps:"https://www.google.com/maps/place/Eastside+Barbershop/"
  },
  mapEmbedUrl:"https://www.google.com/maps?q=53.5700706,-113.4190201&z=16&output=embed",
  hero:{
    eyebrow:"Your Neighbourhood Barbershop",
    line1:"Good Cuts.",
    line2:"Good People. Eastside.",
    text:"Straightforward barbering, clean fades, and friendly service. Stop by Eastside Barbershop on 118 Avenue.",
    image:"images/hero-image.jpg"
  },
  offers:{
    eyebrow:"The Barber Chair",
    title:"A Good Cut Never Goes Out of Style.",
    subtitle:"From a regular cleanup to a fresh fade, get a haircut that works for you.",
    items:[
      {icon:"1",title:"Haircuts",text:"Clean, well-finished haircuts for everyday style.",image:"images/haircut.jpg"},
      {icon:"2",title:"Fades",text:"Sharp fades and smooth transitions.",image:"images/fade.jpg"},
      {icon:"3",title:"Beard Grooming",text:"Keep things neat with a clean beard trim.",image:"images/beard-trim.jpg"},
      {icon:"4",title:"Kids' Cuts",text:"Haircuts for the younger members of the family.",image:"images/kids-haircut.jpg"}
    ]
  },
  about:{
    eyebrow:"About Eastside",
    title:"A Local Shop. A Good Cut.",
    paragraphs:[
      "Eastside Barbershop is a neighbourhood barber shop on 118 Avenue in Edmonton. It's about getting a good haircut, feeling comfortable in the chair, and leaving with a look you're happy with.",
      "Whether it's your regular cut or a fresh change, come by and see us."
    ],
    image:"images/shop-interior.jpg"
  },
  brand:{wordmark:"EASTSIDE",descriptor:"BARBERSHOP",concept:"The Eastside Standard"},
  features:[
    {title:"Friendly Service",text:"A comfortable, approachable barbershop experience."},
    {title:"Good Value",text:"Straightforward barbering without unnecessary extras."},
    {title:"For the Family",text:"A neighbourhood option for adults and younger customers."}
  ],
  gallery:[
    {image:"images/barber-client.jpg",alt:"Barber working with a customer"},
    {image:"images/fade.jpg",alt:"Close-up of a fade haircut"}
  ],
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
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Haircuts", "Fades", "Beard Grooming", "Kids' Cuts"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "text", required: false, placeholder: "Example: 2 PM" },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false }
      ]
    }
  }
};

if (typeof document !== "undefined" && SITE.theme) {
  const theme = SITE.theme;
  const root = document.documentElement;
  root.style.setProperty("--red-900", theme.primaryDark);
  root.style.setProperty("--red-800", theme.primaryDeep);
  root.style.setProperty("--red-700", theme.primary);
  root.style.setProperty("--red-600", theme.primaryBright);
  root.style.setProperty("--yellow", theme.secondary);
  root.style.setProperty("--cream", theme.background);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--ink", theme.text);
  root.style.setProperty("--muted", theme.muted);
}

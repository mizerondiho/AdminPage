const SITE = {
  name: "Saidi Barber",
  tagline: "Good Hair. Sharp Finish. Real Barbering.",
  logoImage: "",
  theme: {
    primary:"#172B38", primaryDark:"#101D27", primaryDeep:"#344C5A", primaryBright:"#526D7A",
    secondary:"#B96F48", background:"#E9DDC9", surface:"#F8F6F1", text:"#242725", muted:"#777C7D",
    activePalette:"Saidi Ink",
    palettes:[
      {name:"Saidi Ink",primary:"#172B38",primaryDark:"#101D27",primaryDeep:"#344C5A",primaryBright:"#526D7A",secondary:"#B96F48",background:"#E9DDC9",surface:"#F8F6F1",text:"#242725",muted:"#777C7D"},
      {name:"Warm Earth",primary:"#49352D",primaryDark:"#2E211D",primaryDeep:"#654A3C",primaryBright:"#88644D",secondary:"#C17A4F",background:"#F1E6D8",surface:"#FFFFFF",text:"#29231F",muted:"#80736A"},
      {name:"Forest",primary:"#263D32",primaryDark:"#172A21",primaryDeep:"#3D5849",primaryBright:"#687E69",secondary:"#B9875A",background:"#F0EEE5",surface:"#FFFFFF",text:"#242824",muted:"#777B72"}
    ]
  },
  fonts:{
    heading:"Oswald",
    body:"DM Sans",
    googleFontsUrl:"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap"
  },
  phone:"780-757-3460",
  address:["8254 118 Ave NW","Edmonton, Alberta, Canada"],
  hours:[
    {days:"Monday",time:"10:00 AM – 8:00 PM"},
    {days:"Tuesday",time:"10:00 AM – 8:00 PM"},
    {days:"Wednesday",time:"10:00 AM – 8:00 PM"},
    {days:"Thursday",time:"9:00 AM – 9:00 PM"},
    {days:"Friday",time:"9:00 AM – 9:00 PM"},
    {days:"Saturday",time:"9:00 AM – 9:00 PM"},
    {days:"Sunday",time:"11:00 AM – 6:00 PM"}
  ],
  links:{skipTheDishes:"",doorDash:"",maps:"https://www.google.com/maps/place/Saidi+Barber/"},
  mapEmbedUrl:"https://www.google.com/maps?q=53.5704963,-113.4687002&z=16&output=embed",
  hero:{
    eyebrow:"Edmonton · Saidi Barber",
    line1:"Good Hair.",
    line2:"Sharp Finish.",
    text:"From clean fades and fresh haircuts to beard grooming, Saidi Barber brings skill and a welcoming atmosphere to every visit.",
    image:"images/hero-image.jpg"
  },
  offers:{
    eyebrow:"The Barber's Chair",
    title:"The Details Make the Cut.",
    subtitle:"Whether it's a fresh haircut, a sharp fade, or a clean beard finish, find the barbering service you need.",
    items:[
      {icon:"01",title:"Men's Haircuts",text:"Get a clean, well-finished haircut suited to your style.",image:"images/hero-image.jpg"},
      {icon:"02",title:"Fades & Line-ups",text:"Detailed blending and clean finishing for a sharp look.",image:"images/fade.jpg"},
      {icon:"03",title:"Beard Grooming",text:"Keep your beard shaped, tidy, and looking its best.",image:"images/beard-grooming.jpg"},
      {icon:"04",title:"Shaves",text:"Traditional grooming with a clean, finished result.",image:"images/textured-hair.jpg"}
    ]
  },
  about:{
    eyebrow:"More Than a Haircut",
    title:"A Place to Feel at Home.",
    paragraphs:[
      "A good barbershop is about more than the finished haircut. It's about the people, the atmosphere, and the feeling of coming somewhere familiar. Saidi Barber brings barbering skill and a welcoming neighbourhood atmosphere together.",
      "Whether you're coming in for your regular cut or trying a new style, the focus is on making every visit a good one."
    ],
    image:"images/barber-client.jpg"
  },
  brand:{wordmark:"SAIDI",descriptor:"BARBER",concept:"The Art of a Good Cut"},
  features:[
    {title:"Barbering Skill",text:"Attention to detail from the initial cut to the final finish."},
    {title:"Community",text:"A welcoming neighbourhood barbershop atmosphere."},
    {title:"Grooming",text:"Haircuts and traditional grooming services."}
  ],
  gallery:[
    {image:"images/fade.jpg",alt:"Close-up of a barber performing a fade"},
    {image:"images/textured-hair.jpg",alt:"Barber working on textured hair"},
    {image:"images/beard-grooming.jpg",alt:"Barber shaping a beard"}
  ],
  cta:{title:"Ready for Your Next Cut?",text:"Come by Saidi Barber on 118 Avenue NW or give the shop a call.",buttonText:"Call the Shop"}
  ,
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
        { name: "service", label: "Requested Service", type: "select", required: true, options: ["Men's Haircuts", "Fades & Line-ups", "Beard Grooming", "Shaves"] },
        { name: "preferredDate", label: "Preferred Date", type: "date", required: false },
        { name: "preferredTime", label: "Preferred Time", type: "text", required: false, placeholder: "Example: 2 PM" },
        { name: "notes", label: "Additional Notes", type: "textarea", required: false }
      ]
    }
  }
};

if(typeof document!=="undefined"&&SITE.theme){
  const theme=SITE.theme,root=document.documentElement;
  root.style.setProperty("--red-900",theme.primaryDark);
  root.style.setProperty("--red-800",theme.primaryDeep);
  root.style.setProperty("--red-700",theme.primary);
  root.style.setProperty("--red-600",theme.primaryBright);
  root.style.setProperty("--yellow",theme.secondary);
  root.style.setProperty("--cream",theme.background);
  root.style.setProperty("--surface",theme.surface);
  root.style.setProperty("--ink",theme.text);
  root.style.setProperty("--muted",theme.muted);
}

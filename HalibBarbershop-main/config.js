const SITE={
 name:"HALIB BARBERSHOP & SUPPLIES.LTD",
 tagline:"Hair. Craft. Every Detail.",
 logoImage:"",
 theme:{
  primary:"#352536",primaryDark:"#241B26",primaryDeep:"#493749",primaryBright:"#634C60",
  secondary:"#B39463",background:"#EDE5DA",surface:"#FAF9F6",text:"#282629",muted:"#79747A",
  activePalette:"HALIB Plum",
  palettes:[
   {name:"HALIB Plum",primary:"#352536",primaryDark:"#241B26",primaryDeep:"#493749",primaryBright:"#634C60",secondary:"#B39463",background:"#EDE5DA",surface:"#FAF9F6",text:"#282629",muted:"#79747A"},
   {name:"Warm Neutral",primary:"#453C35",primaryDark:"#29231F",primaryDeep:"#5D5147",primaryBright:"#817264",secondary:"#B68D5B",background:"#F1E9DC",surface:"#FFFFFF",text:"#292725",muted:"#77716B"},
   {name:"Deep Forest",primary:"#263B32",primaryDark:"#172720",primaryDeep:"#3B5548",primaryBright:"#647C6B",secondary:"#B39463",background:"#F0EDE5",surface:"#FFFFFF",text:"#272B27",muted:"#777D75"}
  ]
 },
 fonts:{
  heading:"Manrope",body:"DM Sans",
  googleFontsUrl:"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
 },
 phone:"780-680-6488",
 address:["8247 118 Ave NW","Edmonton, Alberta T5B 2Z1"],
 hours:[
  {days:"Monday",time:"9:00 AM – 8:00 PM"},
  {days:"Tuesday",time:"9:00 AM – 8:00 PM"},
  {days:"Wednesday",time:"9:00 AM – 8:00 PM"},
  {days:"Thursday",time:"9:00 AM – 9:00 PM"},
  {days:"Friday",time:"9:00 AM – 9:00 PM"},
  {days:"Saturday",time:"9:00 AM – 9:00 PM"},
  {days:"Sunday",time:"10:00 AM – 6:00 PM"}
 ],
 links:{skipTheDishes:"",doorDash:"",maps:"https://www.google.com/maps/place/HALIB+BARBERSHOP+%26+SUPPLIES.LTD/"},
 mapEmbedUrl:"https://www.google.com/maps?q=53.5702305,-113.4685456&z=16&output=embed",
 hero:{eyebrow:"Barbershop · Hair Services · Supplies",line1:"Hair. Craft.",line2:"Every Detail.",text:"Professional hair services and grooming essentials, all in one neighbourhood destination. Visit HALIB on 118 Avenue in Edmonton.",image:"images/hero-image.jpg"},
 offers:{eyebrow:"What We Do",title:"Professional Hair Services",subtitle:"From barbering and styling to colouring and braiding, explore the services available at HALIB.",items:[
  {icon:"01",title:"Barbering",text:"Professional haircuts and grooming.",image:"images/barbering.jpg"},
  {icon:"02",title:"Hair Colouring",text:"Colour services for a refreshed look.",image:"images/hair-colouring.jpg"},
  {icon:"03",title:"Hair Braiding",text:"Braiding services and styling.",image:"images/hair-braiding.jpg"},
  {icon:"04",title:"Curly Hair",text:"Hair services for curly textures.",image:"images/curly-hair.jpg"}
 ]},
 about:{eyebrow:"About HALIB",title:"Hair Services. Professional Know-How.",paragraphs:["HALIB Barbershop & Supplies is an Edmonton hair-services and barbering business located on 118 Avenue NW. Bringing professional hair services and supplies together, HALIB offers a convenient local destination for people looking after their hair and grooming needs."],image:"images/shop-interior.jpg"},
 brand:{wordmark:"HALIB",descriptor:"BARBERSHOP & SUPPLIES",concept:"The Craft of Hair"},
 serviceCategories:[
  {title:"Barbering",description:"Professional haircuts and grooming.",image:"images/barbering.jpg"},
  {title:"Hair Colouring",description:"Colour services for a refreshed look.",image:"images/hair-colouring.jpg"},
  {title:"Hair Braiding",description:"Braiding services and styling.",image:"images/hair-braiding.jpg"},
  {title:"Curly Hair",description:"Hair services for curly textures.",image:"images/curly-hair.jpg"}
 ],
 supplies:{eyebrow:"The Tools of the Trade",title:"More Than a Barbershop.",description:"HALIB brings hair services and grooming supplies together at one Edmonton location.",image:"images/hair-supplies.jpg",buttonText:"Call to Ask About Supplies"},
 cta:{title:"Visit HALIB.",text:"Looking for a hair service or have a question about supplies? Get in touch with HALIB.",buttonText:"Call HALIB"},
 forms:{
  booking:{
   enabled:true,provider:"formspree",endpoint:"",submitLabel:"Request Appointment",
   successMessage:"Appointment request submitted.",
   fields:[
    {name:"name",label:"Full Name",type:"text",required:true},
    {name:"phone",label:"Phone Number",type:"tel",required:true},
    {name:"email",label:"Email",type:"email",required:false},
    {name:"service",label:"Requested Service",type:"select",required:true,options:["Barbering","Hair Colouring","Hair Braiding","Curly Hair"]},
    {name:"preferredDate",label:"Preferred Date",type:"date",required:false},
    {name:"preferredTime",label:"Preferred Time",type:"text",required:false,placeholder:"Example: 2 PM"},
    {name:"notes",label:"Additional Notes",type:"textarea",required:false}
   ]
  }
 }
};

if(typeof document!=="undefined"&&SITE.theme){
 const t=SITE.theme,r=document.documentElement;
 r.style.setProperty("--red-900",t.primaryDark);r.style.setProperty("--red-800",t.primaryDeep);
 r.style.setProperty("--red-700",t.primary);r.style.setProperty("--red-600",t.primaryBright);
 r.style.setProperty("--yellow",t.secondary);r.style.setProperty("--cream",t.background);
 r.style.setProperty("--surface",t.surface);r.style.setProperty("--ink",t.text);r.style.setProperty("--muted",t.muted);
}

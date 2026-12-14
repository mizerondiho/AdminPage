/* =====================================================================
   config.js  -  ALL editable content for the website lives here.
   Change text, links, hours and image paths below. No other file needs
   to be touched for everyday updates.

   Images: put files in the /images folder and set the path, e.g.
   image: "images/hero.jpg". Leave "" to show an empty placeholder box.
   ===================================================================== */
const SITE = {
  name: "Sunshine Food Store",
  tagline: "Fried chicken, spuds and everyday essentials",
  logoImage: "images/icon.jpg",                                   // e.g. "images/logo.png"

  phone: "(780)456-8946",                         // TODO: real phone number
  address: ["144 Ave NW", "Edmonton, Alberta  T5C 2R4"], // TODO: finish the address

  hours: [                                         // TODO: real opening hours
    { days: "Monday – Friday", time: "7:30 AM – 10:00 PM" },
    { days: "Saturday",        time: "8:00 AM – 10:00 PM" },
    { days: "Sunday",          time: "8:00 AM – 10:00 PM" },
  ],

  links: {
    skipTheDishes: "https://www.skipthedishes.com/sunshine-food-store-144-ave-nw",
    doorDash: "",                                  // paste a DoorDash URL to show its button
    maps: "https://maps.app.goo.gl/JxXvzU3988vcKtL66",                                      // optional: exact Google Maps share link
  },
  // Optional: Google Maps "Embed a map" URL (the src="..." of the iframe code).
  // Leave "" to show an empty map box.
  mapEmbedUrl: "https://www.google.com/maps?q=53.6063261,-113.4517596&z=17&output=embed",

  hero: {
    eyebrow: "Your local convenience store",
    line1: "Fresh Chicken.",
    line2: "Everyday Essentials.",
    text: "Crispy fried chicken, golden spuds and all the household and convenience items you need, right in your neighbourhood.",
    image: "images/hero-image.jpg",                                     // chef + chicken photo, e.g. "images/hero.jpg"
  },

  offers: {
    eyebrow: "What we offer",
    title: "More Than Just Chicken",
    subtitle: "Great food and everyday essentials, all in one convenient stop.",
    items: [
      { icon: "🍗", title: "Fried Chicken",        text: "Crispy, flavourful and freshly prepared throughout the day.", image: "images/friedChicken.jpg" },
      { icon: "🥔", title: "Spuds",                text: "Golden, seasoned potato wedges, hot and delicious.",          image: "images/spuds.png" },
      { icon: "🧼", title: "Household Essentials", text: "Dish soap, cleaning supplies and everyday home necessities.", image: "images/households.png" },
      { icon: "🛒", title: "Convenience Items",    text: "Snacks, drinks and a variety of everyday essentials.",        image: "images/convenienceStore.png" },
    ],
  },

  about: {
    eyebrow: "About our store",
    title: "Your Neighbourhood One-Stop Shop",
    paragraphs: [
      "Sunshine Food Store is a local convenience store that brings together great food and everyday essentials. Our kitchen fries chicken and seasoned spuds fresh, so you can grab a hot meal on your way home.",
      "Run out of dish soap or need a quick snack and a cold drink? We stock household supplies, groceries and grab-and-go items too. Whether you stop in for dinner or just the one thing you forgot, we are here to serve our community with quality, convenience and friendly service.",
    ],
    image: "images/hero-image.jpg",                                     // store interior photo
  },
};

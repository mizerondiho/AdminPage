(function () {
  "use strict";

  if (typeof SITE === "undefined") return;

  function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text || "";
  }

  function setImage(id, src, alt) {
    const slot = document.getElementById(id);
    if (!slot || !src) return;
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt || "";
    image.loading = id === "hero-image" ? "eager" : "lazy";
    slot.replaceChildren(image);
  }

  function setAddress(id, lines) {
    const element = document.getElementById(id);
    if (!element) return;
    element.replaceChildren();
    (lines || []).forEach((line, index) => {
      if (index) element.appendChild(document.createElement("br"));
      element.appendChild(document.createTextNode(line));
    });
  }

  if (SITE.theme) {
    const root = document.documentElement;
    root.style.setProperty("--navy", SITE.theme.primary || "#172C40");
    root.style.setProperty("--dark-navy", SITE.theme.primaryDark || "#102131");
    root.style.setProperty("--cream", SITE.theme.background || "#F5F0E7");
    root.style.setProperty("--copper", SITE.theme.secondary || "#C77B4A");
    root.style.setProperty("--white", SITE.theme.surface || "#FFFFFF");
    root.style.setProperty("--muted", SITE.theme.muted || "#777E83");
  }

  if (SITE.fonts && document.getElementById("google-fonts")) {
    document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl || "";
  }

  document.title = SITE.name + " | Barber Shop in Edmonton";
  setText("brand-name", SITE.name ? SITE.name.toUpperCase() : "Crew Cuts");
  setText("brand-tag", "BARBER SHOP");
  setText("hero-eyebrow", SITE.hero && SITE.hero.eyebrow);
  setText("hero-line1", SITE.hero && SITE.hero.line1);
  setText("hero-line2", SITE.hero && SITE.hero.line2);
  setText("hero-text", SITE.hero && SITE.hero.text);
  setText("offers-eyebrow", SITE.offers && SITE.offers.eyebrow);
  setText("offers-title", SITE.offers && SITE.offers.title);
  setText("about-title", SITE.about && SITE.about.title);
  setText("footer-tagline", SITE.tagline);

  setImage("hero-image", SITE.hero && SITE.hero.image, "Barber at work");
  setImage("about-image", SITE.about && SITE.about.image, "Inside a barbershop");

  const phoneText = SITE.phone || "";
  const phoneDigits = phoneText.replace(/\D/g, "");
  const tel = "tel:+1" + phoneDigits.replace(/^1/, "");
  setText("header-phone", phoneText);
  setText("location-phone", phoneText);
  setText("footer-phone", phoneText);
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.href = tel;
  });

  const directions = SITE.links && (SITE.links.directions || SITE.links.maps)
    ? (SITE.links.directions || SITE.links.maps)
    : "";
  document.querySelectorAll("[data-maps]").forEach(link => {
    link.href = directions;
  });

  const grid = document.getElementById("offer-grid");
  if (grid) {
    grid.replaceChildren();
    const offers = (SITE.offers && SITE.offers.items) || [];
    offers.slice(0, 4).forEach((offer, index) => {
      const card = document.createElement("article");
      card.className = "service-card";

      const imageWrap = document.createElement("div");
      imageWrap.className = "service-card-image";
      if (offer.image) {
        const image = document.createElement("img");
        image.src = offer.image;
        image.alt = offer.title || "Crew Cuts service";
        image.loading = "lazy";
        imageWrap.appendChild(image);
      }

      const body = document.createElement("div");
      body.className = "service-card-body";
      const heading = document.createElement("h3");
      heading.textContent = offer.title || "";
      const copy = document.createElement("p");
      copy.textContent = offer.text || "";
      body.append(heading, copy);
      card.append(imageWrap, body);
      grid.appendChild(card);
    });
  }

  const aboutText = document.getElementById("about-text");
  if (aboutText) {
    aboutText.replaceChildren();
    (SITE.about && SITE.about.paragraphs || []).forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      aboutText.appendChild(paragraph);
    });
  }
  setText("walk-in-note", "Walk-ins: subject to confirmation with the shop.");

  setAddress("address", SITE.address);
  setAddress("footer-address", SITE.address ? SITE.address.slice(0, 2) : []);

  const hoursList = document.getElementById("hours-list");
  if (hoursList) {
    hoursList.replaceChildren();
    (SITE.hours || []).forEach(item => {
      const row = document.createElement("li");
      const days = document.createElement("span");
      const time = document.createElement("span");
      days.textContent = item.days;
      time.textContent = item.time;
      row.append(days, time);
      hoursList.appendChild(row);
    });
  }

  const mapSlot = document.getElementById("map-slot");
  if (mapSlot && SITE.mapEmbedUrl) {
    const map = document.createElement("iframe");
    map.src = SITE.mapEmbedUrl;
    map.title = "Map of Crew Cuts";
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    mapSlot.appendChild(map);
  }

  setText("year", new Date().getFullYear());

  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("open");
      });
    });
  }
})();

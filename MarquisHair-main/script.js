(function () {
  const setText = (selector, text) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  };
  const setAddress = (selector) => {
    const element = document.querySelector(selector);
    if (!element) return;
    element.replaceChildren();
    SITE.address.forEach((line, index) => {
      if (index) element.append(document.createElement("br"));
      element.append(document.createTextNode(line));
    });
  };

  setText("#brand-name", SITE.name);
  setText("#footer-name", SITE.name);
  setText("#copyright-name", SITE.name);
  setText("#year", new Date().getFullYear());
  document.title = "Marquis Hair Studio & Barbering UniSex | Edmonton Hair Salon";

  const phone = SITE.phoneHref;
  document.querySelectorAll("[data-phone]").forEach((link) => {
    link.href = phone;
  });
  setText(".location-phone", SITE.phone);
  document.querySelectorAll("[data-maps]").forEach((link) => {
    link.href = SITE.maps;
  });

  setText("#hero-eyebrow", SITE.hero.eyebrow);
  const heroTitle = document.getElementById("hero-title");
  heroTitle.replaceChildren();
  SITE.hero.heading.forEach((line) => {
    const span = document.createElement("span");
    span.textContent = line;
    heroTitle.append(span);
  });
  setText("#hero-description", SITE.hero.copy);
  document.getElementById("hero-image").src = SITE.hero.image;

  setText("#about-title", SITE.about.title);
  setText("#about-copy", SITE.about.copy);
  setText("#about-location", SITE.about.supporting);
  document.getElementById("about-image").src = SITE.about.image;

  const grid = document.getElementById("service-grid");
  grid.replaceChildren();
  SITE.services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";
    const image = document.createElement("img");
    image.src = service.image;
    image.alt = `${service.title} at Marquis Hair Studio`;
    image.loading = "lazy";
    const body = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = service.title;
    const copy = document.createElement("p");
    copy.textContent = service.copy;
    const link = document.createElement("a");
    link.href = SITE.phoneHref;
    link.textContent = "Call to Enquire";
    body.append(title, copy, link);
    card.append(image, body);
    grid.append(card);
  });

  setAddress("#address");
  setAddress("#footer-address");
  const hours = document.getElementById("hours");
  hours.replaceChildren();
  SITE.hours.forEach((item) => {
    const row = document.createElement("p");
    const days = document.createElement("span");
    days.textContent = item.days;
    const time = document.createElement("strong");
    time.textContent = item.time;
    row.append(days, time);
    hours.append(row);
  });
  document.getElementById("map").src = SITE.mapEmbed;

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }));
})();

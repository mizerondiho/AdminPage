(function () {
  "use strict";
  if (typeof SITE === "undefined") return;

  function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text || "";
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
  function setImage(id, src, alt) {
    const slot = document.getElementById(id);
    if (!slot || !src) return;
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt || "";
    image.loading = id === "hero-image" ? "eager" : "lazy";
    slot.replaceChildren(image);
  }
  function escapeAttribute(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  const theme = SITE.theme || {};
  const root = document.documentElement;
  root.style.setProperty("--evergreen", theme.primary || "#28483B");
  root.style.setProperty("--sage", theme.primaryBright || "#A8B6A0");
  root.style.setProperty("--terracotta", theme.secondary || "#B96F52");
  root.style.setProperty("--ivory", theme.background || "#F5F0E7");
  root.style.setProperty("--white", theme.surface || "#FFFFFF");
  root.style.setProperty("--brown", theme.text || "#302C27");
  root.style.setProperty("--muted", theme.muted || "#77776F");

  if (SITE.fonts) document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl || "";

  document.title = "Maqxter Barbershop | Edmonton";
  setText("hero-eyebrow", SITE.hero && SITE.hero.eyebrow);
  setText("hero-heading", SITE.hero && SITE.hero.heading);
  setText("hero-text", SITE.hero && SITE.hero.text);
  setImage("hero-image", SITE.hero && SITE.hero.image, "Barber working with a customer");

  const phoneText = SITE.phone || "";
  const tel = "tel:+1" + phoneText.replace(/\D/g, "");
  setText("location-phone", phoneText);
  setText("footer-phone", phoneText);
  document.querySelectorAll('a[href^="tel:"]').forEach(link => { link.href = tel; });
  document.getElementById("directions").href = SITE.links && SITE.links.directions || SITE.links.maps;

  setText("services-eyebrow", SITE.offers && SITE.offers.eyebrow);
  setText("services-title", SITE.offers && SITE.offers.title);
  setText("services-subtitle", SITE.offers && SITE.offers.subtitle);
  const serviceList = document.getElementById("service-list");
  if (serviceList) {
    serviceList.replaceChildren();
    (SITE.offers && SITE.offers.items || []).forEach(service => {
      const card = document.createElement("article");
      card.className = "service-card " + (service.layout || "small");
      if (service.image) {
        const image = document.createElement("img");
        image.src = service.image;
        image.alt = service.title;
        image.loading = "lazy";
        card.appendChild(image);
      }
      const body = document.createElement("div");
      body.className = "service-card-body";
      const title = document.createElement("h3");
      title.textContent = service.title;
      const copy = document.createElement("p");
      copy.textContent = service.description;
      const book = document.createElement("button");
      book.type = "button";
      book.textContent = "Book this service";
      book.addEventListener("click", () => {
        const select = document.querySelector('[name="service"]');
        if (select) select.value = service.title;
        document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      });
      body.append(title, copy, book);
      card.appendChild(body);
      serviceList.appendChild(card);
    });
  }

  setText("about-eyebrow", SITE.about && SITE.about.eyebrow);
  setText("about-title", SITE.about && SITE.about.title);
  setImage("about-image", SITE.about && SITE.about.image, "Maqxter Barbershop");
  const aboutText = document.getElementById("about-text");
  if (aboutText) {
    aboutText.replaceChildren();
    (SITE.about && SITE.about.paragraphs || []).forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      aboutText.appendChild(paragraph);
    });
  }

  setText("why-eyebrow", "Why customers return");
  setText("why-title", "A familiar kind of service.");
  const whyList = document.getElementById("why-list");
  if (whyList) {
    whyList.replaceChildren();
    (SITE.why || []).forEach(item => {
      const row = document.createElement("article");
      row.className = "why-item";
      const number = document.createElement("span");
      number.className = "number";
      number.textContent = item.number;
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = item.title;
      const text = document.createElement("p");
      text.textContent = item.text;
      copy.append(title, text);
      row.append(number, copy);
      whyList.appendChild(row);
    });
  }

  setText("booking-eyebrow", SITE.booking && SITE.booking.eyebrow);
  setText("booking-title", SITE.booking && SITE.booking.title);
  setText("booking-description", SITE.booking && SITE.booking.description);
  setText("booking-note", SITE.booking && SITE.booking.note);

  const formConfig = SITE.forms && SITE.forms.booking;
  function renderField(field) {
    const id = "booking-" + field.name;
    const required = field.required ? "required" : "";
    const requiredText = field.required ? " (required)" : "";
    const prefill = formConfig.prefill && formConfig.prefill[field.name] != null ? formConfig.prefill[field.name] : "";
    let control = "";
    if (field.type === "textarea") {
      control = '<textarea id="' + id + '" name="' + escapeAttribute(field.name) + '" placeholder="' + escapeAttribute(field.placeholder || "") + '" ' + required + '>' + escapeAttribute(prefill) + '</textarea>';
    } else if (field.type === "select") {
      const options = (field.options || []).map(option => '<option value="' + escapeAttribute(option) + '">' + escapeAttribute(option) + '</option>').join("");
      control = '<select id="' + id + '" name="' + escapeAttribute(field.name) + '" ' + required + '><option value="">Please choose</option>' + options + '</select>';
    } else {
      control = '<input id="' + id + '" name="' + escapeAttribute(field.name) + '" type="' + escapeAttribute(field.type || "text") + '" value="' + escapeAttribute(prefill) + '" placeholder="' + escapeAttribute(field.placeholder || "") + '" ' + required + '>';
    }
    const full = field.type === "textarea" ? " full" : "";
    return '<div class="form-field' + full + '"><label for="' + id + '">' + escapeAttribute(field.label || field.name) + requiredText + '</label>' + control + '</div>';
  }

  const formWrap = document.getElementById("booking-form-wrap");
  if (formConfig && formConfig.enabled !== false && formWrap) {
    const fields = formConfig.fields || [];
    const honeypot = formConfig.spamProtection && formConfig.spamProtection.honeypot
      ? '<input class="honeypot" type="text" name="' + escapeAttribute(formConfig.spamProtection.honeypotField || "_gotcha") + '" tabindex="-1" autocomplete="off" aria-hidden="true">'
      : "";
    formWrap.innerHTML = '<form class="booking-form" action="' + escapeAttribute(formConfig.endpoint || "") + '" method="POST">' +
      fields.map(renderField).join("") + honeypot +
      '<button class="button" type="submit">' + escapeAttribute(formConfig.submitLabel || "Request Appointment") + '</button>' +
      '<p class="form-status" role="status" aria-live="polite"></p></form>';
    const form = formWrap.querySelector("form");
    const status = form.querySelector(".form-status");
    const submit = form.querySelector("button");
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      submit.disabled = true;
      submit.textContent = "Sending...";
      if (!formConfig.endpoint) {
        await new Promise(resolve => setTimeout(resolve, 500));
        form.reset();
        status.className = "form-status success";
        status.textContent = formConfig.successMessage || "Your appointment request was submitted.";
        submit.disabled = false;
        submit.textContent = formConfig.submitLabel || "Request Appointment";
        return;
      }
      try {
        const response = await fetch(formConfig.endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        status.className = "form-status success";
        status.textContent = formConfig.successMessage || "Your appointment request was submitted.";
      } catch (error) {
        status.className = "form-status";
        status.textContent = formConfig.errorMessage || "Your request could not be sent.";
      } finally {
        submit.disabled = false;
        submit.textContent = formConfig.submitLabel || "Request Appointment";
      }
    });
  }

  setAddress("location-address", SITE.address);
  setAddress("footer-address", SITE.address);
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
    map.title = "Map of " + SITE.name;
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    mapSlot.appendChild(map);
  }
  setText("year", new Date().getFullYear());

  const hero = document.querySelector(".hero");
  const booking = document.getElementById("booking");
  if (hero && booking) hero.appendChild(booking);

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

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
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  if (SITE.theme) {
    const root = document.documentElement;
    root.style.setProperty("--ink", SITE.theme.primary || "#171717");
    root.style.setProperty("--paper", SITE.theme.background || "#F1EFE9");
    root.style.setProperty("--concrete", SITE.theme.primaryBright || "#B9B8B2");
    root.style.setProperty("--red", SITE.theme.secondary || "#D83A2E");
    root.style.setProperty("--white", SITE.theme.surface || "#FFFFFF");
    root.style.setProperty("--muted", SITE.theme.muted || "#77776F");
  }

  if (SITE.fonts && document.getElementById("google-fonts")) {
    document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl || "";
  }

  document.title = "Zed's Barbershop | Edmonton";
  setText("hero-location", "Edmonton · North Side");

  const heroHeading = document.getElementById("hero-heading");
  if (heroHeading) {
    heroHeading.replaceChildren();
    const first = document.createElement("span");
    const second = document.createElement("span");
    first.textContent = "Cut clean.";
    second.textContent = "Leave sharp.";
    heroHeading.append(first, second);
  }
  setText("hero-text", SITE.hero && SITE.hero.text);
  setImage("hero-image", SITE.hero && SITE.hero.image, "Barber working on a haircut");

  const phoneText = SITE.phone || "";
  const phoneDigits = phoneText.replace(/\D/g, "");
  const tel = "tel:+1" + phoneDigits.replace(/^1/, "");
  setText("location-phone", phoneText);
  setText("footer-phone", phoneText);
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.href = tel;
  });

  const directions = SITE.links && (SITE.links.directions || SITE.links.maps)
    ? (SITE.links.directions || SITE.links.maps)
    : "";
  document.getElementById("directions").href = directions;

  setText("services-title", "The work");
  const serviceList = document.getElementById("service-list");
  if (serviceList) {
    serviceList.replaceChildren();
    (SITE.offers && SITE.offers.items || []).forEach((service, index) => {
      const entry = document.createElement("article");
      entry.className = "service-entry";

      const number = document.createElement("span");
      number.className = "service-number";
      number.textContent = String(index + 1).padStart(2, "0");

      const copy = document.createElement("div");
      copy.className = "service-copy";
      const title = document.createElement("h3");
      title.textContent = service.title;
      const description = document.createElement("p");
      description.textContent = service.description;
      copy.append(title, description);

      const imageWrap = document.createElement("div");
      imageWrap.className = "service-image";
      if (service.image) {
        const image = document.createElement("img");
        image.src = service.image;
        image.alt = service.title;
        image.loading = "lazy";
        imageWrap.appendChild(image);
      }

      const book = document.createElement("button");
      book.type = "button";
      book.textContent = "Book this service";
      book.addEventListener("click", () => {
        const select = document.querySelector('[name="service"]');
        if (select) select.value = service.title;
        document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      });

      entry.append(number, copy, imageWrap, book);
      serviceList.appendChild(entry);
    });
  }

  setText("about-title", SITE.about && SITE.about.title);
  setImage("about-image", SITE.about && SITE.about.image, "Zed's Barbershop interior");
  const aboutText = document.getElementById("about-text");
  if (aboutText) {
    aboutText.replaceChildren();
    (SITE.about && SITE.about.paragraphs || []).forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      aboutText.appendChild(paragraph);
    });
  }

  setText("booking-title", "Get in the chair.");
  setText("booking-description", SITE.booking && SITE.booking.description);
  setText("booking-note", SITE.booking && SITE.booking.note);

  const formConfig = SITE.forms && SITE.forms.booking;
  setText("booking-title", formConfig && formConfig.title);

  function renderField(field) {
    const id = "booking-" + field.name;
    const required = field.required ? "required" : "";
    const requiredText = field.required ? " (required)" : "";
    const prefill = formConfig.prefill && formConfig.prefill[field.name] != null
      ? formConfig.prefill[field.name]
      : "";
    let control = "";

    if (field.type === "textarea") {
      control = '<textarea id="' + id + '" name="' + escapeAttribute(field.name) + '" placeholder="' + escapeAttribute(field.placeholder || "") + '" ' + required + '>' + escapeAttribute(prefill) + '</textarea>';
    } else if (field.type === "select") {
      const options = (field.options || []).map(option => {
        const selected = prefill === option ? " selected" : "";
        return '<option value="' + escapeAttribute(option) + '"' + selected + '>' + escapeAttribute(option) + '</option>';
      }).join("");
      control = '<select id="' + id + '" name="' + escapeAttribute(field.name) + '" ' + required + '><option value="">Please choose</option>' + options + '</select>';
    } else {
      control = '<input id="' + id + '" name="' + escapeAttribute(field.name) + '" type="' + escapeAttribute(field.type || "text") + '" value="' + escapeAttribute(prefill) + '" placeholder="' + escapeAttribute(field.placeholder || "") + '" ' + required + '>';
    }

    const full = field.type === "textarea" ? " full" : "";
    return '<div class="form-field' + full + '"><label for="' + id + '">' + escapeAttribute(field.label || field.name) + requiredText + '</label>' + control + '</div>';
  }

  function renderBookingForm() {
    const wrap = document.getElementById("booking-form-wrap");
    if (!wrap) return;
    if (!formConfig || formConfig.enabled === false) {
      wrap.hidden = true;
      return;
    }
    if (formConfig.provider !== "formspree") {
      wrap.innerHTML = '<p class="config-warning">This booking form provider is not supported.</p>';
      return;
    }

    const fields = formConfig.fields && formConfig.fields.length ? formConfig.fields : [];
    const honeypot = formConfig.spamProtection && formConfig.spamProtection.honeypot
      ? '<input class="honeypot" type="text" name="' + escapeAttribute(formConfig.spamProtection.honeypotField || "_gotcha") + '" tabindex="-1" autocomplete="off" aria-hidden="true">'
      : "";

    wrap.innerHTML = '<form class="booking-form" action="' + escapeAttribute(formConfig.endpoint || "") + '" method="' + escapeAttribute(formConfig.method || "POST") + '">' +
      fields.map(renderField).join("") + honeypot +
      '<button class="button" type="submit">' + escapeAttribute(formConfig.submitLabel || "Send Booking Request") + '</button>' +
      '<p class="form-status" role="status" aria-live="polite"></p></form>';

    const form = wrap.querySelector("form");
    const status = form.querySelector(".form-status");
    const submit = form.querySelector("button");

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (submit.disabled) return;
      status.textContent = "";
      status.className = "form-status";
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      submit.disabled = true;
      submit.textContent = "Sending...";
      try {
        if (!formConfig.endpoint) {
          await new Promise(resolve => setTimeout(resolve, 500));
          form.reset();
          status.textContent = formConfig.successMessage || "Thank you. Your request has been submitted.";
          return;
        }
        const response = await fetch(formConfig.endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { "Accept": "application/json" }
        });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        status.textContent = formConfig.successMessage || "Thank you. Your request has been submitted.";
      } catch (error) {
        status.className = "form-status error";
        status.textContent = formConfig.errorMessage || "Your request could not be sent.";
      } finally {
        submit.disabled = false;
        submit.textContent = formConfig.submitLabel || "Send Booking Request";
      }
    });
  }

  renderBookingForm();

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

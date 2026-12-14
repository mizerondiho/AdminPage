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

  if (SITE.theme) {
    const root = document.documentElement;
    root.style.setProperty("--navy", SITE.theme.primary || "#183247");
    root.style.setProperty("--blue", SITE.theme.primaryBright || "#2878A5");
    root.style.setProperty("--teal", SITE.theme.secondary || "#36A69A");
    root.style.setProperty("--light", SITE.theme.background || "#F3F6F7");
    root.style.setProperty("--white", SITE.theme.surface || "#FFFFFF");
    root.style.setProperty("--text", SITE.theme.text || "#26343D");
    root.style.setProperty("--muted", SITE.theme.muted || "#687780");
  }

  if (SITE.fonts && document.getElementById("google-fonts")) {
    document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl || "";
  }

  document.title = SITE.name + " | Edmonton";
  setText("brand-name", "BT Maxi");
  setText("brand-tag", "Cleaning & Maintenance");
  setText("footer-name", SITE.name);
  setText("footer-tagline", SITE.tagline);
  setText("copyright-name", SITE.name);

  setText("hero-eyebrow", SITE.hero && SITE.hero.eyebrow);
  const heroHeading = document.getElementById("hero-heading");
  if (heroHeading) {
    heroHeading.replaceChildren();
    const first = document.createElement("span");
    const second = document.createElement("span");
    first.textContent = SITE.hero && SITE.hero.line1;
    second.textContent = SITE.hero && SITE.hero.line2;
    heroHeading.append(first, second);
  }
  setText("hero-text", SITE.hero && SITE.hero.text);
  setImage("hero-image", SITE.hero && SITE.hero.image, "Professional cleaning work");

  const phoneText = SITE.phone || "";
  const phoneDigits = phoneText.replace(/\D/g, "");
  const tel = "tel:+1" + phoneDigits.replace(/^1/, "");
  setText("header-phone", phoneText);
  setText("hero-call", "Call Now");
  setText("quote-phone", phoneText);
  setText("contact-phone", phoneText);
  setText("footer-phone", phoneText);
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.href = tel;
  });

  const directions = SITE.links && (SITE.links.directions || SITE.links.maps)
    ? (SITE.links.directions || SITE.links.maps)
    : "";
  document.getElementById("directions").href = directions;

  setText("services-eyebrow", SITE.services && SITE.services.eyebrow);
  setText("services-title", SITE.services && SITE.services.title);
  setText("services-subtitle", SITE.services && SITE.services.subtitle);
  const serviceGrid = document.getElementById("service-grid");
  if (serviceGrid) {
    serviceGrid.replaceChildren();
    (SITE.services && SITE.services.items || []).forEach(service => {
      const card = document.createElement("article");
      card.className = "service-card";
      const imageWrap = document.createElement("div");
      imageWrap.className = "service-card-image";
      if (service.image) {
        const image = document.createElement("img");
        image.src = service.image;
        image.alt = service.title + " service";
        image.loading = "lazy";
        imageWrap.appendChild(image);
      }
      const body = document.createElement("div");
      body.className = "service-card-body";
      const title = document.createElement("h3");
      title.textContent = service.title;
      const copy = document.createElement("p");
      copy.textContent = service.text;
      body.append(title, copy);
      card.append(imageWrap, body);
      serviceGrid.appendChild(card);
    });
  }

  setText("about-eyebrow", SITE.about && SITE.about.eyebrow);
  setText("about-title", SITE.about && SITE.about.title);
  setImage("about-image", SITE.about && SITE.about.image, "Maintained property interior");
  const aboutText = document.getElementById("about-text");
  if (aboutText) {
    aboutText.replaceChildren();
    (SITE.about && SITE.about.paragraphs || []).forEach(text => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      aboutText.appendChild(paragraph);
    });
  }

  setText("why-eyebrow", SITE.why && SITE.why.eyebrow);
  setText("why-title", SITE.why && SITE.why.title);
  const whyGrid = document.getElementById("why-grid");
  if (whyGrid) {
    whyGrid.replaceChildren();
    (SITE.why && SITE.why.items || []).forEach(item => {
      const card = document.createElement("article");
      card.className = "why-card";
      const title = document.createElement("h3");
      title.textContent = item.title;
      const copy = document.createElement("p");
      copy.textContent = item.text;
      card.append(title, copy);
      whyGrid.appendChild(card);
    });
  }

  const quote = SITE.forms && SITE.forms.quote;
  setText("quote-eyebrow", "Get an estimate");
  setText("quote-title", quote && quote.title);
  setText("quote-description", quote && quote.description);

  function escapeAttribute(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function renderField(field) {
    const id = "quote-" + field.name;
    const required = field.required ? "required" : "";
    const requiredText = field.required ? " (required)" : "";
    const prefill = quote.prefill && quote.prefill[field.name] != null ? quote.prefill[field.name] : "";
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

  function renderQuoteForm() {
    const wrap = document.getElementById("quote-form-wrap");
    if (!wrap) return;
    if (!quote || quote.enabled === false) {
      wrap.hidden = true;
      return;
    }
    if (quote.provider !== "formspree") {
      wrap.innerHTML = '<p class="config-warning">The quote form is unavailable because this provider is not supported.</p>';
      return;
    }

    const fields = quote.fields && quote.fields.length ? quote.fields : [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "phone", label: "Phone Number", type: "tel", required: true },
      { name: "message", label: "Describe the Work", type: "textarea", required: true }
    ];
    const honeypot = quote.spamProtection && quote.spamProtection.honeypot
      ? '<input class="honeypot" type="text" name="' + escapeAttribute(quote.spamProtection.honeypotField || "_gotcha") + '" tabindex="-1" autocomplete="off" aria-hidden="true">'
      : "";

    wrap.innerHTML = '<form class="quote-form" action="' + escapeAttribute(quote.endpoint) + '" method="' + escapeAttribute(quote.method || "POST") + '">' +
      fields.map(renderField).join("") + honeypot +
      '<button class="button" type="submit">' + escapeAttribute(quote.submitLabel || "Request a Quote") + '</button>' +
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
        if (!quote.endpoint) {
          await new Promise(resolve => setTimeout(resolve, 500));
          form.reset();
          status.textContent = quote.successMessage || "Thank you. Your request has been submitted.";
          return;
        }

        const response = await fetch(quote.endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { "Accept": "application/json" }
        });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        status.textContent = quote.successMessage || "Thank you. Your request has been submitted.";
      } catch (error) {
        status.className = "form-status error";
        status.textContent = quote.errorMessage || "Your request could not be sent.";
      } finally {
        submit.disabled = false;
        submit.textContent = quote.submitLabel || "Request a Quote";
      }
    });
  }

  renderQuoteForm();

  setText("contact-eyebrow", "Contact");
  setText("contact-title", "Let’s discuss your property.");
  setAddress("contact-address", SITE.address);
  setAddress("footer-address", SITE.address);
  setText("availability", "Public listing: 24-hour availability. Confirm current scheduling directly with the business.");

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

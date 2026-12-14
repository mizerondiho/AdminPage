(function () {
  "use strict";
  if (typeof SITE === "undefined") return;

  document.documentElement.classList.add("js-reveal");

  const business = SITE.business;
  const inquiry = SITE.forms.serviceInquiry;
  document.title = business.name + " | Edmonton Fine Jewellery";
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = business.name + " creates custom jewellery and provides jewellery repair and gemstone services in Edmonton. Call " + business.phone + ".";
  }
  const phoneDigits = business.phone.replace(/\D/g, "");
  const tel = "tel:+1" + phoneDigits.replace(/^1/, "");
  const addressLines = [
    business.address.street,
    business.address.city + ", " + business.address.province + " " + business.address.postalCode,
    business.address.country
  ];

  function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text || "";
  }

  function setAddress(id) {
    const element = document.getElementById(id);
    if (!element) return;
    element.replaceChildren();
    addressLines.forEach((line, index) => {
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

  if (document.getElementById("google-fonts") && SITE.fonts) {
    document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl;
  }

  const colors = SITE.design.colorScheme;
  const root = document.documentElement;
  root.style.setProperty("--navy", colors.primary);
  root.style.setProperty("--navy-deep", colors.primaryDeep);
  root.style.setProperty("--cream", colors.secondary);
  root.style.setProperty("--background", colors.background);
  root.style.setProperty("--surface", colors.surface);
  root.style.setProperty("--text", colors.text);
  root.style.setProperty("--muted", colors.muted);
  root.style.setProperty("--mechanical", colors.mechanical);
  root.style.setProperty("--black", colors.primary);
  root.style.setProperty("--gold", colors.secondary);

  setText("brand-name", business.name);
  setText("footer-name", business.name);
  setText("copyright-name", business.name);
  const brandLogo = document.getElementById("brand-logo");
  if (brandLogo && SITE.logoImage) {
    brandLogo.src = SITE.logoImage;
    brandLogo.alt = business.name + " logo";
    brandLogo.onload = () => {
      brandLogo.hidden = false;
    };
    brandLogo.onerror = () => {
      brandLogo.hidden = true;
    };
  }
  setText("header-phone", "Appointment Inquiry");
  setText("inquiry-phone", "Prefer to call? " + business.phone);
  setText("contact-phone", business.phone);
  setText("footer-phone", business.phone);
  setText("hours-status", business.hoursStatus);
  setText("footer-hours", business.hoursStatus);
  setAddress("contact-address");
  setAddress("footer-address");

  document.querySelectorAll('a[id$="phone"], a.header-call').forEach(link => {
    link.href = tel;
  });
  document.getElementById("inquiry-phone").href = tel;
  document.getElementById("header-phone").href = tel;

  const mainNav = document.getElementById("main-nav");
  const footerNav = document.getElementById("footer-nav");
  if (mainNav) {
    mainNav.replaceChildren();
    (SITE.navigation || []).forEach(item => {
      const link = document.createElement("a");
      link.href = item.destination;
      link.textContent = item.label;
      mainNav.appendChild(link);
    });
  }
  if (footerNav) {
    footerNav.replaceChildren();
    (SITE.navigation || []).forEach(item => {
      const link = document.createElement("a");
      link.href = item.destination;
      link.textContent = item.label;
      footerNav.appendChild(link);
    });
  }

  setText("hero-eyebrow", SITE.hero.eyebrow);
  const heroHeading = document.getElementById("hero-heading");
  if (heroHeading) {
    heroHeading.replaceChildren();
    const headingParts = String(SITE.hero.heading).split(".");
    headingParts.forEach((part, index) => {
      if (!part.trim()) return;
      heroHeading.appendChild(document.createTextNode(part.trim() + (index < headingParts.length - 2 ? "." : "")));
      if (index === 0) heroHeading.appendChild(document.createElement("br"));
    });
  }
  setText("hero-description", SITE.hero.description);
  setImage("hero-image", SITE.hero.image, "Handcrafted gold ring with gemstone detail");
  const primary = document.getElementById("hero-primary");
  const secondary = document.getElementById("hero-secondary");
  primary.textContent = SITE.hero.primaryButton.label;
  primary.href = SITE.hero.primaryButton.destination;
  secondary.textContent = SITE.hero.secondaryButton.label;
  secondary.href = SITE.hero.secondaryButton.destination;

  const trustGrid = document.getElementById("trust-grid");
  trustGrid.replaceChildren();
  (SITE.trustFeatures || []).forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "trust-card";
    const number = document.createElement("span");
    number.className = "trust-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const copy = document.createElement("p");
    copy.textContent = item.description;
    card.append(number, title, copy);
    trustGrid.appendChild(card);
  });

  setText("services-eyebrow", SITE.jewellery.eyebrow);
  setText("services-heading", SITE.jewellery.heading);
  setText("services-description", SITE.jewellery.description);

  const serviceGrid = document.getElementById("service-grid");
  serviceGrid.replaceChildren();
  (SITE.services || []).forEach(service => {
    const card = document.createElement("article");
    card.className = "service-card" + (service.layout ? " service-card-" + service.layout : "");
    const image = document.createElement("img");
    image.src = service.image;
    image.alt = service.title;
    image.loading = "lazy";
    const copy = document.createElement("div");
    copy.className = "service-card-copy";
    const title = document.createElement("h3");
    title.textContent = service.title;
    const description = document.createElement("p");
    description.textContent = service.description;
    copy.append(title, description);
    card.append(image, copy);
    serviceGrid.appendChild(card);
  });

  setText("workshop-eyebrow", SITE.workshop.eyebrow);
  setText("workshop-heading", SITE.workshop.heading);
  setText("workshop-description", SITE.workshop.description);
  setImage("workshop-image", SITE.workshop.image, "Close-up jewellery-making and goldsmith work");

  setText("heirloom-eyebrow", SITE.heirloom.eyebrow);
  setText("heirloom-heading", SITE.heirloom.heading);
  setText("heirloom-description", SITE.heirloom.description);
  setImage("heirloom-image", SITE.heirloom.image, "Heirloom jewellery redesigned into a new piece");
  const heirloomButton = document.getElementById("heirloom-button");
  if (heirloomButton) {
    heirloomButton.textContent = SITE.heirloom.buttonLabel;
    heirloomButton.href = SITE.heirloom.buttonDestination;
  }

  setText("inquiry-title", inquiry.title);
  setText("inquiry-description", inquiry.description);

  function renderField(field) {
    const id = "inquiry-" + field.name;
    const requiredText = field.required ? " (required)" : "";
    let control;
    if (field.type === "textarea") {
      control = document.createElement("textarea");
      control.rows = 5;
    } else if (field.type === "select") {
      control = document.createElement("select");
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Please choose";
      control.appendChild(placeholder);
      (field.options || []).forEach(option => {
        const item = document.createElement("option");
        item.value = option;
        item.textContent = option;
        control.appendChild(item);
      });
    } else {
      control = document.createElement("input");
      control.type = field.type || "text";
      if (field.type === "file" && field.accept) control.accept = field.accept;
    }
    control.id = id;
    control.name = field.name;
    control.required = Boolean(field.required);
    const wrap = document.createElement("div");
    wrap.className = "form-field" + (field.type === "textarea" || field.type === "file" ? " full" : "");
    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = field.label + requiredText;
    wrap.append(label, control);
    return wrap;
  }

  const inquiryWrap = document.getElementById("inquiry-form-wrap");
  if (inquiry && inquiry.enabled !== false) {
    const form = document.createElement("form");
    form.className = "inquiry-form";
    form.action = inquiry.submission.endpoint;
    form.method = inquiry.submission.method || "POST";
    (inquiry.fields || []).forEach(field => form.appendChild(renderField(field)));
    const honeypot = document.createElement("input");
    honeypot.className = "honeypot";
    honeypot.name = "_gotcha";
    honeypot.tabIndex = -1;
    honeypot.autocomplete = "off";
    honeypot.setAttribute("aria-hidden", "true");
    form.appendChild(honeypot);
    const submit = document.createElement("button");
    submit.className = "button button-navy";
    submit.type = "submit";
    submit.textContent = inquiry.submitLabel;
    const status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    form.append(submit, status);

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      submit.disabled = true;
      submit.textContent = "Sending...";
      status.textContent = "";
      try {
        const response = await fetch(inquiry.submission.endpoint, {
          method: "POST",
          body: new FormData(form),
          headers: { "Accept": "application/json" }
        });
        if (!response.ok) throw new Error("Submission failed");
        form.reset();
        status.className = "form-status success";
        status.textContent = inquiry.successMessage;
      } catch (error) {
        status.className = "form-status error";
        status.textContent = inquiry.errorMessage;
      } finally {
        submit.disabled = false;
        submit.textContent = inquiry.submitLabel;
      }
    });
    inquiryWrap.replaceChildren(form);
  }

  document.getElementById("directions").href = business.directionsUrl || business.mapUrl;
  if (SITE.mapEmbedUrl) {
    const map = document.createElement("iframe");
    map.src = SITE.mapEmbedUrl;
    map.title = "Map showing Elegance Goldsmith";
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    document.getElementById("map-slot").appendChild(map);
  } else {
    const map = document.createElement("a");
    map.className = "map-preview";
    map.href = business.mapUrl;
    map.target = "_blank";
    map.rel = "noopener";
    map.textContent = "Open Elegance Goldsmith in Google Maps";
    document.getElementById("map-slot").appendChild(map);
  }

  setText("year", new Date().getFullYear());

  const schema = document.getElementById("local-business-schema");
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: business.name,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.province,
      postalCode: business.address.postalCode,
      addressCountry: "CA"
    },
    hasMap: business.mapUrl
  });

  const menuToggle = document.getElementById("menu-toggle");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mainNav.classList.toggle("open", !open);
    });
    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("open");
      });
    });
  }

  if ("IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(".services,.workshop,.heirloom,.service-inquiry,.contact");
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(target => revealObserver.observe(target));
  } else {
    document.querySelectorAll(".services,.workshop,.heirloom,.service-inquiry,.contact")
      .forEach(target => target.classList.add("is-visible"));
  }
})();

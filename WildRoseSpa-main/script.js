(function () {
  "use strict";
  if (typeof SITE === "undefined") return;

  const business = SITE.business;
  const inquiry = SITE.forms.inquiry;
  const phoneDigits = business.phone.replace(/\D/g, "");
  const tel = "tel:+1" + phoneDigits.replace(/^1/, "");

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text || "";
  }

  function setAddress(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.replaceChildren();
    if (business.address.street) el.appendChild(document.createTextNode(business.address.street));
    else el.appendChild(document.createTextNode("Edmonton, " + business.address.province));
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

  if (document.getElementById("google-fonts")) {
    document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl;
  }

  const colors = SITE.design.colorScheme;
  const root = document.documentElement;
  Object.entries({
    "--burgundy": colors.primary,
    "--burgundy-deep": colors.primaryDeep,
    "--rose": colors.rose,
    "--champagne": colors.champagne,
    "--ivory": colors.ivory,
    "--surface": colors.surface,
    "--text": colors.text,
    "--muted": colors.muted
  }).forEach(([key, value]) => root.style.setProperty(key, value));

  setText("brand-name", "Wild Rose Spa");
  setText("footer-name", "Wild Rose Spa");
  setText("copyright-name", business.name);
  setText("header-phone", business.phone);
  setText("contact-phone", business.phone);
  setText("footer-phone", business.phone);
  setText("hours-status", business.hoursStatus);
  setAddress("contact-address");
  setAddress("footer-address");
  ["header-phone", "contact-phone", "footer-phone"].forEach(id => {
    document.getElementById(id).href = tel;
  });

  ["main-nav", "footer-nav"].forEach(id => {
    const nav = document.getElementById(id);
    if (!nav) return;
    nav.replaceChildren();
    (SITE.navigation || []).forEach(item => {
      const link = document.createElement("a");
      link.href = item.destination;
      link.textContent = item.label;
      nav.appendChild(link);
    });
  });

  setText("hero-eyebrow", SITE.hero.eyebrow);
  setText("hero-heading", SITE.hero.heading);
  setText("hero-description", SITE.hero.description);
  setImage("hero-image", SITE.hero.image, "Atmospheric spa interior");
  const primary = document.getElementById("hero-primary");
  const secondary = document.getElementById("hero-secondary");
  primary.textContent = SITE.hero.primaryButton.label;
  primary.href = SITE.hero.primaryButton.destination;
  secondary.textContent = SITE.hero.secondaryButton.label;
  secondary.href = SITE.hero.secondaryButton.destination;

  setText("experience-eyebrow", SITE.experience.eyebrow);
  setText("experience-heading", SITE.experience.heading);
  setText("experience-description", SITE.experience.description);
  setImage("experience-image", SITE.experience.image, "Relaxing massage experience");
  const featureGrid = document.getElementById("experience-features");
  featureGrid.replaceChildren();
  (SITE.experience.features || []).forEach(feature => {
    const article = document.createElement("article");
    const title = document.createElement("h3");
    title.textContent = feature.title;
    const copy = document.createElement("p");
    copy.textContent = feature.text;
    article.append(title, copy);
    featureGrid.appendChild(article);
  });

  setText("about-eyebrow", SITE.about.eyebrow);
  setText("about-heading", SITE.about.heading);
  setImage("about-image", SITE.about.image, "Welcoming spa interior");
  const aboutText = document.getElementById("about-text");
  aboutText.replaceChildren();
  (SITE.about.paragraphs || []).forEach(text => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    aboutText.appendChild(paragraph);
  });

  setText("inquiry-title", inquiry.title);
  setText("inquiry-description", inquiry.description);
  const wrap = document.getElementById("inquiry-form-wrap");
  if (inquiry.enabled !== false) {
    const form = document.createElement("form");
    form.className = "inquiry-form";
    form.method = inquiry.submission.method || "POST";
    form.action = inquiry.submission.endpoint;
    inquiry.fields.forEach(field => {
      const id = "inquiry-" + field.name;
      let control;
      if (field.type === "textarea") {
        control = document.createElement("textarea");
        control.rows = 4;
      } else {
        control = document.createElement("input");
        control.type = field.type || "text";
      }
      control.id = id;
      control.name = field.name;
      control.required = Boolean(field.required);
      const fieldWrap = document.createElement("div");
      fieldWrap.className = "form-field" + (field.type === "textarea" ? " full" : "");
      const label = document.createElement("label");
      label.htmlFor = id;
      label.textContent = field.label + (field.required ? " (required)" : "");
      fieldWrap.append(label, control);
      form.appendChild(fieldWrap);
    });

    const honeypot = document.createElement("input");
    honeypot.className = "honeypot";
    honeypot.name = "_gotcha";
    honeypot.tabIndex = -1;
    honeypot.autocomplete = "off";
    honeypot.setAttribute("aria-hidden", "true");
    form.appendChild(honeypot);

    const submit = document.createElement("button");
    submit.type = "submit";
    submit.className = "button button-burgundy";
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
          headers: { Accept: "application/json" }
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
    wrap.replaceChildren(form);
  }

  document.getElementById("directions").href = business.directionsUrl || business.mapUrl;
  if (SITE.mapEmbedUrl) {
    const map = document.createElement("iframe");
    map.src = SITE.mapEmbedUrl;
    map.title = "Map showing Wild Rose Spa in Edmonton";
    map.loading = "lazy";
    map.referrerPolicy = "no-referrer-when-downgrade";
    document.getElementById("map-slot").appendChild(map);
  }

  setText("year", new Date().getFullYear());
  const schema = document.getElementById("local-business-schema");
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: business.name,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: business.address.city,
      addressRegion: business.address.province,
      addressCountry: "CA"
    },
    hasMap: business.mapUrl
  });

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

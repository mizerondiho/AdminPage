(function () {
  "use strict";
  if (typeof SITE === "undefined") return;

  const business = SITE.business;
  const inquiry = SITE.forms.serviceInquiry;
  const phoneDigits = business.phone.replace(/\D/g, "");
  const tel = "tel:+1" + phoneDigits.replace(/^1/, "");
  const addressLines = [business.address.street, business.address.city + ", " + business.address.province + " " + business.address.postalCode, business.address.country];

  function setText(id, text) { const el = document.getElementById(id); if (el) el.textContent = text || ""; }
  function setAddress(id) {
    const el = document.getElementById(id); if (!el) return;
    el.replaceChildren();
    addressLines.forEach((line, index) => { if (index) el.appendChild(document.createElement("br")); el.appendChild(document.createTextNode(line)); });
  }
  function setImage(id, src, alt) {
    const slot = document.getElementById(id); if (!slot || !src) return;
    if (slot.tagName === "IMG") { slot.src = src; slot.alt = alt || ""; return; }
    const img = document.createElement("img"); img.src = src; img.alt = alt || ""; img.loading = id === "hero-image" ? "eager" : "lazy"; slot.replaceChildren(img);
  }

  if (document.getElementById("google-fonts")) document.getElementById("google-fonts").href = SITE.fonts.googleFontsUrl;
  const colors = SITE.design.colorScheme;
  const root = document.documentElement;
  Object.entries({ "--navy": colors.primary, "--navy-deep": colors.primaryDeep, "--copper": colors.secondary, "--background": colors.background, "--surface": colors.surface, "--text": colors.text, "--muted": colors.muted }).forEach(([key, value]) => root.style.setProperty(key, value));

  setText("brand-name", "Dollarwise");
  setText("header-phone", business.phone);
  setText("contact-phone", business.phone);
  setText("footer-phone", business.phone);
  setText("inquiry-phone", "Prefer to call? " + business.phone);
  setAddress("contact-address");
  setAddress("footer-address");
  document.querySelectorAll("#header-phone,#contact-phone,#footer-phone,#inquiry-phone").forEach(el => el.href = tel);

  ["main-nav", "footer-nav"].forEach(id => {
    const nav = document.getElementById(id); if (!nav) return;
    nav.replaceChildren();
    (SITE.navigation || []).forEach(item => { const link = document.createElement("a"); link.href = item.destination; link.textContent = item.label; nav.appendChild(link); });
  });

  setText("hero-eyebrow", SITE.hero.eyebrow);
  setText("hero-heading", SITE.hero.heading);
  setText("hero-description", SITE.hero.description);
  setImage("hero-image", SITE.hero.image, "Residential plumbing and heating technician at work");
  const primary = document.getElementById("hero-primary"); primary.textContent = SITE.hero.primaryButton.label; primary.href = SITE.hero.primaryButton.destination;
  const secondary = document.getElementById("hero-secondary"); secondary.textContent = SITE.hero.secondaryButton.label; secondary.href = SITE.hero.secondaryButton.destination;

  const serviceGrid = document.getElementById("service-grid");
  serviceGrid.replaceChildren();
  (SITE.services || []).forEach((service, index) => {
    const card = document.createElement("article"); card.className = "service-card";
    const image = document.createElement("img"); image.src = service.image; image.alt = service.title; image.loading = "lazy";
    const copy = document.createElement("div"); copy.className = "service-card-copy";
    const number = document.createElement("span"); number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3"); title.textContent = service.title;
    const description = document.createElement("p"); description.textContent = service.description;
    copy.append(number, title, description); card.append(image, copy); serviceGrid.appendChild(card);
  });

  setText("about-eyebrow", SITE.about.eyebrow); setText("about-heading", SITE.about.heading); setText("about-description", SITE.about.description);
  setImage("about-image", SITE.about.image, "Plumbing and heating technician");

  setText("inquiry-title", inquiry.title); setText("inquiry-description", inquiry.description);
  const wrap = document.getElementById("inquiry-form-wrap");
  if (inquiry.enabled !== false) {
    const form = document.createElement("form"); form.className = "inquiry-form"; form.method = inquiry.submission.method || "POST"; form.action = inquiry.submission.endpoint;
    inquiry.fields.forEach(field => {
      const id = "inquiry-" + field.name;
      let control;
      if (field.type === "textarea") { control = document.createElement("textarea"); control.rows = 5; }
      else if (field.type === "select") {
        control = document.createElement("select");
        const placeholder = document.createElement("option"); placeholder.value = ""; placeholder.textContent = "Please choose"; control.appendChild(placeholder);
        (field.options || []).forEach(option => { const item = document.createElement("option"); item.value = option; item.textContent = option; control.appendChild(item); });
      } else { control = document.createElement("input"); control.type = field.type || "text"; if (field.accept) control.accept = field.accept; }
      control.id = id; control.name = field.name; control.required = Boolean(field.required);
      const fieldWrap = document.createElement("div"); fieldWrap.className = "form-field" + (field.type === "textarea" || field.type === "file" ? " full" : "");
      const label = document.createElement("label"); label.htmlFor = id; label.textContent = field.label + (field.required ? " (required)" : "");
      fieldWrap.append(label, control); form.appendChild(fieldWrap);
    });
    const honeypot = document.createElement("input"); honeypot.className = "honeypot"; honeypot.name = "_gotcha"; honeypot.tabIndex = -1; honeypot.autocomplete = "off"; honeypot.setAttribute("aria-hidden", "true"); form.appendChild(honeypot);
    const submit = document.createElement("button"); submit.type = "submit"; submit.className = "button button-navy"; submit.textContent = inquiry.submitLabel;
    const status = document.createElement("p"); status.className = "form-status"; status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite");
    form.append(submit, status);
    form.addEventListener("submit", async event => {
      event.preventDefault(); if (!form.checkValidity()) { form.reportValidity(); return; }
      submit.disabled = true; submit.textContent = "Sending..."; status.textContent = "";
      try {
        const response = await fetch(inquiry.submission.endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("Submission failed");
        form.reset(); status.className = "form-status success"; status.textContent = inquiry.successMessage;
      } catch (error) { status.className = "form-status error"; status.textContent = inquiry.errorMessage; }
      finally { submit.disabled = false; submit.textContent = inquiry.submitLabel; }
    });
    wrap.replaceChildren(form);
  }

  document.getElementById("directions").href = business.directionsUrl || business.mapUrl;
  if (SITE.mapEmbedUrl) {
    const map = document.createElement("iframe"); map.src = SITE.mapEmbedUrl; map.title = "Map showing Dollarwise Plumbing and Heating"; map.loading = "lazy"; map.referrerPolicy = "no-referrer-when-downgrade"; document.getElementById("map-slot").appendChild(map);
  }
  setText("year", new Date().getFullYear());
  const schema = document.getElementById("local-business-schema");
  schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Plumber", name: business.name, telephone: business.phone, address: { "@type": "PostalAddress", streetAddress: business.address.street, addressLocality: business.address.city, addressRegion: business.address.province, postalCode: business.address.postalCode, addressCountry: "CA" }, hasMap: business.mapUrl });

  const menuToggle = document.getElementById("menu-toggle"); const nav = document.getElementById("main-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => { const open = menuToggle.getAttribute("aria-expanded") === "true"; menuToggle.setAttribute("aria-expanded", String(!open)); nav.classList.toggle("open", !open); });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { menuToggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }));
  }
})();

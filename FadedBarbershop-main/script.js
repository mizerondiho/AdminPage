/* script.js - fills the page from config.js and handles the menu + scroll effects. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const setText = (id, text) => { const n = document.getElementById(id); if (n) n.textContent = text; };

  if (SITE.fonts) {
    const fonts = $("#google-fonts");
    if (fonts && SITE.fonts.googleFontsUrl) fonts.href = SITE.fonts.googleFontsUrl;
    document.documentElement.style.setProperty("--font-heading", '"' + (SITE.fonts.heading || "serif") + '", serif');
    document.documentElement.style.setProperty("--font-body", '"' + (SITE.fonts.body || "sans-serif") + '", sans-serif');
  }

  function applyTheme(theme) {
    if (!theme) return;
    const root = document.documentElement;
    const values = {
      "--red-900": theme.primaryDark,
      "--red-800": theme.primaryDeep,
      "--red-700": theme.primary,
      "--red-600": theme.primaryBright,
      "--yellow": theme.secondary,
      "--cream": theme.background,
      "--surface": theme.surface,
      "--ink": theme.text,
      "--muted": theme.muted
    };
    Object.entries(values).forEach(([property, value]) => {
      if (value) root.style.setProperty(property, value);
    });
  }

  const themePanel = $("#theme-panel");
  const themeToggle = $("#theme-toggle");
  const palettes = SITE.theme && Array.isArray(SITE.theme.palettes) ? SITE.theme.palettes : [];
  let activeTheme = palettes.find(palette => palette.name === (SITE.theme && SITE.theme.activePalette)) || SITE.theme;

  function buildThemePanel() {
    if (!themePanel || !palettes.length) return;
    themePanel.replaceChildren();
    palettes.forEach(palette => {
      const button = el("button", "theme-swatch");
      button.type = "button";
      button.setAttribute("aria-label", palette.name);
      button.style.setProperty("--swatch-primary", palette.primary);
      button.style.setProperty("--swatch-secondary", palette.secondary);
      button.append(el("span", "", ""), el("span", "theme-name", palette.name));
      button.addEventListener("click", () => {
        activeTheme = palette;
        applyTheme(palette);
        themePanel.hidden = true;
        if (themeToggle) themeToggle.setAttribute("aria-expanded", "false");
        try { localStorage.setItem("lucky7-theme", palette.name); } catch (_) {}
      });
      themePanel.appendChild(button);
    });
  }

  try {
    const savedTheme = localStorage.getItem("lucky7-theme");
    if (savedTheme) activeTheme = palettes.find(palette => palette.name === savedTheme) || activeTheme;
  } catch (_) {}

  applyTheme(activeTheme);
  buildThemePanel();
  if (themeToggle && themePanel) {
    themeToggle.addEventListener("click", () => {
      themePanel.hidden = !themePanel.hidden;
      themeToggle.setAttribute("aria-expanded", String(!themePanel.hidden));
    });
  }

  // Puts an <img> inside a slot only when a path is given; otherwise the slot stays empty.
  function fillSlot(slot, path, alt) {
    if (!slot || !path) return;
    const img = el("img");
    img.src = path.startsWith("images/") || path.startsWith("/") || /^[a-z]+:/i.test(path)
      ? path
      : "images/" + path;
    img.alt = alt || "";
    img.loading = "lazy";
    slot.appendChild(img);
  }

  /* ---------- basics ---------- */
  document.title = SITE.name + " | " + SITE.tagline;
  setText("brand-name", SITE.name);
  setText("footer-name", SITE.name);
  setText("footer-name2", SITE.name);
  setText("footer-tag", SITE.tagline);
  setText("year", new Date().getFullYear());
  fillSlot($("#brand-logo"), SITE.logoImage, SITE.name + " logo");

  /* ---------- phone ---------- */
  if (SITE.phone) {
    const digits = SITE.phone.replace(/\D/g, "").replace(/^1/, "");
    const tel = "tel:+1" + digits;
    [["#nav-phone", "#nav-phone span"], ["#contact-phone", "#contact-phone span"]].forEach(([a, s]) => {
      if ($(a)) $(a).href = tel;
      if ($(s)) $(s).textContent = SITE.phone;
    });
  } else {
    const navPhone = $("#nav-phone");
    const contactPhone = $("#contact-phone");
    if (navPhone) navPhone.hidden = true;
    if (contactPhone) contactPhone.hidden = true;
  }

  /* ---------- order + map links ---------- */
  $$("[data-order]").forEach(a => {
    const url = SITE.links[a.dataset.order];
    if (url) a.href = url; else a.hidden = true;
  });
  const mapsUrl = SITE.links.maps ||
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.address.join(", "));
  $$("[data-maps]").forEach(a => { a.href = mapsUrl; });

  /* ---------- hero ---------- */
  setText("hero-eyebrow", SITE.hero.eyebrow);
  setText("hero-line1", SITE.hero.line1);
  setText("hero-line2", SITE.hero.line2);
  setText("hero-text", SITE.hero.text);
  fillSlot($("#hero-image"), SITE.hero.image, "");

  /* ---------- offers ---------- */
  setText("offer-eyebrow", SITE.offers.eyebrow);
  setText("offer-title", SITE.offers.title);
  setText("offer-subtitle", SITE.offers.subtitle);
  const grid = $("#offer-grid");
  SITE.offers.items.forEach((item, i) => {
    const card = el("article", "card reveal");
    card.style.transitionDelay = i * 80 + "ms";
    const slot = el("div", "img-slot on-light card-img");
    fillSlot(slot, item.image, item.title);
    const badge = el("span", "badge", item.icon);
    badge.setAttribute("aria-hidden", "true");
    const body = el("div", "card-body");
    body.append(el("h3", "", item.title), el("p", "", item.text));
    card.append(slot, badge, body);
    grid.appendChild(card);
  });

  /* ---------- about ---------- */
  setText("about-eyebrow", SITE.about.eyebrow);
  setText("about-title", SITE.about.title);
  const aboutText = $("#about-text");
  SITE.about.paragraphs.forEach(p => aboutText.appendChild(el("p", "", p)));
  fillSlot($("#about-image"), SITE.about.image, "");

  /* ---------- hours + address + map ---------- */
  const hours = $("#hours-list");
  SITE.hours.forEach(h => {
    const li = el("li");
    li.append(el("span", "", h.days), el("span", "", h.time));
    hours.appendChild(li);
  });
  const addr = $("#address");
  SITE.address.forEach((line, i) => {
    if (i) addr.appendChild(document.createElement("br"));
    addr.appendChild(document.createTextNode(line));
  });
  if (SITE.mapEmbedUrl) {
    const f = el("iframe");
    f.src = SITE.mapEmbedUrl;
    f.title = "Map showing " + SITE.name;
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    $("#map-slot").appendChild(f);
  }

  /* ---------- mobile menu ---------- */
  const toggle = $("#nav-toggle"), links = $("#nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------- reveal on scroll ---------- */
  const items = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(n => io.observe(n));
  } else {
    items.forEach(n => n.classList.add("in"));
  }
})();

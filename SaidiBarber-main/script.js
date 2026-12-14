(function(){
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
  const setText=(id,text)=>{const n=document.getElementById(id);if(n)n.textContent=text};

  if(SITE.fonts){
    document.documentElement.style.setProperty("--font-heading",'"'+SITE.fonts.heading+'", sans-serif');
    document.documentElement.style.setProperty("--font-body",'"'+SITE.fonts.body+'", sans-serif');
    const font=document.createElement("link");font.rel="stylesheet";font.href=SITE.fonts.googleFontsUrl;document.head.append(font);
  }
  function applyTheme(theme){
    if(!theme)return;
    const values={"--red-900":theme.primaryDark,"--red-800":theme.primaryDeep,"--red-700":theme.primary,"--red-600":theme.primaryBright,"--yellow":theme.secondary,"--cream":theme.background,"--surface":theme.surface,"--ink":theme.text,"--muted":theme.muted};
    Object.entries(values).forEach(([key,value])=>document.documentElement.style.setProperty(key,value));
  }
  applyTheme(SITE.theme);

  document.title=SITE.name+" | "+SITE.tagline;
  setText("brand-wordmark",SITE.brand?.wordmark||SITE.name);
  setText("brand-descriptor",SITE.brand?.descriptor||"");
  setText("footer-wordmark",SITE.brand?.wordmark||SITE.name);
  setText("footer-descriptor",SITE.brand?.descriptor||"");
  setText("year",new Date().getFullYear());
  setText("hero-eyebrow",SITE.hero.eyebrow);
  setText("hero-line1",SITE.hero.line1);
  setText("hero-line2",SITE.hero.line2);
  setText("hero-text",SITE.hero.text);
  $("#hero-image").src=SITE.hero.image;
  $$("[data-phone]").forEach(a=>a.href="tel:+1"+SITE.phone.replace(/\D/g,"").replace(/^1/,""));
  $$("[data-maps]").forEach(a=>a.href=SITE.links.maps);
  setText("offers-eyebrow",SITE.offers.eyebrow);
  setText("offers-title",SITE.offers.title);
  setText("offers-subtitle",SITE.offers.subtitle);

  const offerGrid=$("#offer-grid");offerGrid.replaceChildren();
  SITE.offers.items.forEach(item=>{
    const card=el("article","service-card");
    const image=el("img");image.src=item.image;image.alt=item.title;image.loading="lazy";
    const index=el("span","service-card-index",item.icon);
    const body=el("div");body.append(el("h3","",item.title),el("p","",item.text));
    card.append(image,index,body);offerGrid.append(card);
  });

  setText("about-eyebrow",SITE.about.eyebrow);
  setText("about-title",SITE.about.title);
  const aboutText=$("#about-text");aboutText.replaceChildren();
  SITE.about.paragraphs.forEach(p=>aboutText.append(el("p","",p)));
  $("#about-image").src=SITE.about.image;

  const gallery=$("#gallery-grid");gallery.replaceChildren();
  (SITE.gallery||[]).forEach(item=>{const figure=el("figure");const image=el("img");image.src=item.image;image.alt=item.alt;image.loading="lazy";figure.append(image);gallery.append(figure)});
  const features=$("#feature-grid");features.replaceChildren();
  (SITE.features||[]).forEach(item=>{const feature=el("article","feature");feature.append(el("h3","",item.title),el("p","",item.text));features.append(feature)});

  setText("cta-title",SITE.cta?.title||"Ready for Your Next Cut?");
  setText("cta-text",SITE.cta?.text||"");
  const ctaButton=$(".cta-actions [data-phone]");
  if(ctaButton)ctaButton.textContent=SITE.cta?.buttonText||"Call the Shop";

  const address=$("#address");address.replaceChildren();
  const footerAddress=$("#footer-address");footerAddress.replaceChildren();
  SITE.address.forEach((line,index)=>{if(index){address.append(el("br"));footerAddress.append(el("br"))}address.append(document.createTextNode(line));footerAddress.append(document.createTextNode(line))});
  const phoneLabel=$(".location-phone");if(phoneLabel)phoneLabel.textContent=SITE.phone;
  const phoneFooter=$(".footer-links [data-phone]");if(phoneFooter)phoneFooter.textContent=SITE.phone;
  const hours=$("#hours");hours.replaceChildren();
  SITE.hours.forEach(item=>{const row=el("p");row.append(el("span","",item.days),el("strong","",item.time));hours.append(row)});
  $("#map").src=SITE.mapEmbedUrl;

  const toggle=$(".menu-toggle"),nav=$("#main-nav");
  toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open)});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));

  if(SITE.theme?.palettes?.length){
    const panel=el("div","palette-panel");panel.style.cssText="position:fixed;right:14px;bottom:72px;z-index:70;display:none;gap:6px;padding:8px;background:var(--surface);box-shadow:0 8px 24px rgb(0 0 0 / 15%)";
    const trigger=el("button","");trigger.type="button";trigger.textContent="Palette";trigger.style.cssText="position:fixed;right:14px;bottom:14px;z-index:71;border:0;padding:10px;background:var(--red-700);color:var(--surface);font:700 11px system-ui";
    trigger.addEventListener("click",()=>panel.style.display=panel.style.display==="none"?"flex":"none");
    SITE.theme.palettes.forEach(palette=>{const button=el("button","");button.type="button";button.title=palette.name;button.style.cssText="width:32px;height:32px;border:2px solid var(--surface);border-radius:50%;background:"+palette.primary;button.addEventListener("click",()=>{applyTheme(palette);try{localStorage.setItem("saidi-palette",palette.name)}catch(e){}});panel.append(button)});
    document.body.append(panel,trigger);
  }
})();

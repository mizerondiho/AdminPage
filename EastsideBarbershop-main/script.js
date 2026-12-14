(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
  const setText=(id,text)=>{const n=document.getElementById(id);if(n)n.textContent=text};

  if(SITE.fonts){
    document.documentElement.style.setProperty("--font-heading",'\"'+SITE.fonts.heading+'\", sans-serif');
    document.documentElement.style.setProperty("--font-body",'\"'+SITE.fonts.body+'\", sans-serif');
    const link=document.createElement("link");link.rel="stylesheet";link.href=SITE.fonts.googleFontsUrl;document.head.append(link);
  }
  function applyTheme(theme){
    if(!theme)return;
    const root=document.documentElement;
    const values={"--red-900":theme.primaryDark,"--red-800":theme.primaryDeep,"--red-700":theme.primary,"--red-600":theme.primaryBright,"--yellow":theme.secondary,"--cream":theme.background,"--surface":theme.surface,"--ink":theme.text,"--muted":theme.muted};
    Object.entries(values).forEach(([key,value])=>root.style.setProperty(key,value));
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
  const grid=$("#offer-grid");grid.replaceChildren();
  SITE.offers.items.forEach((item,index)=>{
    const card=el("article","service-card");
    const image=el("img");image.src=item.image;image.alt=item.title;image.loading="lazy";
    const number=el("span","service-card-number",String(index+1).padStart(2,"0"));
    const body=el("div");body.append(el("h3","",item.title),el("p","",item.text));
    card.append(image,number,body);grid.append(card);
  });

  setText("about-eyebrow",SITE.about.eyebrow);
  setText("about-title",SITE.about.title);
  const aboutText=$("#about-text");aboutText.replaceChildren();
  SITE.about.paragraphs.forEach(p=>aboutText.append(el("p","",p)));
  $("#about-image").src=SITE.about.image;

  const features=$("#feature-grid");features.replaceChildren();
  (SITE.features||[]).forEach(feature=>{
    const block=el("article","feature");block.append(el("h3","",feature.title),el("p","",feature.text));features.append(block);
  });

  const gallery=$("#gallery-grid");gallery.replaceChildren();
  (SITE.gallery||[]).forEach(item=>{
    const figure=el("figure");const image=el("img");image.src=item.image;image.alt=item.alt;image.loading="lazy";figure.append(image);gallery.append(figure);
  });

  const address=$("#address");address.replaceChildren();
  SITE.address.forEach((line,index)=>{if(index)address.append(el("br"));address.append(document.createTextNode(line));});
  setText("footer-address","");
  const footerAddress=$("#footer-address");footerAddress.replaceChildren();
  SITE.address.forEach((line,index)=>{if(index)footerAddress.append(el("br"));footerAddress.append(document.createTextNode(line));});
  const phoneLabel=$(".location-phone");if(phoneLabel)phoneLabel.textContent=SITE.phone;
  const hours=$("#hours");hours.replaceChildren();
  SITE.hours.forEach(item=>{const row=el("p");row.append(el("span","",item.days),el("strong","",item.time));hours.append(row)});
  $("#map").src=SITE.mapEmbedUrl;

  const toggle=$(".menu-toggle"),nav=$("#main-nav");
  toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open)});
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));

})();

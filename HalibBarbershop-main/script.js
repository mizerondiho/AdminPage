(function(){
 const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
 const set=(id,text)=>{const n=document.getElementById(id);if(n)n.textContent=text};
 if(SITE.fonts){document.documentElement.style.setProperty("--font-heading",'\"'+SITE.fonts.heading+'\", sans-serif');document.documentElement.style.setProperty("--font-body",'\"'+SITE.fonts.body+'\", sans-serif');const f=document.createElement("link");f.rel="stylesheet";f.href=SITE.fonts.googleFontsUrl;document.head.append(f)}
 function applyTheme(t){if(!t)return;const v={"--red-900":t.primaryDark,"--red-800":t.primaryDeep,"--red-700":t.primary,"--red-600":t.primaryBright,"--yellow":t.secondary,"--cream":t.background,"--surface":t.surface,"--ink":t.text,"--muted":t.muted};Object.entries(v).forEach(([k,val])=>document.documentElement.style.setProperty(k,val))}
 applyTheme(SITE.theme);
 document.title=SITE.name+" | "+SITE.tagline;
 set("brand-wordmark",SITE.brand?.wordmark||SITE.name);set("brand-descriptor",SITE.brand?.descriptor||"");set("footer-wordmark",SITE.brand?.wordmark||SITE.name);set("footer-descriptor",SITE.brand?.descriptor||"");set("year",new Date().getFullYear());
 set("hero-eyebrow",SITE.hero.eyebrow);set("hero-line1",SITE.hero.line1);set("hero-line2",SITE.hero.line2);set("hero-text",SITE.hero.text);$("#hero-image").src=SITE.hero.image;
 $$("[data-phone]").forEach(a=>a.href="tel:+1"+SITE.phone.replace(/\D/g,"").replace(/^1/,""));
 $$("[data-maps]").forEach(a=>a.href=SITE.links.maps);
 set("offers-eyebrow",SITE.offers.eyebrow);set("offers-title",SITE.offers.title);set("offers-subtitle",SITE.offers.subtitle);
 const grid=$("#offer-grid");grid.replaceChildren();
 SITE.offers.items.forEach(item=>{const card=el("article","service-card");const img=el("img");img.src=item.image;img.alt=item.title;img.loading="lazy";const body=el("div");body.append(el("span","service-card-index",item.icon),el("h3","",item.title),el("p","",item.text));card.append(img,body);grid.append(card)});
 set("supplies-eyebrow",SITE.supplies.eyebrow);set("supplies-panel-title",SITE.supplies.title);set("supplies-panel-description",SITE.supplies.description);set("supplies-panel-button",SITE.supplies.buttonText);$("#supplies-panel-image").src=SITE.supplies.image;
 set("supplies-eyebrow-copy",SITE.supplies.eyebrow);set("supplies-title",SITE.supplies.title);set("supplies-description",SITE.supplies.description);set("supplies-button",SITE.supplies.buttonText);$("#supplies-image").src=SITE.supplies.image;
 set("about-eyebrow",SITE.about.eyebrow);set("about-title",SITE.about.title);const about=$("#about-text");about.replaceChildren();SITE.about.paragraphs.forEach(p=>about.append(el("p","",p)));$("#about-image").src=SITE.about.image;
 set("cta-title",SITE.cta.title);set("cta-text",SITE.cta.text);set("cta-button",SITE.cta.buttonText);
 const address=$("#address"),footerAddress=$("#footer-address");address.replaceChildren();footerAddress.replaceChildren();
 SITE.address.forEach((line,index)=>{if(index){address.append(el("br"));footerAddress.append(el("br"))}address.append(document.createTextNode(line));footerAddress.append(document.createTextNode(line))});
 set("location-phone","");const locationPhone=$(".location-phone");if(locationPhone)locationPhone.textContent=SITE.phone;
 const footerPhone=$(".footer-links [data-phone]");if(footerPhone)footerPhone.textContent=SITE.phone;
 const hours=$("#hours");hours.replaceChildren();SITE.hours.forEach(item=>{const row=el("p");row.append(el("span","",item.days),el("strong","",item.time));hours.append(row)});
 $("#map").src=SITE.mapEmbedUrl;
 const toggle=$(".menu-toggle"),nav=$("#main-nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",open)});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
 if(SITE.theme?.palettes?.length){const panel=el("div","palette-panel");panel.style.cssText="position:fixed;right:14px;bottom:72px;z-index:70;display:none;gap:6px;padding:8px;background:var(--surface);box-shadow:0 8px 24px rgb(0 0 0 / 15%)";const trigger=el("button","");trigger.type="button";trigger.textContent="Palette";trigger.style.cssText="position:fixed;right:14px;bottom:14px;z-index:71;border:0;padding:10px;background:var(--red-700);color:var(--surface);font:700 11px system-ui";trigger.addEventListener("click",()=>panel.style.display=panel.style.display==="none"?"flex":"none");SITE.theme.palettes.forEach(p=>{const b=el("button","");b.type="button";b.title=p.name;b.style.cssText="width:32px;height:32px;border:2px solid var(--surface);border-radius:50%;background:"+p.primary;b.addEventListener("click",()=>applyTheme(p));panel.append(b)});document.body.append(panel,trigger)}
})();

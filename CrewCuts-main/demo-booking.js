if (typeof SITE !== "undefined" && SITE.forms?.booking) {
  const style = document.createElement("style");
  style.textContent = `.demo-booking{display:grid;grid-template-columns:.7fr 1.3fr;gap:48px;padding:72px max(24px,calc((100vw - 1180px)/2));background:var(--surface,#fff);border-top:1px solid #d7ddd9}.hero>.demo-booking{grid-column:1/-1;width:100%}.demo-booking h2{margin:0 0 12px;font-size:42px}.demo-booking-copy p{color:#687780}.demo-booking-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.demo-field{display:grid;gap:7px}.demo-field.full{grid-column:1/-1}.demo-field label{font-size:12px;font-weight:800}.demo-field input,.demo-field select,.demo-field textarea{width:100%;min-height:46px;border:1px solid #cad4d8;border-radius:3px;padding:10px 12px;font:inherit}.demo-field textarea{min-height:100px}.demo-submit{grid-column:1/-1;width:max-content;min-height:48px;border:0;border-radius:3px;padding:12px 18px;background:var(--red-700,var(--navy,#183247));color:#fff;font-weight:800;cursor:pointer}.demo-success{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:18px;border:1px solid #86b5a5;background:#edf8f3;color:#244d3f;font-weight:800}.demo-success b{width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:#36a69a;color:#fff;font-size:22px}@media(max-width:720px){.demo-booking,.hero>.demo-booking{grid-template-columns:1fr;padding:58px 20px}.demo-booking h2{font-size:36px}.demo-booking-form{grid-template-columns:1fr}.demo-field.full,.demo-submit{grid-column:1}.demo-submit{width:100%}}`;
  document.head.appendChild(style);
  const config = SITE.forms.booking;
  const section = document.createElement("section");
  section.id = "booking";
  section.className = "demo-booking";
  section.innerHTML = `<div class="demo-booking-copy"><p class="eyebrow">Book a visit</p><h2>Request an appointment</h2><p>Send your preferred service and time. The shop will contact you to confirm availability.</p></div>`;
  const form = document.createElement("form");
  form.className = "demo-booking-form";
  config.fields.forEach(field => {
    const wrap = document.createElement("div");
    wrap.className = "demo-field" + (field.type === "textarea" ? " full" : "");
    const label = document.createElement("label");
    label.textContent = field.label + (field.required ? " (required)" : "");
    let control;
    if (field.type === "textarea") control = document.createElement("textarea");
    else if (field.type === "select") {
      control = document.createElement("select");
      const empty = document.createElement("option");
      empty.textContent = "Please choose";
      empty.value = "";
      control.appendChild(empty);
      (field.options || []).forEach(option => {
        const item = document.createElement("option");
        item.value = option;
        item.textContent = option;
        control.appendChild(item);
      });
    } else control = document.createElement("input");
    if (field.type !== "textarea" && field.type !== "select") control.type = field.type || "text";
    control.name = field.name;
    control.placeholder = field.placeholder || "";
    control.required = Boolean(field.required);
    wrap.append(label, control);
    form.appendChild(wrap);
  });
  const submit = document.createElement("button");
  submit.type = "submit";
  submit.className = "demo-submit";
  submit.textContent = config.submitLabel || "Request Appointment";
  form.appendChild(submit);
  form.onsubmit = event => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    submit.disabled = true;
    submit.textContent = "Sending...";
    setTimeout(() => {
      form.replaceChildren();
      const success = document.createElement("div");
      success.className = "demo-success";
      const check = document.createElement("b");
      check.textContent = "✓";
      const text = document.createElement("span");
      text.textContent = config.successMessage || "Appointment request submitted.";
      success.append(check, text);
      form.appendChild(success);
    }, 500);
  };
  section.appendChild(form);
  const hero = document.querySelector(".hero");
  if (hero) hero.appendChild(section);
  else {
    const footer = document.querySelector("footer");
    (footer ? footer : document.body).appendChild(section);
  }
}

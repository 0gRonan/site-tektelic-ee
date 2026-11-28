(function () {
  var form = document.getElementById("contact-form");
  if (!form || form.dataset.bound) return;
  form.dataset.bound = "1";

  var MSG = {
    required: "See väli on kohustuslik.",
    email: "Sisestage kehtiv e-posti aadress.",
    interest: "Valige vähemalt üks teema.",
    privacy: "Päringu saatmiseks tuleb nõustuda privaatsuspoliitikaga.",
    success: "Aitäh! Teie päring on vastu võetud. Võtame teiega peagi ühendust.",
    mailto: "Avasime teie e-kirja programmi. Saatke kiri ära, et päring meieni jõuaks. Kui aken ei avanenud, kirjutage aadressil ",
    error: "Kahjuks ei õnnestunud päringut saata. Palun proovige uuesti või kirjutage aadressil ",
    sending: "Saadan…"
  };

  var labels = {
    full_name: "Nimi",
    company: "Ettevõte",
    email: "E-post",
    phone: "Telefon",
    prospect_type: "Profiil",
    interest: "Huvitab",
    message: "Kirjeldus",
    quantity_range: "Seadmete arv",
    timeline: "Ajakava",
    privacy_consent: "Privaatsusnõusolek",
    marketing_consent: "Turundusnõusolek"
  };

  var optionLabel = {};
  form.querySelectorAll("select option, .choice").forEach(function (el) {
    if (el.tagName === "OPTION" && el.value) optionLabel[el.value] = el.textContent.trim();
    if (el.classList && el.classList.contains("choice")) {
      var inp = el.querySelector("input");
      var span = el.querySelector("span");
      if (inp && span) optionLabel[inp.value] = span.textContent.trim();
    }
  });

  var wrap = form.closest(".contact-form-wrap") || form.parentElement;
  var submitBtn = form.querySelector('button[type="submit"]');
  var okBox = wrap.querySelector(".form-status-ok");
  var errBox = wrap.querySelector(".form-status-err");
  var defaultSubmit = submitBtn ? submitBtn.textContent : "";

  function hideStatuses() {
    okBox.hidden = true;
    errBox.hidden = true;
    okBox.textContent = "";
    errBox.textContent = "";
  }
  function showOk(t) { hideStatuses(); okBox.hidden = false; okBox.textContent = t; }
  function showErr(t) { hideStatuses(); errBox.hidden = false; errBox.textContent = t; }

  function fieldErrorEl(name) {
    var field = form.querySelector('[name="' + name + '"]');
    if (name === "interest" || name === "privacy_consent") {
      var custom = form.querySelector('.field-error[data-for="' + name + '"]');
      if (custom) return custom;
    }
    if (!field) return null;
    var wrap = field.closest(".field") || field.closest("label") || field.parentElement;
    return wrap ? wrap.querySelector(".field-error") : null;
  }
  function clearErrors() {
    form.querySelectorAll(".field-error").forEach(function (el) {
      el.hidden = true;
      el.textContent = "";
    });
    form.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
    });
  }
  function setError(name, msg) {
    var el = fieldErrorEl(name);
    if (el) { el.hidden = false; el.textContent = msg; }
    var field = form.querySelector('[name="' + name + '"]');
    if (field) field.setAttribute("aria-invalid", "true");
  }

  function interests() {
    return Array.prototype.map.call(
      form.querySelectorAll('input[name="interest"]:checked'),
      function (c) { return c.value; }
    );
  }

  function validate() {
    clearErrors();
    var ok = true;
    function need(name, msg) {
      var el = form.elements[name];
      var val = el && String(el.value || "").trim();
      if (!val) { setError(name, msg || MSG.required); ok = false; }
      return val;
    }
    need("full_name");
    need("company");
    var email = need("email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("email", MSG.email); ok = false;
    }
    need("prospect_type");
    if (!interests().length) { setError("interest", MSG.interest); ok = false; }
    if (!form.elements.privacy_consent.checked) {
      setError("privacy_consent", MSG.privacy); ok = false;
    }
    return ok;
  }

  function payload() {
    var p = {
      lead_type: "quote",
      source: "tektelic.ee",
      full_name: form.elements.full_name.value.trim(),
      company: form.elements.company.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      prospect_type: form.elements.prospect_type.value,
      interest: interests(),
      message: form.elements.message.value.trim(),
      quantity_range: form.elements.quantity_range.value,
      timeline: form.elements.timeline.value,
      privacy_consent: form.elements.privacy_consent.checked,
      marketing_consent: form.elements.marketing_consent.checked,
      page_url: window.location.href,
      referrer_url: document.referrer || ""
    };
    return p;
  }

  function lab(val) { return optionLabel[val] || val; }

  function mailtoBody(p) {
    var lines = [
      "Pakkumispäring tektelic.ee kaudu",
      "",
      labels.full_name + ": " + p.full_name,
      labels.company + ": " + p.company,
      labels.email + ": " + p.email,
      labels.phone + ": " + (p.phone || "—"),
      labels.prospect_type + ": " + lab(p.prospect_type),
      labels.interest + ": " + (p.interest.map(lab).join(", ") || "—"),
      labels.message + ": " + (p.message || "—"),
      labels.quantity_range + ": " + (p.quantity_range ? lab(p.quantity_range) : "—"),
      labels.timeline + ": " + (p.timeline ? lab(p.timeline) : "—"),
      labels.privacy_consent + ": jah",
      labels.marketing_consent + ": " + (p.marketing_consent ? "jah" : "ei"),
      "Leht: " + p.page_url
    ];
    return lines.join("\r\n");
  }

  function toFormData(p) {
    var fd = new FormData();
    Object.keys(p).forEach(function (k) {
      var v = p[k];
      if (Array.isArray(v)) v.forEach(function (item) { fd.append(k, item); });
      else if (typeof v === "boolean") fd.append(k, v ? "yes" : "no");
      else fd.append(k, v);
    });
    return fd;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    hideStatuses();
    if (!validate()) {
      var first = form.querySelector("[aria-invalid], .field-error:not([hidden])");
      if (first) (first.closest(".field") || first).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    // Honeypot: pretend success, do not send.
    if ((form.elements.website && form.elements.website.value || "").trim()) {
      form.hidden = true;
      showOk(MSG.success);
      return;
    }
    var p = payload();
    var endpoint = (form.dataset.endpoint || "").trim();
    var emailTo = (form.dataset.email || "").trim();

    if (!endpoint) {
      var href = "mailto:" + encodeURIComponent(emailTo)
        + "?subject=" + encodeURIComponent("Pakkumispäring (tektelic.ee)")
        + "&body=" + encodeURIComponent(mailtoBody(p));
      window.location.href = href;
      showOk(MSG.mailto + emailTo + ".");
      return;
    }

    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = MSG.sending; }
    fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: toFormData(p)
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      form.hidden = true;
      showOk(MSG.success);
    }).catch(function () {
      showErr(MSG.error + emailTo + ".");
    }).finally(function () {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = defaultSubmit; }
    });
  });
})();

(() => {
  const S = window.SITE || {};
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  /* ── Contact details from config.js ─────────────────────────────────── */
  const phone = S.phone || {};
  const disable = (a, label) => { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); if (label) a.textContent = label; };
  if (phone.dial) $$("[data-call]").forEach((a) => (a.href = `tel:${phone.dial}`));
  else $$("[data-call]").forEach((a) => disable(a));
  if (phone.show) $$("[data-phone]").forEach((el) => (el.textContent = phone.show));
  else $$("[data-phone]").forEach((el) => (el.textContent = "coming soon"));

  const others = (S.otherPhones || []).filter((p) => p.dial);
  $$("[data-other-list]").forEach((li) => {
    if (!others.length) return li.remove();
    others.forEach((p) => { const a = document.createElement("a"); a.href = `tel:${p.dial}`; a.textContent = p.show; li.append(a); });
  });

  const fb = String(S.facebook || "").trim();
  $$("[data-fb]").forEach((a) => (fb ? (a.href = fb) : disable(a, "Facebook: coming soon")));
  const messenger = String(S.messenger || "").trim();
  $$("[data-messenger], [data-send-fb]").forEach((a) => (messenger ? (a.href = messenger) : a.remove()));
  const email = String(S.email || "").trim();
  $$("[data-email]").forEach((a) => (email ? (a.href = `mailto:${email}`) : a.closest("li")?.remove()));

  const loc = S.location || {};
  if (loc.directions) $$("[data-directions]").forEach((a) => (a.href = loc.directions));
  if (loc.waze) $$("[data-waze]").forEach((a) => (a.href = loc.waze));
  $$("[data-map]").forEach((m) => {
    const frame = $("iframe", m);
    if (loc.embed && frame && frame.src !== loc.embed) frame.src = loc.embed;
    frame && frame.addEventListener("load", () => m.classList.add("ld"), { once: true });
  });
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ── Philippine time helpers ────────────────────────────────────────── */
  const H = Object.assign({ days: [1, 2, 3, 4, 5, 6], open: 8, close: 17, lastBooking: 15 }, S.hours);
  const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const fmt = (h) => `${((h + 11) % 12) + 1}:00 ${h < 12 ? "AM" : "PM"}`;
  const manila = (date = new Date()) => {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", year: "numeric", month: "numeric", day: "numeric", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(date);
    const get = (t) => parts.find((p) => p.type === t)?.value;
    return {
      day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")),
      mins: Number(get("hour")) * 60 + Number(get("minute")),
      y: Number(get("year")), m: Number(get("month")), d: Number(get("day")),
    };
  };

  /* ── Live open / closed status ──────────────────────────────────────── */
  const nextOpenDay = (day) => {
    for (let k = 1; k <= 7; k++) { const d = (day + k) % 7; if (H.days.includes(d)) return k === 1 ? "tomorrow" : DAY[d]; }
    return "";
  };
  const status = () => {
    const { day, mins } = manila();
    const openDay = H.days.includes(day);
    const isOpen = openDay && mins >= H.open * 60 && mins < H.close * 60;
    const text = isOpen ? `Open now until ${fmt(H.close)}`
      : openDay && mins < H.open * 60 ? `Closed now. Opens today at ${fmt(H.open)}`
      : `Closed now. Opens ${nextOpenDay(day)} at ${fmt(H.open)}`;
    $$("[data-status]").forEach((el) => { el.classList.toggle("is-open", isOpen); $("[data-status-text]", el).textContent = text; });
  };
  try { status(); setInterval(status, 60000); } catch (e) { /* keep the static hours line */ }

  /* ── Header shadow + phone menu ─────────────────────────────────────── */
  const top = $(".top");
  const onScroll = () => top && top.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = $(".menu-btn");
  if (top && menuBtn) {
    const toggle = (open) => {
      top.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    };
    menuBtn.addEventListener("click", () => toggle(!top.classList.contains("open")));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && top.classList.contains("open")) { toggle(false); menuBtn.focus(); } });
    $$(".nav a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && toggle(false));
  }

  /* ── Skeletons: each image shimmers until it has loaded ─────────────── */
  $$(".photo > img").forEach((img) => {
    const done = () => img.classList.add("ld");
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", done, { once: true }); }
  });

  /* ── Booking ticket ─────────────────────────────────────────────────── */
  const form = $("[data-book]");
  if (form) {
    // Day chips: the next open days, Philippine time. "Today" only while there is time left to come in.
    const daysBox = $("[data-days]", form);
    const now = manila();
    const base = Date.UTC(now.y, now.m - 1, now.d);
    const list = [];
    for (let k = 0; list.length < 4 && k < 14; k++) {
      const dt = new Date(base + k * 864e5);
      const wd = dt.getUTCDay();
      if (!H.days.includes(wd)) continue;
      if (k === 0 && now.mins >= H.lastBooking * 60) continue;
      const full = dt.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }).replace(",", "");
      const label = k === 0 ? "Today" : k === 1 ? "Tomorrow" : `${DAY[wd].slice(0, 3)} ${dt.getUTCDate()}`;
      list.push({ label, value: k <= 1 ? `${label.toLowerCase()} (${full})` : full });
    }
    list.forEach(({ label, value }) => {
      const l = document.createElement("label");
      l.className = "chip-opt";
      l.innerHTML = `<input type="radio" name="day"><span></span>`;
      $("input", l).value = value;
      $("span", l).textContent = label;
      daysBox.append(l);
    });

    const step = $('[data-step="problem"]', form);
    const err = $('[data-err="problem"]', form);
    const toast = $("[data-toast]", form);
    const val = (n) => String(new FormData(form).get(n) || "").trim();

    const message = () => {
      const problems = new FormData(form).getAll("problem");
      const lines = [
        "Hi YMT Auto Repair! I'd like to book a visit.",
        `Problem: ${problems.join(", ")}`,
        `When: ${val("day")}, ${val("time")}`,
      ];
      if (val("car")) lines.push(`Car: ${val("car")}`);
      if (val("name")) lines.push(`Name: ${val("name")}`);
      return lines.join("\n");
    };
    const valid = () => {
      const ok = new FormData(form).getAll("problem").length > 0;
      err.hidden = ok;
      step.classList.toggle("has-err", !ok);
      if (!ok) {
        step.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        setTimeout(() => step.classList.remove("has-err"), 450);
        $("input", step).focus({ preventScroll: true });
      }
      return ok;
    };
    form.addEventListener("change", (e) => { if (e.target.name === "problem" && !err.hidden) valid(); });
    form.addEventListener("submit", (e) => { e.preventDefault(); $("[data-send-sms]", form).click(); });

    // Text: opens the phone's messaging app with the booking already written
    const sms = $("[data-send-sms]", form);
    if (!phone.dial) disable(sms, "Text: coming soon");
    sms.addEventListener("click", (e) => {
      if (!valid()) { e.preventDefault(); return; }
      sms.href = `sms:${phone.dial}?&body=${encodeURIComponent(message())}`;
      toast.textContent = "Opening your messages app. Just press send.";
    });

    // Messenger can't be pre-filled reliably, so copy the booking first
    const fbBtn = $("[data-send-fb]", form);
    fbBtn && fbBtn.addEventListener("click", (e) => {
      if (!valid()) { e.preventDefault(); return; }
      const text = message();
      fbBtn.href = `${messenger}?text=${encodeURIComponent(text)}`;
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => (toast.textContent = "Booking copied. Paste it in Messenger and send."), () => {});
    });

    // "Book this" buttons in the services band tick the matching problem and jump to the ticket
    $$("[data-pick]").forEach((b) => b.addEventListener("click", () => {
      const box = $$('input[name="problem"]', form).find((i) => i.value === b.dataset.pick);
      if (box) box.checked = true;
      err.hidden = true;
      form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setTimeout(() => box && box.focus({ preventScroll: true }), reduce ? 0 : 600);
    }));
  }

  /* ── Dashboard band: warning lights flash on together, like an ignition self-test ── */
  const dashes = $$(".dash");
  if (reduce || !("IntersectionObserver" in window)) dashes.forEach((d) => d.classList.add("lit"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add("testing");
      setTimeout(() => { e.target.classList.remove("testing"); e.target.classList.add("lit"); }, 900);
    }), { threshold: 0.25 });
    dashes.forEach((d) => io.observe(d));
  }

  /* ── Section headings: enter at the centre, then glide into place ───── */
  const heads = $$(".section .head h2");
  if (reduce || !("animate" in Element.prototype)) heads.forEach((h) => h.classList.add("slid"));
  else {
    const slide = (h) => {
      const wrap = h.closest(".wrap") || h.parentElement;
      const r = document.createRange();
      r.selectNodeContents(h);
      const t = r.getBoundingClientRect(), w = wrap.getBoundingClientRect();
      const dx = Math.max(0, w.left + w.width / 2 - (t.left + t.width / 2));
      h.classList.add("slid");
      h.animate([
        { opacity: 0, transform: `translate(${dx}px, 24px)`, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
        { opacity: 1, transform: `translate(${dx}px, 0)`, offset: 0.4, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
        { opacity: 1, transform: "none" },
      ], { duration: 1400, fill: "backwards" });
    };
    const ho = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { ho.unobserve(e.target); slide(e.target); } }), { threshold: 0.5 });
    heads.forEach((h) => ho.observe(h));
  }
})();

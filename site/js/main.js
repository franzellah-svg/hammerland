/* Hammerland — shared behaviour. Settings live in config.js */
(function () {
  const page = document.body.dataset.page || "";
  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  /* ---------- header & footer ---------- */
  const links = [
    ["index.html", "Home", "home"],
    ["portfolio.html", "Portfolio", "portfolio"],
    ["videos.html", "Videos", "videos"],
    ["services.html", "Services & Prices", "services"],
    ["slots.html", "Slots", "slots"],
    ["how-it-works.html", "How it works", "process"],
    ["contact.html", "Commission", "contact"],
  ];
  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="wrap">
        <a class="brand" href="index.html"><b>Hammerland</b><small>by kminiaturepainting</small></a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
        <nav class="nav" id="nav">
          ${links.map(([h, t, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        </nav>
      </div>`;
    const t = header.querySelector(".nav-toggle"), n = header.querySelector(".nav");
    t.addEventListener("click", () => { const o = n.classList.toggle("open"); t.setAttribute("aria-expanded", o); });
  }
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div>
          <a class="brand" href="index.html"><b>Hammerland</b><small>by kminiaturepainting</small></a>
          <p style="margin-top:18px">Commission miniature painting · Shipping worldwide from Italy</p>
        </div>
        <div>
          <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram ${SITE.instagramHandle}</a>
          <p style="margin:10px 0 0">© ${new Date().getFullYear()} Hammerland</p>
        </div>
      </div>`;
  }

  /* ---------- slots ---------- */
  function monthList() {
    const out = [], now = new Date();
    // after this day of the month, the current month is no longer bookable
    const start = now.getDate() > (SITE.lastBookingDay || 20) ? 1 : 0;
    for (let i = start; i < start + SITE.monthsToShow; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const closed = SITE.closed.includes(key);
      const taken = Math.min(SITE.booked[key] || 0, SITE.maxSlotsPerMonth);
      const free = closed ? 0 : SITE.maxSlotsPerMonth - taken;
      out.push({ key, name: MONTHS[d.getMonth()], year: d.getFullYear(), closed, taken, free });
    }
    return out;
  }
  window.HL_months = monthList;

  document.querySelectorAll("[data-slots]").forEach((el) => {
    const limit = parseInt(el.dataset.slots, 10) || SITE.monthsToShow;
    el.innerHTML = monthList().slice(0, limit).map((m) => {
      let cls = "open", status = `${m.free} slots open`;
      if (m.closed) { cls = "closed"; status = "Closed"; }
      else if (m.free === 0) { cls = "full"; status = "Fully booked"; }
      else if (m.free === 1) { cls = "last"; status = "1 slot left"; }
      const pips = m.closed ? "" : Array.from({ length: SITE.maxSlotsPerMonth }, (_, i) =>
        `<span class="pip ${i < m.taken ? "taken" : "free"}"></span>`).join("");
      const inner = `<div class="m">${m.name}</div><div class="y">${m.year}</div>
              <div class="pips">${pips}</div><div class="status">${status}</div>`;
      return m.free > 0
        ? `<a class="slot ${cls}" href="contact.html?slot=${encodeURIComponent(m.name + " " + m.year)}" title="Book ${m.name} ${m.year}">${inner}</a>`
        : `<div class="slot ${cls}">${inner}</div>`;
    }).join("");
  });

  document.querySelectorAll("[data-next-slot]").forEach((el) => {
    const next = monthList().find((m) => m.free > 0);
    el.innerHTML = next ? `Next available slot: <b>${next.name} ${next.year}</b>` : "All slots currently booked — get in touch for the waiting list.";
  });
  document.querySelectorAll("[data-max-slots]").forEach((el) => (el.textContent = SITE.maxSlotsPerMonth));
  document.querySelectorAll("[data-deposit]").forEach((el) => (el.textContent = SITE.depositPercent + "%"));
  document.querySelectorAll("[data-balance]").forEach((el) => (el.textContent = 100 - SITE.depositPercent + "%"));
  document.querySelectorAll("[data-mult]").forEach((el) => (el.textContent = "×" + SITE.multipliers[el.dataset.mult]));

  /* ---------- slot picker in the commission form ---------- */
  const picker = document.querySelector("[data-slot-picker]");
  if (picker) {
    const hidden = document.getElementById("f-month");
    const chosen = document.getElementById("slot-chosen");
    const opts = [{ label: "Flexible", sub: "First free month", status: "Any slot", cls: "open", value: "First available" }]
      .concat(monthList().map((m) => ({
        label: m.name, sub: m.year, value: `${m.name} ${m.year}`,
        cls: m.closed ? "closed" : m.free === 0 ? "full" : m.free === 1 ? "last" : "open",
        status: m.closed ? "Closed" : m.free === 0 ? "Fully booked" : m.free === 1 ? "1 slot left" : `${m.free} slots open`,
        disabled: m.free === 0,
      })));
    picker.innerHTML = opts.map((o, i) => `
      <button type="button" class="slot ${o.cls}${i === 0 ? " selected" : ""}" data-value="${o.value}"
        ${o.disabled ? "disabled" : ""} aria-pressed="${i === 0}">
        <div class="m">${o.label}</div><div class="y">${o.sub}</div>
        <div class="status" style="margin-top:16px">${o.status}</div>
      </button>`).join("");
    const pick = (v) => {
      hidden.value = v;
      chosen.innerHTML = `Selected: <b>${v}</b>`;
      picker.querySelectorAll(".slot").forEach((b) => {
        const on = b.dataset.value === v;
        b.classList.toggle("selected", on); b.setAttribute("aria-pressed", on);
      });
    };
    picker.addEventListener("click", (e) => {
      const b = e.target.closest(".slot");
      if (b && !b.disabled) pick(b.dataset.value);
    });
    // arriving from the Slots page with ?slot=Month%20Year
    const pre = new URLSearchParams(location.search).get("slot");
    if (pre && opts.some((o) => o.value === pre && !o.disabled)) pick(pre);
  }

  /* ---------- price calculator ---------- */
  const calc = document.getElementById("gw-price");
  if (calc) {
    const fmt = (v, cur) => new Intl.NumberFormat("en-IE", { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(v);
    const zone = document.getElementById("ship-zone");
    zone.innerHTML = `<option value="">Collect / no shipping</option>` +
      SITE.shipping.map((s, i) => `<option value="${i}">${s.zone} — ≈ ${fmt(s.eur, "EUR")}</option>`).join("");
    const on = (id) => document.getElementById(id).checked;
    const update = () => {
      const p = parseFloat(calc.value.replace(",", ".")) || 0;
      const pct = (on("add-base") ? SITE.addons.scenicBase : 0) + (on("add-conv") ? SITE.addons.conversion : 0);
      const kit = on("add-kit") ? p : 0;
      const ship = zone.value === "" ? 0 : SITE.shipping[zone.value].eur;
      ["tabletop", "advanced"].forEach((k) => {
        const eur = p * SITE.multipliers[k] * (1 + pct) + kit + ship;
        document.getElementById(`out-${k}`).textContent = fmt(eur, "EUR");
        document.getElementById(`usd-${k}`).textContent = "≈ " + fmt(eur * SITE.usdRate, "USD");
      });
      const parts = ["painting"];
      if (on("add-base")) parts.push("scenic base");
      if (on("add-conv")) parts.push("conversion");
      if (kit) parts.push(`kit (${fmt(kit, "EUR")})`);
      if (ship) parts.push(`shipping to ${SITE.shipping[zone.value].zone} (≈ ${fmt(ship, "EUR")})`);
      document.getElementById("calc-breakdown").textContent =
        `Totals include: ${parts.join(" · ")}. Customs duties outside the EU are not included.`;
    };
    calc.closest(".calc").addEventListener("input", update);
    calc.closest(".calc").addEventListener("change", update);
    update();
  }

  /* ---------- reels: only one plays at a time ---------- */
  const reels = document.querySelectorAll(".reels video");
  reels.forEach((v) => v.addEventListener("play", () => reels.forEach((o) => { if (o !== v) o.pause(); })));

  /* random pick of `n` photos: one per miniature (by title), never the same set
     shown on the previous visit */
  function shuffled(list, n) {
    const key = "hl_last_preview";
    let last = [];
    try { last = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {}
    const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const fresh = mix(list.filter((p) => !last.includes(p.src)));
    const seen = mix(list.filter((p) => last.includes(p.src)));
    const out = [], titles = new Set();
    for (const p of fresh.concat(seen)) {
      if (out.length >= n) break;
      if (titles.has(p.title)) continue;
      titles.add(p.title); out.push(p);
    }
    try { localStorage.setItem(key, JSON.stringify(out.map((p) => p.src))); } catch (e) {}
    return out;
  }

  /* ---------- portfolio + lightbox ---------- */
  const gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    const limit = parseInt(gallery.dataset.gallery, 10) || SITE.portfolio.length;
    const render = (cat) => {
      const featuredOnly = gallery.hasAttribute("data-featured");
      let items = SITE.portfolio
        .filter((p) => !featuredOnly || p.featured)
        .filter((p) => !cat || cat === "all" || p.category === cat);
      if (gallery.hasAttribute("data-shuffle")) items = shuffled(items, limit);
      items = items.slice(0, limit);
      gallery.innerHTML = items.map((p) => `
        <figure tabindex="0" data-src="${p.src}" data-cap="${p.title} — ${p.note}">
          <img src="${p.src}" alt="${p.title}, ${p.note}" loading="lazy">
          <figcaption><b>${p.title}</b><span>${p.note}</span></figcaption>
        </figure>`).join("");
    };
    render("all");
    document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
      document.querySelectorAll(".filters button").forEach((x) => x.classList.remove("active"));
      b.classList.add("active"); render(b.dataset.filter);
    }));

    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = `<img alt=""><div class="cap"></div>
      <button class="lb-close" aria-label="Close">✕</button>
      <button class="lb-prev" aria-label="Previous">‹</button>
      <button class="lb-next" aria-label="Next">›</button>`;
    document.body.appendChild(lb);
    let idx = 0;
    const figs = () => [...gallery.querySelectorAll("figure")];
    const show = (i) => {
      const f = figs(); idx = (i + f.length) % f.length;
      lb.querySelector("img").src = f[idx].dataset.src;
      lb.querySelector(".cap").textContent = f[idx].dataset.cap;
      lb.classList.add("open");
    };
    gallery.addEventListener("click", (e) => { const f = e.target.closest("figure"); if (f) show(figs().indexOf(f)); });
    gallery.addEventListener("keydown", (e) => { if (e.key === "Enter") { const f = e.target.closest("figure"); if (f) show(figs().indexOf(f)); } });
    lb.querySelector(".lb-close").onclick = () => lb.classList.remove("open");
    lb.querySelector(".lb-prev").onclick = () => show(idx - 1);
    lb.querySelector(".lb-next").onclick = () => show(idx + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") lb.classList.remove("open");
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---------- Instagram feed ---------- */
  document.querySelectorAll("[data-ig-feed]").forEach((el) => {
    // data-ig-feed="optional": hide the whole section until a feed ID is set
    if (!SITE.beholdFeedId && el.dataset.igFeed === "optional") {
      el.closest("section").classList.add("hidden");
      return;
    }
    if (SITE.beholdFeedId) {
      if (!document.querySelector("script[data-behold]")) {
        const s = document.createElement("script");
        s.type = "module"; s.src = "https://w.behold.so/widget.js"; s.dataset.behold = "";
        document.head.appendChild(s);
      }
      const w = document.createElement("behold-widget");
      w.setAttribute("feed-id", SITE.beholdFeedId);
      el.appendChild(w);
    }
    const follow = document.createElement("div");
    follow.className = "btn-row";
    follow.style.justifyContent = "center";
    follow.innerHTML = `<a class="btn ghost" href="${SITE.instagram}" target="_blank" rel="noopener">Follow ${SITE.instagramHandle}</a>`;
    el.appendChild(follow);
  });

  /* ---------- contact form: show sourcing details ---------- */
  const sourcing = document.querySelectorAll("input[name=sourcing]");
  const buyNote = document.getElementById("buy-note");
  if (sourcing.length && buyNote) {
    sourcing.forEach((r) => r.addEventListener("change", () => {
      const v = document.querySelector("input[name=sourcing]:checked").value;
      buyNote.classList.toggle("hidden", v === "I'll ship my miniatures");
    }));
  }
})();

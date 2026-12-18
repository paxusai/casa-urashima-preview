/* =====================================================================
   MAIN — content rendering, scroll choreography, interactions
   ===================================================================== */
(function () {
  "use strict";

  const C = window.CASA;
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  const hasGsap = !!(gsap && ST);
  const reduce = root.classList.contains("reduce-motion");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  if (hasGsap) gsap.registerPlugin(ST);
  if (!hasGsap) root.classList.remove("intro");

  /* ---------------- dev / verification ---------------- */
  if (C.devMode) root.classList.add("dev", "show-verify");
  let pending = 0;
  function badge(title) {
    pending++;
    return `<span class="vf" tabindex="0" title="${esc(title)}">verify</span>`;
  }
  const factStatus = {
    ...C.facts,
    hours: C.hours,
    location: C.location,
    contact: C.contact
  };
  if (C.devMode) {
    $$(".vf-anchor[data-fact]").forEach((el) => {
      const f = factStatus[el.dataset.fact];
      if (f && !f.verified) el.outerHTML = badge("To verify — source: " + f.source);
      else el.remove();
    });
  } else $$(".vf-anchor").forEach((el) => el.remove());

  /* ---------------- render: signature ---------------- */
  const track = $(".signature__track");
  C.signature.forEach((d, i) => {
    const el = document.createElement("article");
    el.className = "dish";
    el.innerHTML = `
      <div class="dish__media">
        <div class="dish__img"><div class="ph-slot" data-photo="${d.slug}" data-kind="${d.kind}" data-label="${esc(d.name)}"></div></div>
        <span class="dish__frame" aria-hidden="true"></span>
        ${C.photos[d.slug] ? "" : '<span class="ph__tag dish__tag">Placeholder · photograph to come</span>'}
      </div>
      <div class="dish__body">
        <span class="dish__kanji" aria-hidden="true">${d.kanji}</span>
        <p class="dish__num">${String(i + 1).padStart(2, "0")}</p>
        <h3 class="dish__name">${esc(d.name)}</h3>
        <p class="dish__line">${esc(d.line)}</p>
        <p class="dish__copy">${esc(d.copy)}${!d.verified && C.devMode ? badge("To verify — source: " + d.source) : ""}</p>
        <p class="dish__price">${esc(d.price)}<span>Menu no. ${d.no}</span></p>
        ${C.devMode ? `<span class="dish__src">Source: ${esc(d.source)}</span>` : ""}
        <a class="dish__cta" href="#menu" data-menu-jump="${d.menu}">View on the menu <span aria-hidden="true">→</span></a>
      </div>`;
    track.appendChild(el);
  });
  $(".signature__count").innerHTML = `<b>01</b> / ${String(C.signature.length).padStart(2, "0")}`;

  /* ---------------- render: menu ---------------- */
  const tabs = $(".menu__tabs");
  const panel = $(".menu__panel");
  const note = $(".menu__note");
  if (note) note.textContent = C.menuNote;
  const ink = document.createElement("span");
  ink.className = "menu__ink";
  C.menu.forEach((cat, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "menu__tab";
    b.id = "tab-" + cat.id;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "menu-panel");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.tabIndex = i === 0 ? 0 : -1;
    b.dataset.cat = cat.id;
    b.innerHTML = `<span class="jp" aria-hidden="true">${cat.jp}</span><span>${esc(cat.label)}</span>`;
    tabs.appendChild(b);
  });
  tabs.appendChild(ink);
  panel.id = "menu-panel";

  /* menu rows: the restaurant's own photo of the dish where one exists,
     otherwise the menu number in a small medallion */
  function rowHTML(it) {
    if (it.set) return setHTML(it);
    const ph = it.photo && C.photos[it.photo];
    const lead = ph
      ? `<button type="button" class="mrow__thumb" data-photo="${it.photo}" data-label="${esc(it.name)}" aria-label="View photo: ${esc(it.name)}"><img src="${ph.src}" alt="${esc(ph.alt)}" loading="lazy" decoding="async"></button>`
      : `<span class="mrow__mark" aria-hidden="true">${it.no || "◇"}</span>`;
    return `<article class="mrow${ph ? "" : " mrow--text"}">
      ${lead}
      <div class="mrow__body">
        <h3 class="mrow__head">
          <span class="mrow__name">${ph && it.no ? `<small>${it.no}</small>` : ""}${esc(it.name)}</span>
          <span class="mrow__dots" aria-hidden="true"></span>
          <span class="mrow__price">${esc(it.price)}</span>
        </h3>
        <p class="mrow__desc">${esc(it.desc)}</p>
      </div>
    </article>`;
  }
  function setHTML(it) {
    const ph = C.photos[it.photo];
    return `<article class="mset">
      <div class="mset__media"><img src="${ph.src}" alt="${esc(ph.alt)}" loading="lazy" decoding="async"></div>
      <div class="mset__body">
        <h3 class="mset__title">${esc(it.name)}</h3>
        <p class="mset__price">${esc(it.price)}<small>${esc(it.priceNote)}</small></p>
        <ol class="mset__courses">${it.courses.map((c) => `<li>${esc(c)}</li>`).join("")}</ol>
        <a class="btn btn--gold" href="#reserve"><span>Reserve a Table</span></a>
      </div>
    </article>`;
  }

  let currentCat = null;
  function showCat(id, animate) {
    if (id === currentCat) return;
    currentCat = id;
    const cat = C.menu.find((c) => c.id === id);
    $$(".menu__tab", tabs).forEach((t) => {
      const on = t.dataset.cat === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on) {
        panel.setAttribute("aria-labelledby", t.id);
        ink.style.width = t.offsetWidth - 24 + "px";
        ink.style.transform = `translateX(${t.offsetLeft + 12}px)`;
      }
    });
    const render = () => {
      panel.innerHTML = (cat.note ? `<p class="menu__catnote">${esc(cat.note)}</p>` : "") + cat.items.map(rowHTML).join("");
      if (hasGsap && !reduce && animate) {
        gsap.fromTo($$(".mrow, .mset, .menu__catnote", panel), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.035, ease: "expo.out" });
      }
      if (hasGsap) ST.refresh();
    };
    if (hasGsap && !reduce && animate && panel.children.length) {
      gsap.to($$(".mrow, .mset, .menu__catnote", panel), { autoAlpha: 0, y: -12, duration: 0.25, stagger: 0.01, ease: "power2.in", onComplete: render });
    } else render();
  }
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest(".menu__tab");
    if (b) showCat(b.dataset.cat, true);
  });
  tabs.addEventListener("keydown", (e) => {
    const list = $$(".menu__tab", tabs);
    const i = list.findIndex((t) => t.dataset.cat === currentCat);
    let n = null;
    if (e.key === "ArrowRight") n = (i + 1) % list.length;
    if (e.key === "ArrowLeft") n = (i - 1 + list.length) % list.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = list.length - 1;
    if (n !== null) { e.preventDefault(); list[n].focus(); list[n].scrollIntoView({ block: "nearest", inline: "nearest" }); showCat(list[n].dataset.cat, true); }
  });
  showCat(C.menu[0].id, false);
  window.addEventListener("resize", () => {
    const t = $(`.menu__tab[aria-selected="true"]`, tabs);
    if (t) { ink.style.width = t.offsetWidth - 24 + "px"; ink.style.transform = `translateX(${t.offsetLeft + 12}px)`; }
  });

  /* ---------------- render: gallery + lightbox ---------------- */
  const grid = $(".gallery__grid");
  C.gallery.forEach((g, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `g-item g-item--${g.shape}`;
    b.dataset.index = i;
    b.setAttribute("aria-label", `View larger: ${g.label}${C.photos[g.slug] ? "" : " (placeholder)"}`);
    b.innerHTML = `<div class="ph-slot" data-photo="${g.slug}" data-kind="${g.kind}" data-label="${esc(g.label)}"></div><span class="g-item__cap">${esc(g.label)}</span>`;
    grid.appendChild(b);
  });

  const lb = $(".lightbox");
  const lbStage = $(".lightbox__stage", lb);
  const lbCap = $(".lightbox__cap", lb);
  let lbIndex = 0, lbReturn = null, lbList = C.gallery;
  function lbShow(i, dir) {
    lbIndex = (i + lbList.length) % lbList.length;
    const g = lbList[lbIndex];
    const slot = document.createElement("div");
    slot.className = "ph-slot";
    Object.assign(slot.dataset, { photo: g.slug, kind: g.kind || "pasta", label: g.label, eager: "1" });
    window.CasaArt.fill(slot);
    const old = lbStage.firstElementChild;
    lbStage.appendChild(slot);
    const count = lbList.length > 1 ? `${String(lbIndex + 1).padStart(2, "0")} / ${String(lbList.length).padStart(2, "0")} · ` : "";
    lbCap.innerHTML = `${esc(g.label)}<small>${count}${C.photos[g.slug] ? "Photo: Casa Urashima" : "placeholder"}</small>`;
    if (hasGsap && !reduce) {
      gsap.fromTo(slot, { clipPath: dir < 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0%)", duration: 0.9, ease: "expo.inOut", onComplete: () => old && old.remove() });
      gsap.fromTo($(".ph", slot), { scale: 1.15 }, { scale: 1, duration: 1.4, ease: "expo.out" });
    } else if (old) old.remove();
  }
  function lbOpen(i, list) {
    lbList = list || C.gallery;
    lb.classList.toggle("lightbox--single", lbList.length < 2);
    lbReturn = document.activeElement;
    lb.hidden = false;
    lbShow(i, 1);
    lenis && lenis.stop();
    // fade opacity only: the dialog must stay focusable while it fades in
    if (hasGsap && !reduce) gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
    $(".lightbox__close", lb).focus();
  }
  function lbClose() {
    if (lb.hidden) return;
    let closed = false;
    const done = () => {
      if (closed) return;
      closed = true;
      gsap && gsap.killTweensOf(lb);
      lb.hidden = true; lb.style.opacity = ""; lbStage.innerHTML = "";
      lenis && lenis.start(); lbReturn && lbReturn.focus();
    };
    if (hasGsap && !reduce) {
      gsap.to(lb, { opacity: 0, duration: 0.35, ease: "power2.in", onComplete: done });
      setTimeout(done, 450);   // never leave the dialog open if animation frames are paused
    } else done();
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) lbClose(); });
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".g-item");
    if (b) lbOpen(+b.dataset.index);
  });
  panel.addEventListener("click", (e) => {
    const t = e.target.closest(".mrow__thumb");
    if (t) lbOpen(0, [{ slug: t.dataset.photo, label: t.dataset.label }]);
  });
  $(".lightbox__close", lb).addEventListener("click", lbClose);
  $(".lightbox__prev", lb).addEventListener("click", () => lbShow(lbIndex - 1, -1));
  $(".lightbox__next", lb).addEventListener("click", () => lbShow(lbIndex + 1, 1));
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") lbShow(lbIndex + 1, 1);
    if (e.key === "ArrowLeft") lbShow(lbIndex - 1, -1);
    if (e.key === "Tab") {          // keep focus inside the dialog
      const f = $$("button", lb);
      const idx = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------------- render: hours ---------------- */
  $(".hours__list").innerHTML = C.hours.rows.map((r) => `<dt>${esc(r.day)}${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</dt><dd>${r.times.map((t, i) => `<span${i ? ' class="hours__aside"' : ""}>${esc(t)}</span>`).join("")}</dd>`).join("");

  /* ---------------- placeholders: fill as they approach ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { window.CasaArt.fill(en.target); io.unobserve(en.target); } });
  }, { rootMargin: "800px 0px" });
  $$(".ph-slot").forEach((el) => io.observe(el));

  /* ---------------- dev bar ---------------- */
  $(".devbar__count").textContent = pending;
  $(".devbar__toggle").addEventListener("click", (e) => {
    const on = root.classList.toggle("show-verify");
    e.currentTarget.setAttribute("aria-pressed", on ? "true" : "false");
    e.currentTarget.textContent = on ? "Hide markers" : "Show markers";
  });

  /* ---------------- motion preference ---------------- */
  $$(".motion-toggle").forEach((b) => {
    b.setAttribute("aria-pressed", reduce ? "true" : "false");
    b.textContent = reduce ? "Enable motion" : "Reduce motion";
    b.addEventListener("click", () => {
      try { localStorage.setItem("casa-motion", reduce ? "full" : "reduced"); } catch (e) {}
      location.reload();
    });
  });

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (hasGsap && !reduce && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ST.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    if (root.classList.contains("intro")) lenis.stop();
  }
  function goTo(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 });
    else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    if (a.dataset.menuJump) showCat(a.dataset.menuJump, false);
    if (drawerOpen) closeDrawer();
    goTo(id === "#home" ? 0 : t);
    if (id !== "#home") history.replaceState(null, "", id);
  });

  /* ---------------- nav ---------------- */
  const nav = $(".nav");
  let lastY = 0;
  function onScroll(y) {
    nav.classList.toggle("nav--solid", y > 40);
    const heroEnd = $(".hero").offsetHeight;
    nav.classList.toggle("nav--hidden", y > heroEnd * 1.4 && y > lastY + 2 && !drawerOpen);
    if (y < lastY - 2) nav.classList.remove("nav--hidden");
    lastY = y;
  }
  if (lenis) lenis.on("scroll", (l) => onScroll(l.scroll));
  else window.addEventListener("scroll", () => onScroll(window.scrollY), { passive: true });

  /* ---------------- drawer ---------------- */
  const drawer = $("#drawer");
  const toggle = $(".nav__toggle");
  let drawerOpen = false;
  function openDrawer() {
    drawerOpen = true;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    lenis && lenis.stop();
    if (hasGsap && !reduce) {
      gsap.timeline()
        .to(".drawer__bg", { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" })
        .to(".drawer__links a", { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05, ease: "expo.out" }, 0.35)
        .to(".drawer__foot", { autoAlpha: 1, duration: 0.6 }, 0.6);
    } else {
      $(".drawer__bg").style.clipPath = "none";
      $$(".drawer__links a, .drawer__foot").forEach((el) => { el.style.opacity = 1; el.style.transform = "none"; });
    }
    setTimeout(() => $(".drawer__links a").focus(), 50);
  }
  function closeDrawer() {
    drawerOpen = false;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    drawer.setAttribute("aria-hidden", "true");
    lenis && lenis.start();
    const done = () => drawer.classList.remove("is-open");
    if (hasGsap && !reduce) {
      gsap.timeline({ onComplete: done })
        .to(".drawer__links a, .drawer__foot", { autoAlpha: 0, y: 12, duration: 0.3, stagger: 0.02, ease: "power2.in" })
        .to(".drawer__bg", { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "expo.inOut" }, 0.15)
        .set(".drawer__links a", { y: 24 });
    } else done();
  }
  toggle.addEventListener("click", () => (drawerOpen ? closeDrawer() : openDrawer()));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawerOpen) { closeDrawer(); toggle.focus(); } });

  /* ---------------- reservation request composer ---------------- */
  const form = $(".composer");
  const party = $("#r-party");
  const err = $(".composer__error");
  const dateIn = $("#r-date");
  const today = new Date();
  dateIn.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$(".party__btn", form).forEach((b) => b.addEventListener("click", () => {
    party.value = Math.max(1, Math.min(20, (+party.value || 2) + +b.dataset.step));
  }));
  let via = "whatsapp";
  $$('button[type="submit"]', form).forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = ["r-name", "r-date", "r-time"].map((id) => $("#" + id));
    let bad = null;
    fields.forEach((f) => { const empty = !f.value.trim(); f.setAttribute("aria-invalid", empty ? "true" : "false"); if (empty && !bad) bad = f; });
    if (bad) { err.textContent = "Please add your name, a date and a preferred time."; bad.focus(); return; }
    err.textContent = "";
    const d = new Date(dateIn.value + "T12:00:00");
    const dateStr = d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
    const [hh, mm] = $("#r-time").value.split(":");
    const t = new Date(); t.setHours(+hh, +mm);
    const timeStr = t.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    const n = Math.max(1, +party.value || 2);
    const note = $("#r-note").value.trim();
    const msg = `Hello Casa Urashima,\n\nI would like to request a table for ${n} ${n === 1 ? "guest" : "guests"} on ${dateStr} at ${timeStr}.\n\nName: ${$("#r-name").value.trim()}${note ? "\nNotes: " + note : ""}\n\nPlease let me know if this is available. Thank you!`;
    const url = via === "email"
      ? `mailto:${C.contact.email}?subject=${encodeURIComponent("Table request — " + dateStr)}&body=${encodeURIComponent(msg)}`
      : `https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, via === "email" ? "_self" : "_blank", "noopener");
  });

  /* ---------------- map: load when near ---------------- */
  const iframe = $(".map__iframe");
  new IntersectionObserver((en, obs) => {
    if (en[0].isIntersecting) { iframe.src = iframe.dataset.src; obs.disconnect(); }
  }, { rootMargin: "600px 0px" }).observe(iframe);

  /* ---------------- cursor ---------------- */
  const cursor = $(".cursor");
  if (hasGsap && !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const qx = gsap.quickTo(cursor, "x", { duration: 0.45, ease: "power3" });
    const qy = gsap.quickTo(cursor, "y", { duration: 0.45, ease: "power3" });
    const label = $(".cursor__label");
    window.addEventListener("pointermove", (e) => {
      qx(e.clientX); qy(e.clientY);
      cursor.classList.add("is-on");
      const view = e.target.closest(".g-item");
      const link = !view && e.target.closest("a, button, input, textarea, [role=tab]");
      cursor.classList.toggle("is-view", !!view);
      cursor.classList.toggle("is-link", !!link);
      label.textContent = view ? "View" : "";
      cursor.classList.toggle("on-paper", !!e.target.closest(".paper"));
    });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-on"));
  }

  /* ---------------- words split for section titles ---------------- */
  function splitWords(el) {
    const words = [];
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); return; }
            const m = document.createElement("span");
            m.className = "line-mask";
            m.style.display = "inline-block";
            m.style.verticalAlign = "top";
            const s = document.createElement("span");
            s.className = "c";
            s.textContent = w;
            m.appendChild(s);
            frag.appendChild(m);
            words.push(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("vf")) walk(n);
      });
    };
    walk(el);
    return words;
  }

  /* =====================================================================
     SCROLL CHOREOGRAPHY
     ===================================================================== */
  function choreograph() {
    if (!hasGsap || reduce) return;

    // titles: word-by-word rise
    $$("[data-lines], .sig-intro__title, .gallery__title, .reserve .section-title").forEach((el) => {
      const words = splitWords(el);
      gsap.fromTo(words, { yPercent: 110, rotate: 3 }, {
        yPercent: 0, rotate: 0, duration: 1.3, ease: "expo.out", stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 85%" }
      });
    });

    // gentle fades
    $$("[data-fade], .section-head .eyebrow, .story__head .eyebrow, .sig-intro .eyebrow, .sig-intro__text, .sig-intro__hint, .reserve__text, .reserve__phone, .reserve__alt, .hours, .menu__note, .menu__tabs").forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } });
    });

    // image mask reveals (story, map)
    $$(".reveal-mask").forEach((el) => {
      const inner = el.querySelector(".ph-slot, .map__frame");
      gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%" } })
        .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" })
        .fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 2.2, ease: "expo.out" }, 0.1);
      // slow parallax drift inside the frame
      gsap.fromTo(inner, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // composer slides in
    gsap.fromTo(".composer", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: ".composer", start: "top 85%" } });

    // big vertical kanji drift
    gsap.fromTo(".reserve__kanji", { yPercent: -40 }, { yPercent: -60, ease: "none", scrollTrigger: { trigger: ".reserve", start: "top bottom", end: "bottom top", scrub: true } });

    // counters
    $$("[data-count]").forEach((el) => {
      const o = { v: 0 }, end = +el.dataset.count;
      gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: "top 88%" } });
    });

    // ribbon reacts to scroll velocity
    const rib = $(".ribbon__track");
    let skew = 0;
    ST.create({
      trigger: ".ribbon", start: "top bottom", end: "bottom top",
      onUpdate: (self) => { skew = gsap.utils.clamp(-8, 8, self.getVelocity() / -300); }
    });
    gsap.ticker.add(() => { skew *= 0.9; rib.style.transform = `skewX(${skew.toFixed(2)}deg)`; });

    // story seam grows down into the statement
    gsap.fromTo(".story__seam", { scaleY: 0.4 }, { scaleY: 1.4, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "top 20%", scrub: true } });

    /* ---------- signature: horizontal journey on desktop ---------- */
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const pin = $(".signature__pin");
      const dishes = $$(".dish", track);
      const bar = $(".signature__bar i");
      const count = $(".signature__count b");
      const dist = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: pin, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${self.progress})`;
            const idx = Math.min(dishes.length, Math.max(1, Math.round(self.progress * (dishes.length - 1)) + 1));
            count.textContent = String(idx).padStart(2, "0");
          }
        }
      });
      dishes.forEach((d) => {
        const media = d.querySelector(".dish__media");
        const img = d.querySelector(".dish__img");
        const body = d.querySelectorAll(".dish__num, .dish__name, .dish__line, .dish__copy, .dish__src, .dish__cta");
        const kanji = d.querySelector(".dish__kanji");
        // a dish already on screen when the section pins can't be triggered by the
        // horizontal tween (its start lies before the tween begins), so use the pin itself
        const early = d.offsetLeft < window.innerWidth * 0.85;
        gsap.fromTo(media, { clipPath: "inset(0% 100% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", ease: "expo.inOut", duration: 1.6,
          scrollTrigger: early ? { trigger: pin, start: "top 55%" } : { trigger: d, containerAnimation: tween, start: "left 88%" }
        });
        gsap.fromTo(img, { xPercent: 6, scale: 1.12 }, { xPercent: -6, scale: 1, ease: "none", scrollTrigger: { trigger: d, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        gsap.fromTo(body, { autoAlpha: 0, x: 60 }, {
          autoAlpha: 1, x: 0, duration: 1.2, stagger: 0.08, ease: "expo.out",
          scrollTrigger: early ? { trigger: pin, start: "top 35%" } : { trigger: d, containerAnimation: tween, start: "left 62%" }
        });
        gsap.fromTo(kanji, { yPercent: -40, autoAlpha: 0 }, { yPercent: -80, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: d, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
      return () => gsap.set(track, { clearProps: "transform" });
    });
    mm.add("(max-width: 1023px)", () => {
      $$(".dish", track).forEach((d) => {
        const media = d.querySelector(".dish__media");
        gsap.timeline({ scrollTrigger: { trigger: d, start: "top 80%" } })
          .fromTo(media, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" })
          .fromTo(d.querySelector(".dish__img"), { scale: 1.25 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.1)
          .fromTo(d.querySelectorAll(".dish__num, .dish__name, .dish__line, .dish__copy, .dish__cta"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" }, 0.5);
      });
    });

    /* ---------- gallery ---------- */
    gsap.fromTo(".gallery__band-media", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".gallery__band", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.fromTo(".gallery__band-copy", { y: 80 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".gallery__band", start: "top bottom", end: "bottom top", scrub: true } });
    ST.batch(".g-item", {
      start: "top 90%",
      onEnter: (els) => {
        gsap.fromTo(els, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", stagger: 0.1 });
        gsap.fromTo(els.map((e) => e.querySelector(".ph-slot")), { scale: 1.3 }, { scale: 1, duration: 2, ease: "expo.out", stagger: 0.1, clearProps: "transform" });
      }
    });

    /* ---------- menu cards on first view ---------- */
    ST.create({
      trigger: ".menu__panel", start: "top 85%", once: true,
      onEnter: () => gsap.fromTo($$(".mrow, .mset, .menu__catnote", panel), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.04, ease: "expo.out" })
    });

    /* ---------- active nav link ---------- */
    $$(".nav__links a").forEach((a) => {
      const sec = $(a.getAttribute("href"));
      if (!sec) return;
      ST.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: (s) => a.classList.toggle("is-active", s.isActive) });
    });

    /* ---------- footer waves ---------- */
    gsap.fromTo(".footer__waves", { backgroundPositionX: "0px" }, { backgroundPositionX: "-240px", ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
  }

  /* ---------------- start ---------------- */
  choreograph();
  const actionbar = $(".actionbar");
  window.CasaHero.start({
    reduce: reduce || !hasGsap,
    short: !root.classList.contains("intro"),
    onDone: () => {
      lenis && lenis.start();
      actionbar.classList.add("is-on");
      if (hasGsap) ST.refresh();
    }
  });
  if (location.hash && location.hash.length > 1 && $(location.hash)) {
    window.addEventListener("load", () => setTimeout(() => goTo($(location.hash)), 300));
  }
  $(".year").textContent = new Date().getFullYear();
})();

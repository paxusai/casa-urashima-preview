/* =====================================================================
   ART — labelled placeholder compositions and the ensō brush stroke.
   Placeholders are deliberately abstract (lit ceramics, shoji light,
   fine-line botanicals) so they can never be mistaken for real
   photographs of Casa Urashima dishes or rooms.
   ===================================================================== */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  let uid = 0;

  function seeded(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      h ^= h >>> 16;
      return (h >>> 0) / 4294967296;
    };
  }

  const PAL = {
    pasta:    { bg: "#17120e", light: "#e3a75a", glow: "#f1cf98", plate: "#2a221b", accent: "#e8d3a8", kanji: "麺" },
    seafood:  { bg: "#0e1315", light: "#9fb9b4", glow: "#dbe6de", plate: "#1d2427", accent: "#cdbf95", kanji: "海" },
    meat:     { bg: "#150d0a", light: "#c86a3c", glow: "#efb27a", plate: "#261914", accent: "#e3b27a", kanji: "炙" },
    greens:   { bg: "#10130e", light: "#a9b67a", glow: "#e0e4ba", plate: "#1e2219", accent: "#cbc290", kanji: "菜" },
    dessert:  { bg: "#191413", light: "#e6d2bd", glow: "#f7ecdf", plate: "#27201e", accent: "#d6ab9d", kanji: "甘" },
    drink:    { bg: "#0f0f11", light: "#d9a35a", glow: "#f3d39d", plate: "#1c1b1f", accent: "#c8a868", kanji: "酒" },
    room:     { bg: "#130f0c", light: "#e0a456", glow: "#f6d7a3", accent: "#b89a5c", kanji: "間" },
    exterior: { bg: "#0d1110", light: "#9fb19a", glow: "#e6dcc0", accent: "#b89a5c", kanji: "家" }
  };

  function botanical(x, y, s, rot, color, op) {
    // fine-line sprig: curved stem with paired leaves
    let leaves = "";
    for (let i = 0; i < 5; i++) {
      const t = i / 5;
      const px = t * 150, py = -Math.sin(t * 2.2) * 34;
      const side = i % 2 ? 1 : -1;
      const len = 46 - i * 5;
      leaves += `<path d="M${px} ${py} q ${side * 10} ${-len * .55} ${side * 4} ${-len} q ${-side * 16} ${len * .45} ${-side * 4} ${len} z" transform="rotate(${side * 28 + 8} ${px} ${py})"/>`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot})" fill="none" stroke="${color}" stroke-width="1.1" opacity="${op}" stroke-linecap="round">
      <path d="M-10 6 C 40 -10, 90 -40, 170 -34"/>${leaves}</g>`;
  }

  function palm(x, y, s, color, op) {
    let f = "";
    for (let i = 0; i < 9; i++) {
      const a = -160 + i * 17;
      const r = (a * Math.PI) / 180;
      const ex = Math.cos(r) * 190, ey = Math.sin(r) * 120;
      f += `<path d="M0 0 Q ${ex * .5} ${ey * .5 - 40} ${ex} ${ey + 40}"/>`;
      for (let k = 1; k < 7; k++) {
        const t = k / 7;
        const bx = ex * t, by = (ey + 40) * t - 40 * t * (1 - t) * 2;
        f += `<path d="M${bx} ${by} l ${-8 + i} ${18 + k}"/>`;
      }
    }
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="1" opacity="${op}" stroke-linecap="round">
      <path d="M0 0 C 6 120, -10 260, 10 420"/>${f}</g>`;
  }

  function foodScene(p, rnd, kind, id) {
    const cx = 400 + (rnd() - .5) * 60, cy = 410 + (rnd() - .5) * 40;
    const r = kind === "drink" ? 150 : 250 + rnd() * 20;
    const lx = 18 + rnd() * 20, ly = 8 + rnd() * 14;
    const well = kind === "drink" ? r * .82 : r * (.62 + rnd() * .08);
    const speck = [];
    for (let i = 0; i < 70; i++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r * .98;
      speck.push(`<circle cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" r="${(rnd() * 1.6 + .3).toFixed(2)}" fill="${rnd() > .5 ? "#000" : p.glow}" opacity="${(rnd() * .18 + .04).toFixed(2)}"/>`);
    }
    const sprig = kind === "drink"
      ? ""
      : botanical(cx + r * .55, cy + r * .95, .9 + rnd() * .3, -20 + rnd() * 30, p.accent, .32);
    const waves = kind === "seafood"
      ? `<rect x="0" y="640" width="800" height="160" fill="url(#sw${id})" opacity=".2"/>`
      : "";
    return `
      <defs>
        <radialGradient id="l${id}" cx="${lx}%" cy="${ly}%" r="85%"><stop offset="0" stop-color="${p.light}" stop-opacity=".55"/><stop offset=".45" stop-color="${p.light}" stop-opacity=".1"/><stop offset="1" stop-color="${p.bg}" stop-opacity="0"/></radialGradient>
        <radialGradient id="pl${id}" cx="40%" cy="36%" r="70%"><stop offset="0" stop-color="${p.plate}" stop-opacity="1"/><stop offset=".7" stop-color="${p.bg}"/><stop offset="1" stop-color="#050404"/></radialGradient>
        <radialGradient id="w${id}" cx="50%" cy="50%" r="50%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
        <linearGradient id="rim${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.glow}" stop-opacity=".7"/><stop offset=".45" stop-color="${p.glow}" stop-opacity=".05"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></linearGradient>
        <radialGradient id="sh${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <pattern id="sw${id}" width="60" height="30" patternUnits="userSpaceOnUse"><g fill="none" stroke="${p.accent}" stroke-width="1"><circle cx="30" cy="30" r="27"/><circle cx="30" cy="30" r="20"/><circle cx="30" cy="30" r="13"/><circle cx="0" cy="15" r="27"/><circle cx="0" cy="15" r="20"/><circle cx="60" cy="15" r="27"/><circle cx="60" cy="15" r="20"/></g></pattern>
      </defs>
      <rect width="800" height="800" fill="${p.bg}"/>
      <rect width="800" height="800" fill="url(#l${id})"/>
      ${waves}
      <text x="770" y="770" text-anchor="end" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="330" fill="${p.accent}" opacity=".06">${p.kanji}</text>
      <ellipse cx="${cx + 34}" cy="${cy + 52}" rx="${r * 1.08}" ry="${r * 1.02}" fill="url(#sh${id})"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pl${id})"/>
      ${speck.join("")}
      <circle cx="${cx}" cy="${cy}" r="${well}" fill="url(#w${id})"/>
      <circle cx="${cx}" cy="${cy}" r="${well}" fill="none" stroke="${p.glow}" stroke-opacity=".08"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 1}" fill="none" stroke="url(#rim${id})" stroke-width="2"/>
      ${kind === "drink" ? `<circle cx="${cx}" cy="${cy}" r="${r * .9}" fill="none" stroke="${p.glow}" stroke-opacity=".18"/>` : ""}
      ${sprig}`;
  }

  function roomScene(p, rnd, id) {
    const x0 = 140 + rnd() * 40, x1 = 660 - rnd() * 40, y0 = 90, y1 = 590;
    let lattice = "";
    for (let x = x0; x <= x1 + 1; x += (x1 - x0) / 6) lattice += `<rect x="${x - 4}" y="${y0}" width="8" height="${y1 - y0}"/>`;
    for (let y = y0; y <= y1 + 1; y += (y1 - y0) / 7) lattice += `<rect x="${x0}" y="${y - 3}" width="${x1 - x0}" height="6"/>`;
    return `
      <defs>
        <radialGradient id="g${id}" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="${p.glow}" stop-opacity=".62"/><stop offset=".6" stop-color="${p.light}" stop-opacity=".2"/><stop offset="1" stop-color="${p.bg}" stop-opacity="0"/></radialGradient>
        <linearGradient id="f${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.light}" stop-opacity=".22"/><stop offset="1" stop-color="${p.bg}" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="800" height="800" fill="${p.bg}"/>
      <rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="url(#g${id})"/>
      <g fill="${p.bg}" opacity=".92">${lattice}</g>
      <rect x="${x0 - 14}" y="${y0 - 14}" width="${x1 - x0 + 28}" height="${y1 - y0 + 28}" fill="none" stroke="#2a1f17" stroke-width="16"/>
      <rect x="0" y="${y1 + 14}" width="800" height="${800 - y1}" fill="url(#f${id})"/>
      <rect x="170" y="${y1 + 70}" width="460" height="16" rx="2" fill="#000" opacity=".55"/>
      <text x="770" y="770" text-anchor="end" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="300" fill="${p.accent}" opacity=".05">${p.kanji}</text>`;
  }

  function exteriorScene(p, rnd, id) {
    const hx = 260 + rnd() * 240;
    return `
      <defs>
        <linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0d0d"/><stop offset=".6" stop-color="${p.bg}"/><stop offset="1" stop-color="#1b1a14"/></linearGradient>
        <radialGradient id="m${id}" cx="${hx / 8}%" cy="58%" r="38%"><stop offset="0" stop-color="${p.glow}" stop-opacity=".5"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="800" height="800" fill="url(#s${id})"/>
      <rect width="800" height="800" fill="url(#m${id})"/>
      <circle cx="${620 - rnd() * 80}" cy="${140 + rnd() * 40}" r="26" fill="${p.glow}" opacity=".5"/>
      <path d="M0 560 C 160 470, 300 430, 420 450 S 680 520, 800 500 L 800 800 L 0 800 Z" fill="#070908"/>
      <rect x="${hx}" y="${470}" width="54" height="34" fill="${p.glow}" opacity=".75"/>
      <rect x="${hx + 66}" y="${474}" width="30" height="30" fill="${p.light}" opacity=".45"/>
      ${palm(110 + rnd() * 60, 300, .9, p.accent, .32)}
      <text x="770" y="770" text-anchor="end" font-family="Shippori Mincho B1, serif" font-weight="800" font-size="300" fill="${p.accent}" opacity=".05">${p.kanji}</text>`;
  }

  function heroPlate(id) {
    const rnd = seeded("hero-plate");
    const speck = [];
    for (let i = 0; i < 180; i++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * 296;
      speck.push(`<circle cx="${(300 + Math.cos(a) * d).toFixed(1)}" cy="${(300 + Math.sin(a) * d).toFixed(1)}" r="${(rnd() * 1.5 + .3).toFixed(2)}" fill="${rnd() > .55 ? "#000" : "#f1d9ae"}" opacity="${(rnd() * .2 + .05).toFixed(2)}"/>`);
    }
    return `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="hp${id}" cx="40%" cy="34%" r="72%"><stop offset="0" stop-color="#3a3029"/><stop offset=".45" stop-color="#211b17"/><stop offset=".85" stop-color="#110e0c"/><stop offset="1" stop-color="#070605"/></radialGradient>
        <radialGradient id="hw${id}" cx="50%" cy="50%" r="50%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".92" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></radialGradient>
        <radialGradient id="hl${id}" cx="30%" cy="22%" r="60%"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".34"/><stop offset=".5" stop-color="#e3a75a" stop-opacity=".07"/><stop offset="1" stop-color="#e3a75a" stop-opacity="0"/></radialGradient>
        <linearGradient id="hr${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dcae" stop-opacity=".85"/><stop offset=".35" stop-color="#d8be86" stop-opacity=".15"/><stop offset=".7" stop-color="#d8be86" stop-opacity="0"/><stop offset="1" stop-color="#d8be86" stop-opacity=".12"/></linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#hp${id})"/>
      ${speck.join("")}
      <circle cx="300" cy="300" r="196" fill="url(#hw${id})"/>
      <circle cx="300" cy="300" r="196" fill="none" stroke="#f1d9ae" stroke-opacity=".07" stroke-width="1.5"/>
      <circle cx="300" cy="300" r="298" fill="none" stroke="url(#hr${id})" stroke-width="3"/>
      <circle cx="300" cy="300" r="203" fill="none" stroke="url(#hr${id})" stroke-width="1.2" opacity=".6"/>
      <rect width="600" height="600" fill="url(#hl${id})"/>
      <ellipse cx="205" cy="150" rx="70" ry="26" transform="rotate(-38 205 150)" fill="#fff" opacity=".05"/>
    </svg>`;
  }

  /* Build a placeholder (or real photo, if listed in CASA.photos) inside `el`. */
  function fill(el) {
    if (el.dataset.filled) return;
    el.dataset.filled = "1";
    const slug = el.dataset.photo || "x";
    const kind = el.dataset.kind || "pasta";
    const label = el.dataset.label || "";
    const photos = (window.CASA && window.CASA.photos) || {};
    const wrap = document.createElement("div");
    wrap.className = "ph";

    if (photos[slug]) {
      const ph = photos[slug];
      const img = new Image();
      img.alt = (typeof ph === "string" ? label : ph.alt) || label;
      img.decoding = "async";
      if (el.dataset.eager) img.fetchPriority = "high";
      else img.fetchPriority = "low"; // not lazy: slots start clipped by the reveal, so lazy images may never load
      img.onload = () => img.classList.add("is-loaded");
      img.src = typeof ph === "string" ? ph : ph.src;
      if (img.complete) img.classList.add("is-loaded");
      wrap.classList.add("ph--photo");
      wrap.appendChild(img);
      el.appendChild(wrap);
      return;
    }

    const id = ++uid;
    if (kind === "plate") {
      wrap.innerHTML = heroPlate(id);
    } else {
      const p = PAL[kind] || PAL.pasta;
      const rnd = seeded(slug + kind);
      const body = kind === "room" ? roomScene(p, rnd, id)
        : kind === "exterior" ? exteriorScene(p, rnd, id)
        : foodScene(p, rnd, kind, id);
      wrap.innerHTML = `<svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Placeholder artwork for ${label.replace(/"/g, "")} — photograph to come">${body}
        <text x="400" y="742" text-anchor="middle" font-family="Manrope, sans-serif" font-size="15" font-weight="600" letter-spacing="5" fill="${p.accent}" opacity=".5">${label.toUpperCase().replace(/&/g, "&amp;")}</text></svg>`;
    }
    const tag = document.createElement("span");
    tag.className = "ph__tag";
    tag.innerHTML = 'Placeholder<span class="ph__more">&nbsp;· photograph to come</span>';
    wrap.appendChild(tag);
    el.appendChild(wrap);
  }

  /* ------------------------------------------------------------------
     ENSŌ — a single brush stroke, generated as a variable-width ribbon
     and revealed by animating a stroke mask along its centre line.
     ------------------------------------------------------------------ */
  function enso(svg) {
    const rnd = seeded("enso-casa");
    const C = 300, R = 252, N = 220, W = 30;
    const a0 = (-112 * Math.PI) / 180, sweep = (334 * Math.PI) / 180;
    const outer = [], inner = [], mid = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const a = a0 + sweep * t;
      const r = R + 7 * Math.sin(t * 6.1 + 1.2) + 3 * Math.sin(t * 17.3) - 6 * t;
      const press = Math.min(1, t / 0.035);
      const lift = 1 - 0.82 * Math.pow(t, 1.5);
      const w = W * press * lift * (0.9 + 0.1 * Math.sin(t * 40)) + 1.2;
      const ca = Math.cos(a), sa = Math.sin(a);
      outer.push([C + ca * (r + w / 2), C + sa * (r + w / 2)]);
      inner.push([C + ca * (r - w / 2), C + sa * (r - w / 2)]);
      mid.push([C + ca * r, C + sa * r]);
    }
    const pts = (arr) => arr.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L ");
    const ribbon = `M ${pts(outer)} L ${pts(inner.slice().reverse())} Z`;
    const spine = `M ${pts(mid)}`;

    // dry-brush streaks
    let streaks = "";
    for (let k = 0; k < 7; k++) {
      const off = (rnd() - .5) * W * .7;
      const tStart = .25 + rnd() * .35;
      const seg = [];
      for (let i = Math.floor(tStart * N); i <= N; i++) {
        const t = i / N;
        const a = a0 + sweep * t;
        const r = R + 7 * Math.sin(t * 6.1 + 1.2) + 3 * Math.sin(t * 17.3) - 6 * t + off * (1 - t);
        seg.push([C + Math.cos(a) * r, C + Math.sin(a) * r]);
      }
      const dash = `${(10 + rnd() * 30).toFixed(0)} ${(4 + rnd() * 14).toFixed(0)} ${(2 + rnd() * 10).toFixed(0)} ${(6 + rnd() * 20).toFixed(0)}`;
      streaks += `<path d="M ${pts(seg)}" stroke-dasharray="${dash}" stroke-width="${(0.8 + rnd() * 1.8).toFixed(1)}"/>`;
    }

    svg.innerHTML = `
      <defs>
        <linearGradient id="ensoGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f3dfb0"/><stop offset=".3" stop-color="#d8be86"/>
          <stop offset=".62" stop-color="#a7884f"/><stop offset="1" stop-color="#6e5a33"/>
        </linearGradient>
        <filter id="ensoRough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="4"/>
          <feDisplacementMap in="SourceGraphic" scale="7"/>
        </filter>
        <mask id="ensoMask" maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="600">
          <path class="enso__spine" d="${spine}" fill="none" stroke="#fff" stroke-width="${W * 2.4}" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="0"/>
        </mask>
      </defs>
      <g mask="url(#ensoMask)">
        <g filter="url(#ensoRough)">
          <path d="${ribbon}" fill="url(#ensoGold)"/>
          <circle cx="${outer[0][0] * .5 + inner[0][0] * .5}" cy="${outer[0][1] * .5 + inner[0][1] * .5}" r="${W * .52}" fill="#e9d29e"/>
          <g fill="none" stroke="#0b0a09" stroke-linecap="round" opacity=".55">${streaks}</g>
        </g>
      </g>`;
    return svg.querySelector(".enso__spine");
  }

  window.CasaArt = { fill, enso };
})();

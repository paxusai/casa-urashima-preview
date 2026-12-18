/* =====================================================================
   OPENER — "Tamatebako", after the tale of Urashima Tarō
   1. We sink below the surface: gold seigaiha waves drift up past us,
      light falls from above, bubbles rise, schools of fish dart by.
   2. A sea turtle, drawn in a single gold line, glides up from the deep
      and settles at the centre of the screen.
   3. Its kikkō shell becomes the lacquered treasure box — 浦島 — tied
      with a beni cord.
   4. The cord unties, the lid parts on a seam of light, and a breath of
      smoke rolls out over the restaurant (the hero's own smoke and light
      take over beneath it).
   Lightweight: one 2D canvas (bubbles, fish, smoke), inline SVG, and
   transform/opacity tweens. Everything stops once the opener is gone.
   ===================================================================== */
(function () {
  "use strict";

  const CY = 0.46; // vertical centre of the composition, matches --cy in CSS
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------------- the turtle (top view, head up) ---------------- */
  const TURTLE = `
<svg class="opener__turtle" viewBox="0 0 200 240" aria-hidden="true">
  <g class="tt-fin tt-fin--fl"><path class="tt-line" pathLength="1" d="M64,84 C44,66 20,58 6,64 C16,80 36,98 58,104"/><path class="tt-line tt-fine" pathLength="1" d="M58,90 C42,80 26,72 14,68"/></g>
  <g class="tt-fin tt-fin--fr"><path class="tt-line" pathLength="1" d="M136,84 C156,66 180,58 194,64 C184,80 164,98 142,104"/><path class="tt-line tt-fine" pathLength="1" d="M142,90 C158,80 174,72 186,68"/></g>
  <g class="tt-fin tt-fin--bl"><path class="tt-line" pathLength="1" d="M66,168 C54,174 46,186 48,198 C60,194 72,186 80,178"/></g>
  <g class="tt-fin tt-fin--br"><path class="tt-line" pathLength="1" d="M134,168 C146,174 154,186 152,198 C140,194 128,186 120,178"/></g>
  <path class="tt-line" pathLength="1" d="M95,191 Q100,207 105,191"/>
  <path class="tt-line tt-head" pathLength="1" d="M88,66 C85,52 90,38 100,36 C110,38 115,52 112,66"/>
  <path class="tt-line tt-fine" pathLength="1" d="M94,52 Q100,48 106,52"/>
  <circle class="tt-eye" cx="93" cy="45" r="1.9"/><circle class="tt-eye" cx="107" cy="45" r="1.9"/>
  <path class="tt-line tt-shell" pathLength="1" d="M100,62 C134,62 152,92 152,126 C152,162 130,188 100,194 C70,188 48,162 48,126 C48,92 66,62 100,62 Z"/>
  <path class="tt-line tt-fine" pathLength="1" d="M100,72 C127,72 142,97 142,126 C142,156 124,178 100,183 C76,178 58,156 58,126 C58,97 73,72 100,72 Z"/>
  <path class="tt-line" pathLength="1" d="M90,81 L110,81 L117,96 L110,111 L90,111 L83,96 Z"/>
  <path class="tt-line" pathLength="1" d="M90,111 L110,111 L117,126 L110,141 L90,141 L83,126 Z"/>
  <path class="tt-line" pathLength="1" d="M90,141 L110,141 L117,156 L110,171 L90,171 L83,156 Z"/>
  <path class="tt-line tt-fine" pathLength="1" d="M117,96 L131,90 M117,126 L142,126 M117,156 L132,163 M83,96 L69,90 M83,126 L58,126 M83,156 L68,163 M100,72 L100,81 M100,171 L100,183"/>
</svg>`;

  /* ---------------- the treasure box (a kikkō hexagon) ---------------- */
  const half = (r, s) => {
    const h = (r * 0.866).toFixed(2), k = r * 0.5 * s;
    return `M${-h},0 L${-h},${k} L0,${r * s} L${h},${k} L${h},0`;
  };
  const BOX = `
<svg class="opener__box" viewBox="-110 -110 220 220" aria-hidden="true">
  <g class="ob-lid"><path class="ob-out" pathLength="1" d="${half(100, -1)}"/><path class="ob-in" pathLength="1" d="${half(88, -1)}"/></g>
  <g class="ob-base"><path class="ob-out" pathLength="1" d="${half(100, 1)}"/><path class="ob-in" pathLength="1" d="${half(88, 1)}"/></g>
  <g class="ob-knot">
    <path class="ob-loop" d="M0,101 C-5,92 -21,91 -21,100 C-21,108 -8,107 0,101 Z"/>
    <path class="ob-loop" d="M0,101 C5,92 21,91 21,100 C21,108 8,107 0,101 Z"/>
    <path class="ob-tassel" d="M-2,104 C-4,114 -7,123 -8,136"/>
    <path class="ob-tassel" d="M2,104 C4,114 7,123 8,136"/>
    <circle class="ob-bead" cx="0" cy="101.5" r="3.6"/>
  </g>
</svg>`;

  const RIPPLE = `<svg class="opener__ripple" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="96"/><circle r="96"/><circle r="96"/></svg>`;

  /* ---------------- canvas: bubbles, fish, smoke ---------------- */
  function makePuff(size) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const blob = (x, y, r, a) => {
      const grd = g.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, `rgba(244,236,222,${a})`);
      grd.addColorStop(0.5, `rgba(236,222,198,${a * 0.42})`);
      grd.addColorStop(1, "rgba(236,222,198,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, size, size);
    };
    blob(size / 2, size / 2, size * 0.5, 0.5);
    for (let i = 0; i < 6; i++) {
      const a = rnd(0, 6.28), d = rnd(0.05, 0.2) * size;
      blob(size / 2 + Math.cos(a) * d, size / 2 + Math.sin(a) * d, size * rnd(0.14, 0.26), 0.14);
    }
    return c;
  }

  function FX(canvas, smokeCanvas, isMobile) {
    const ctx = canvas.getContext("2d");
    const sctx = smokeCanvas.getContext("2d");
    const SR = 0.5; // smoke is soft: draw it at half resolution and let CSS scale it up
    const st = { bubbles: 0, schoolA: 0, schoolB: 0, smoke: 1 };
    let W = 1, H = 1, M = 1, D = 1;
    function resize() {
      D = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
      W = canvas.clientWidth || window.innerWidth;
      H = canvas.clientHeight || window.innerHeight;
      M = Math.min(W, H);
      canvas.width = Math.round(W * D);
      canvas.height = Math.round(H * D);
      smokeCanvas.width = Math.round(W * SR);
      smokeCanvas.height = Math.round(H * SR);
    }
    resize();

    const bubbles = Array.from({ length: isMobile ? 14 : 28 }, () => ({
      x: Math.random(), y: rnd(0.3, 1.35), r: rnd(1, 3.4), sp: rnd(0.05, 0.15), ph: rnd(0, 6.28), sw: rnd(0.004, 0.012), a: rnd(0.25, 0.6)
    }));

    const school = (n, o) => Object.assign(o, {
      fish: Array.from({ length: n }, () => ({
        R: rnd(0.015, 0.1), ph: rnd(0, 6.28), w: rnd(0.7, 1.4) * (Math.random() < 0.5 ? -1 : 1), lag: rnd(0, 0.08),
        L: rnd(o.L[0], o.L[1]), a: rnd(0.5, 0.9) * o.alpha, wag: rnd(0, 6.28), px: null, py: null, ang: o.dir < 0 ? Math.PI : 0
      }))
    });
    const schools = [
      school(isMobile ? 8 : 13, { key: "schoolA", dir: -1, y0: 0.26, y1: 0.5, amp: 0.05, L: [0.022, 0.034], alpha: 1 }),
      school(isMobile ? 6 : 10, { key: "schoolB", dir: 1, y0: 0.78, y1: 0.64, amp: 0.04, L: [0.013, 0.02], alpha: 0.5 })
    ];

    const puffs = [0, 1, 2].map(() => makePuff(isMobile ? 128 : 192));
    let smoke = [];
    function burst() {
      const n = isMobile ? 34 : 60, cx = W / 2, cy = H * CY;
      smoke = [];
      for (let i = 0; i < n; i++) {
        const a = rnd(0, Math.PI * 2), sp = rnd(0.35, 2.1) * (W > H ? 1.25 : 1);
        smoke.push({
          x: cx + Math.cos(a) * M * rnd(0, 0.06), y: cy + Math.sin(a) * M * rnd(0, 0.04),
          vx: Math.cos(a) * sp * M * (W > H ? 1.3 : 0.85), vy: Math.sin(a) * sp * M * (W > H ? 0.6 : 1.1) - M * 0.1,
          s0: M * rnd(0.14, 0.26), g: rnd(2.4, 4.2), r: rnd(0, 6.28), vr: rnd(-0.6, 0.6),
          a: rnd(0.22, 0.46), img: puffs[i % 3], life: 0
        });
      }
    }

    function drawFish(f, x, y, t) {
      const L = Math.max(f.L * M, 7), tw = Math.sin(t * 14 + f.wag) * L * 0.09;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(f.ang);
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.moveTo(L * 0.5, 0);
      ctx.quadraticCurveTo(L * 0.12, -L * 0.25, -L * 0.3, -L * 0.04);
      ctx.lineTo(-L * 0.62, -L * 0.2 + tw);
      ctx.lineTo(-L * 0.5, tw * 0.5);
      ctx.lineTo(-L * 0.62, L * 0.2 + tw);
      ctx.lineTo(-L * 0.3, L * 0.04);
      ctx.quadraticCurveTo(L * 0.12, L * 0.25, L * 0.5, 0);
      ctx.fill();
      ctx.restore();
    }

    let running = false, last = 0, t = 0;
    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now; t += dt;
      ctx.setTransform(D, 0, 0, D, 0, 0);
      ctx.clearRect(0, 0, W, H);

      /* bubbles */
      if (st.bubbles > 0.01) {
        ctx.lineWidth = 1;
        for (const b of bubbles) {
          b.y -= b.sp * dt * (M / H);
          if (b.y < -0.05) { b.y = 1.05; b.x = Math.random(); }
          const x = (b.x + Math.sin(t * 1.6 + b.ph) * b.sw) * W, y = b.y * H, r = b.r * (M / 700 + 0.6);
          ctx.globalAlpha = b.a * st.bubbles * Math.min(1, (1 - b.y) * 3);
          ctx.strokeStyle = "#d8be86";
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(x - r * 0.35, y - r * 0.35, r * 0.28, 0, Math.PI * 2);
          ctx.fillStyle = "#f2ebdf"; ctx.fill();
        }
      }

      /* fish */
      ctx.fillStyle = "#d8be86";
      for (const s of schools) {
        const p = st[s.key];
        if (p <= 0 || p >= 1.12) continue;
        for (const f of s.fish) {
          const q = p - f.lag;
          if (q < 0 || q > 1) { f.px = null; continue; }
          const cx = s.dir < 0 ? W * (1.15 - 1.32 * q) : W * (-0.15 + 1.32 * q);
          const cy = H * (s.y0 + (s.y1 - s.y0) * q + s.amp * Math.sin(q * Math.PI * 2));
          const a = f.ph + t * f.w;
          const x = cx + Math.cos(a) * f.R * M, y = cy + Math.sin(a) * f.R * M * 0.5;
          if (f.px !== null) {
            const dx = x - f.px, dy = y - f.py;
            if (dx * dx + dy * dy > 0.01) {
              let d = Math.atan2(dy, dx) - f.ang;
              d = Math.atan2(Math.sin(d), Math.cos(d));
              f.ang += d * Math.min(1, dt * 9);
            }
          }
          f.px = x; f.py = y;
          drawFish(f, x, y, t);
        }
      }

      /* smoke from the box */
      sctx.setTransform(SR, 0, 0, SR, 0, 0);
      sctx.clearRect(0, 0, W, H);
      if (smoke.length && st.smoke > 0.003) {
        const k = Math.exp(-2.1 * dt);
        for (const p of smoke) {
          p.vx *= k; p.vy = p.vy * k - M * 0.05 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.life += dt;
          const size = p.s0 * (1 + (p.g - 1) * (1 - Math.exp(-p.life * 1.25)));
          sctx.globalAlpha = p.a * Math.min(1, p.life / 0.15) * st.smoke;
          sctx.save();
          sctx.translate(p.x, p.y); sctx.rotate(p.r);
          sctx.drawImage(p.img, -size / 2, -size / 2, size, size);
          sctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    function start() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
    function stop() {
      running = false; smoke = [];
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
    }

    return { st, burst, resize, start, stop };
  }

  /* ---------------- choreography ---------------- */
  function build(tl, o) {
    const gsap = o.gsap, isMobile = o.isMobile;
    const el = document.querySelector(".opener");
    if (!el) return null;
    const q = (s) => el.querySelector(s);
    const qa = (s) => el.querySelectorAll(s);

    q(".opener__swimmer").insertAdjacentHTML("beforeend", TURTLE);
    q(".opener__mark").insertAdjacentHTML("afterbegin", BOX);
    q(".opener__deep").insertAdjacentHTML("beforeend", RIPPLE);

    const deep = q(".opener__deep"), rays = q(".opener__rays"), waves = qa(".opener__waves");
    const swimmer = q(".opener__swimmer"), lines = qa(".tt-line"), eyes = qa(".tt-eye"), shell = q(".tt-shell");
    const mark = q(".opener__mark"), kanji = q(".opener__kanji");
    const outs = qa(".ob-out"), ins = qa(".ob-in"), lid = q(".ob-lid"), base = q(".ob-base");
    const knot = q(".ob-knot"), loops = qa(".ob-loop"), tassels = qa(".ob-tassel"), bead = q(".ob-bead");
    const ripples = qa(".opener__ripple circle");
    const name = q(".opener__name"), place = q(".opener__place");
    const tale = q(".opener__tale"), span = q(".opener__span"), spanLine = q(".opener__span i"), spanEnd = q(".opener__span b");
    const glow = q(".opener__glow"), flare = q(".opener__flare");
    const fx = FX(q(".opener__fx"), q(".opener__smoke"), isMobile);
    spanEnd.textContent = new Date().getFullYear();

    const onResize = () => fx.resize();
    window.addEventListener("resize", onResize);

    /* the turtle's path: up out of the lower-left deep, settling at centre */
    function swimAt(p) {
      const W = window.innerWidth, H = window.innerHeight;
      const P = [[-0.14 * W, 1.12 * H], [0.12 * W, 0.5 * H], [0.4 * W, 0.72 * H], [0.5 * W, CY * H]];
      const u = 1 - p;
      const x = u * u * u * P[0][0] + 3 * u * u * p * P[1][0] + 3 * u * p * p * P[2][0] + p * p * p * P[3][0];
      const y = u * u * u * P[0][1] + 3 * u * u * p * P[1][1] + 3 * u * p * p * P[2][1] + p * p * p * P[3][1];
      const dx = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * p * (P[2][0] - P[1][0]) + 3 * p * p * (P[3][0] - P[2][0]);
      const dy = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * p * (P[2][1] - P[1][1]) + 3 * p * p * (P[3][1] - P[2][1]);
      const rot = (Math.atan2(dy, dx) * 180) / Math.PI + 90 + Math.sin(p * Math.PI * 6) * 3;
      return { x, y, rot };
    }
    const swim = { p: 0 };
    const placeTurtle = () => {
      const s = swimAt(swim.p);
      gsap.set(swimmer, { x: s.x, y: s.y, rotation: s.rot, scale: 1.22 - 0.3 * swim.p });
    };

    /* initial states */
    gsap.set(mark, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
    gsap.set([...lines, ...outs, ...ins], { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(eyes, { autoAlpha: 0 });
    gsap.set(outs, { fillOpacity: 0 });
    gsap.set(loops, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(bead, { scale: 0, transformOrigin: "50% 50%" });
    gsap.set(tassels, { autoAlpha: 0, y: -6 });
    gsap.set(kanji, { clipPath: "inset(0% 0% 100% 0%)" });
    gsap.set([name, place, tale, span], { autoAlpha: 0 });
    gsap.set(spanLine, { scaleX: 0, transformOrigin: "0% 50%" });
    gsap.set(spanEnd, { autoAlpha: 0 });
    gsap.set(ripples, { scale: 0.15, autoAlpha: 0, transformOrigin: "50% 50%" });
    placeTurtle();

    /* flippers paddle the whole way (killed with the opener) */
    const fins = gsap.timeline({ repeat: -1, yoyo: true, paused: true, defaults: { duration: 0.9, ease: "sine.inOut" } })
      .fromTo(".tt-fin--fl", { rotation: 10, svgOrigin: "62 92" }, { rotation: -26, svgOrigin: "62 92" }, 0)
      .fromTo(".tt-fin--fr", { rotation: -10, svgOrigin: "138 92" }, { rotation: 26, svgOrigin: "138 92" }, 0)
      .fromTo(".tt-fin--bl", { rotation: -8, svgOrigin: "72 174" }, { rotation: 12, svgOrigin: "72 174" }, 0.15)
      .fromTo(".tt-fin--br", { rotation: 8, svgOrigin: "128 174" }, { rotation: -12, svgOrigin: "128 174" }, 0.15);

    const T = { swim: 0.3, arrive: 2.2, hex: 2.15, kanji: 2.5, name: 2.6, knot: 2.95, untie: 3.55, split: 3.9, open: 4.1 };

    tl.call(() => { fx.start(); fins.play(); }, null, 0)
      /* 1 — into the sea */
      .to(rays, { opacity: 1, duration: 1.6, ease: "power2.out" }, 0.05)
      .fromTo(waves[0], { y: 0 }, { y: () => -window.innerHeight * 1.8, duration: 3.6, ease: "power1.inOut" }, 0)
      .fromTo(waves[1], { y: 0 }, { y: () => -window.innerHeight * 1.8, duration: 2.7, ease: "power1.inOut" }, 0.1)
      .to(fx.st, { bubbles: 1, duration: 0.9, ease: "power1.out" }, 0.1)
      .to(fx.st, { schoolA: 1.12, duration: 2.7, ease: "sine.inOut" }, 0.3)
      .to(fx.st, { schoolB: 1.12, duration: 3.2, ease: "none" }, 0.1)
      .to([tale, span], { autoAlpha: 1, duration: 1, ease: "power2.out" }, 0.4)
      .to(spanLine, { scaleX: 1, duration: 3.1, ease: "power2.inOut" }, 0.3)
      .to(spanEnd, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, 3.2)

      /* 2 — the turtle */
      .to(swimmer, { autoAlpha: 1, duration: 0.4, ease: "none" }, T.swim)
      .to(swim, { p: 1, duration: T.arrive - T.swim, ease: "power1.inOut", onUpdate: placeTurtle }, T.swim)
      .to(lines, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", stagger: 0.03 }, T.swim + 0.05)
      .to(eyes, { autoAlpha: 1, duration: 0.4 }, T.swim + 0.9)
      .to(shell, { fillOpacity: 1, duration: 1 }, T.swim + 0.7)

      /* 3 — the shell becomes the treasure box */
      .to(swimmer, { scale: 0.4, rotation: 0, autoAlpha: 0, duration: 0.75, ease: "power2.in" }, T.arrive - 0.05)
      .to(glow, { opacity: 0.55, duration: 0.5, ease: "power2.out" }, T.arrive - 0.1)
      .to(glow, { opacity: 0.12, duration: 1.2, ease: "power2.inOut" }, T.arrive + 0.45)
      .to(ripples, { scale: 1, autoAlpha: 0.5, duration: 0.5, ease: "power1.out", stagger: 0.22 }, T.arrive)
      .to(ripples, { scale: 1.9, autoAlpha: 0, duration: 1.5, ease: "power2.out", stagger: 0.22 }, T.arrive + 0.35)
      .to(outs, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, T.hex)
      .to(ins, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, T.hex + 0.15)
      .to(outs, { fillOpacity: 1, duration: 0.9, ease: "power1.out" }, T.hex + 0.5)
      .to(kanji, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut" }, T.kanji)
      .fromTo(name, { autoAlpha: 0, letterSpacing: "1.1em" }, { autoAlpha: 1, letterSpacing: ".62em", duration: 0.9, ease: "power3.out" }, T.name)
      .to(place, { autoAlpha: 1, duration: 0.9, ease: "power2.out" }, T.name + 0.3)
      .to(loops, { scale: 1, duration: 0.5, ease: "back.out(2.2)", stagger: 0.06 }, T.knot)
      .to(bead, { scale: 1, duration: 0.4, ease: "back.out(3)" }, T.knot + 0.08)
      .to(tassels, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }, T.knot + 0.12)
      .to(mark, { scale: 1.035, duration: 1.4, ease: "sine.inOut" }, T.hex + 0.4)

      /* 4 — untie, open, smoke */
      .to(loops, { scale: 0, duration: 0.35, ease: "power2.in", stagger: 0.04 }, T.untie)
      .to(bead, { scale: 0, duration: 0.3, ease: "power2.in" }, T.untie + 0.05)
      .to(tassels, { y: 26, autoAlpha: 0, duration: 0.5, ease: "power2.in" }, T.untie)
      .to([kanji, name, place], { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, T.untie + 0.12)
      .to([tale, span], { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, T.untie + 0.1)
      .to(glow, { opacity: 1, duration: 0.45, ease: "power2.in" }, T.split - 0.3)
      .to(flare, { scaleX: 1, duration: 0.55, ease: "expo.out" }, T.split - 0.08)
      .to(lid, { y: -38, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, T.split)
      .to(base, { y: 38, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, T.split)
      .call(fx.burst, null, T.split + 0.02)
      .addLabel("open", T.open)
      .to(flare, { scaleY: 70, autoAlpha: 0, duration: 0.9, ease: "power2.out" }, T.split + 0.4)
      .to(deep, { autoAlpha: 0, duration: 0.9, ease: "power2.inOut" }, T.open + 0.05)
      .to(glow, { opacity: 0, duration: 1.3, ease: "power2.inOut" }, T.open + 0.2)
      .to(fx.st, { smoke: 0, duration: 1.6, ease: "power1.inOut" }, T.open + 0.55)
      .call(hide, null, T.open + 2.25);

    let hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      fins.kill();
      fx.stop();
      window.removeEventListener("resize", onResize);
      gsap.set(el, { display: "none" });
    }
    function fadeOut() {
      gsap.to(el, { autoAlpha: 0, duration: 0.45, ease: "power2.out", onComplete: hide });
    }

    return { el, hide, fadeOut };
  }

  window.CasaOpener = { build };
})();

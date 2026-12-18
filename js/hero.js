/* =====================================================================
   HERO — cinematic opening
   1. Tamatebako opener (js/opener.js): a gold sea turtle becomes the
      treasure box of Urashima; it opens in a breath of smoke.
   2. WebGL scene: a beam of warm light travels out of the darkness to
      the plate; smoke drifts through it; a sea of gold seigaiha waves
      rolls in toward the viewer beneath a glowing horizon.
   3. Gold dust with depth-of-field, mouse-driven parallax and light.
   4. On scroll, sliding fusuma doors close over the scene.
   ===================================================================== */
(function () {
  "use strict";

  const VERT = "attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }";

  const FRAG = `
#ifdef GL_OES_standard_derivatives
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform vec2  uFocus;
uniform float uRadius;
uniform float uReveal;
uniform float uScroll;

float hash(vec2 p){ p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p + 3.1; a *= 0.5; }
  return v;
}
float aa(float x){
#ifdef GL_OES_standard_derivatives
  return fwidth(x);
#else
  return 0.03;
#endif
}
/* seigaiha: overlapping fans of concentric arcs; lower rows sit in front */
float seigaiha(vec2 p){
  float r0 = floor(p.y);
  float d = 2.0;
  for (int k = 0; k < 2; k++) {
    float row = r0 + float(k);
    float off = mod(row, 2.0);
    float cx = 2.0 * floor((p.x - off) * 0.5 + 0.5) + off;
    float dd = length(p - vec2(cx, row));
    if (d > 1.5 && dd < 1.0) d = dd;
  }
  if (d > 1.5) return 0.0;
  float rings = d * 4.0;
  float q = abs(fract(rings + 0.5) - 0.5);
  float w = aa(rings);
  return 1.0 - smoothstep(0.07, 0.07 + w * 1.4, q);
}

void main(){
  float asp = uRes.x / uRes.y;
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = uv - 0.5; p.x *= asp;
  vec2 focus = uFocus - 0.5; focus.x *= asp;
  float t = uTime;

  float ease = 1.0 - pow(1.0 - clamp(uReveal, 0.0, 1.0), 3.0);
  float zoom = mix(0.86, 1.0, ease) + 0.025 * sin(t * 0.07) + uScroll * 0.14;
  p = focus + (p - focus) / zoom;
  p += uMouse * vec2(0.012, 0.008);

  float beamR = smoothstep(0.0, 0.75, uReveal);
  float seaR  = smoothstep(0.3, 1.0, uReveal);

  /* --- smoke (domain-warped fbm, slowly rising) --- */
  vec2 q = p * 1.7; q.y -= t * 0.03;
  vec2 w = vec2(fbm(q + vec2(0.0, t * 0.02)), fbm(q + vec2(5.2, 1.3) - t * 0.015));
  float s = fbm(q + w * 1.7 + vec2(t * 0.012, 0.0));
  float smoke = smoothstep(0.32, 0.95, s);

  /* --- volumetric light beam from the upper left --- */
  vec2 L = vec2(-0.62 * asp, 0.78) + vec2(uMouse.x * 0.22, uMouse.y * 0.08) + vec2(uScroll * 0.3, 0.0);
  vec2 target = focus + vec2(0.0, uRadius * 0.35);
  vec2 dir = normalize(target - L);
  vec2 v = p - L;
  float along = dot(v, dir);
  float perp = abs(v.x * dir.y - v.y * dir.x);
  float cw = 0.025 + along * 0.21;
  float beam = (1.0 - smoothstep(cw * 0.35, cw, perp)) * smoothstep(0.0, 0.35, along);
  float dist = length(target - L);
  float reach = mix(-0.2, dist + 0.9, beamR);
  beam *= smoothstep(reach + 0.05, reach - 0.35, along);
  beam *= 1.0 / (1.0 + 0.55 * along * along);
  float ang = atan(v.y, v.x);
  float shafts = 0.35 + 0.9 * noise(vec2(ang * 52.0, t * 0.12)) * noise(vec2(ang * 15.0 + 4.0, t * 0.05));

  vec3 amber = vec3(1.0, 0.63, 0.31);
  vec3 cream = vec3(1.0, 0.86, 0.64);
  vec3 col = vec3(0.026, 0.022, 0.019);
  col += vec3(0.04, 0.03, 0.022) * smoke;
  col += amber * beam * (0.09 + smoke * 1.35) * shafts * beamR * 1.1;

  /* pool of light around the plate */
  float fd = length((p - focus) * vec2(1.0, 1.15));
  col += amber * exp(-pow(fd / (uRadius * 1.9), 2.0)) * 0.24 * beamR;
  col += cream * exp(-pow(fd / (uRadius * 1.15), 2.0)) * 0.06 * beamR;

  /* --- sea of seigaiha in perspective --- */
  float hy = focus.y - uRadius * 0.62;
  float dy = hy - p.y;
  if (dy > 0.0) {
    float z = 0.13 / dy;
    vec2 sp = vec2(p.x * z, z) * 17.0;
    sp.y += t * 0.22;
    sp.x += sin(sp.y * 0.55 + t * 0.4) * 0.35;
    float lines = seigaiha(sp);
    float fade = smoothstep(0.0, 0.2, dy) * (1.0 - smoothstep(0.35, 0.75, dy) * 0.35);
    float spread = smoothstep(seaR * 1.6 * asp - 0.1, seaR * 1.6 * asp - 0.5, abs(p.x - focus.x));
    float refl = exp(-pow((p.x - focus.x) / (uRadius * 1.1 + dy * 0.6), 2.0));
    float glint = 0.5 + 0.5 * sin(sp.y * 3.0 - t * 1.4 + sp.x);
    vec3 gold = vec3(0.85, 0.66, 0.38);
    col += gold * lines * fade * spread * (0.05 + refl * (0.5 + 0.5 * glint) * 0.55) * seaR;
    col *= 1.0 - 0.25 * smoothstep(0.0, 0.5, dy) * (1.0 - refl);
  }
  /* horizon line */
  float hz = exp(-abs(p.y - hy) * 140.0) * exp(-pow((p.x - focus.x) / (0.55 * asp), 2.0));
  col += amber * hz * 0.55 * seaR;
  col += amber * exp(-abs(p.y - hy) * 18.0) * exp(-pow((p.x - focus.x) / (0.35 * asp), 2.0)) * 0.05 * seaR;

  /* vignette, exit dimming, tone */
  col *= smoothstep(1.35, 0.2, length(p * vec2(0.62, 1.0)));
  col *= 1.0 - uScroll * 0.55;
  col = 1.0 - exp(-col * 1.55);
  col += (hash(gl_FragCoord.xy + fract(t) * 91.0) - 0.5) * 0.016;
  gl_FragColor = vec4(col, 1.0);
}`;

  /* ---------------- WebGL scene ---------------- */
  function Scene(canvas, isMobile) {
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
    if (!gl) return null;
    gl.getExtension("OES_standard_derivatives");

    function sh(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = {};
    ["uRes", "uTime", "uMouse", "uFocus", "uRadius", "uReveal", "uScroll"].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));

    let scale = (isMobile ? 0.55 : 0.7) * Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0;
    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(2, Math.round(r.width * scale));
      h = Math.max(2, Math.round(r.height * scale));
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    let samples = 0, acc = 0;
    function adapt(dt) {           // drop resolution on slow GPUs
      if (samples > 90 || dt > 200) return;
      acc += dt; samples++;
      if (samples === 90 && acc / 90 > 24 && scale > 0.35) { scale *= 0.72; resize(); samples = 0; acc = 0; }
    }
    function draw(s) {
      gl.uniform2f(U.uRes, w, h);
      gl.uniform1f(U.uTime, s.time);
      gl.uniform2f(U.uMouse, s.mx, s.my);
      gl.uniform2f(U.uFocus, s.fx, s.fy);
      gl.uniform1f(U.uRadius, s.radius);
      gl.uniform1f(U.uReveal, s.reveal);
      gl.uniform1f(U.uScroll, s.scroll);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    return { resize, draw, adapt };
  }

  /* ---------------- gold dust ---------------- */
  function Dust(canvas, isMobile) {
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sc = sprite.getContext("2d");
    const g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,236,200,1)");
    g.addColorStop(0.25, "rgba(240,200,140,.55)");
    g.addColorStop(1, "rgba(227,167,90,0)");
    sc.fillStyle = g; sc.fillRect(0, 0, 64, 64);

    const N = isMobile ? 55 : 130;
    const P = [];
    for (let i = 0; i < N; i++) {
      const bokeh = i < (isMobile ? 4 : 9);
      P.push({
        x: Math.random(), y: Math.random(),
        z: bokeh ? 0.95 + Math.random() * 0.05 : Math.pow(Math.random(), 1.6),
        vy: 0.004 + Math.random() * 0.012,
        ph: Math.random() * 6.28, sp: 0.2 + Math.random() * 0.6,
        bokeh
      });
    }
    let w = 0, h = 0;
    function resize() {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(s, dt) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const vis = Math.min(1, s.reveal * 1.4) * (1 - s.scroll * 0.7);
      if (vis <= 0.001) return;
      const fx = s.fx * w, fy = (1 - s.fy) * h, R = s.radius * h;
      for (const p of P) {
        p.y -= p.vy * dt * (0.4 + p.z);
        p.ph += dt * p.sp * 0.6;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        const px = p.x * w + Math.sin(p.ph) * 14 * p.z + s.mx * 26 * p.z;
        const py = p.y * h + Math.cos(p.ph * 0.7) * 8 * p.z + s.my * 14 * p.z;
        const near = Math.exp(-(((px - fx) ** 2) + ((py - fy) ** 2)) / ((R * 2.2) ** 2));
        const size = p.bokeh ? 26 + p.z * 34 : 1.2 + p.z * 4.2;
        let a = p.bokeh ? 0.07 : (0.12 + p.z * 0.55) * (0.35 + near * 1.3);
        a *= (0.6 + 0.4 * Math.sin(p.ph * 2.3)) * vis;
        ctx.globalAlpha = Math.min(1, a);
        ctx.drawImage(sprite, px - size, py - size, size * 2, size * 2);
      }
      ctx.globalAlpha = 1;
    }
    return { resize, draw };
  }

  /* ---------------- text splitting ---------------- */
  function splitChars(el) {
    const out = [];
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((word) => {
            if (!word) return;
            if (/^\s+$/.test(word)) { frag.appendChild(document.createTextNode(" ")); return; }
            const wEl = document.createElement("span");
            wEl.className = "w";
            [...word].forEach((ch) => {
              const c = document.createElement("span");
              c.className = "c"; c.textContent = ch;
              wEl.appendChild(c); out.push(c);
            });
            frag.appendChild(wEl);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    el.setAttribute("aria-hidden", "true");
    return out;
  }

  /* ---------------- controller ---------------- */
  function start(opts) {
    window.__casaIntro = true;
    const root = document.documentElement;
    const hero = document.querySelector(".hero");
    const glCanvas = hero.querySelector(".hero__gl");
    const dustCanvas = hero.querySelector(".hero__dust");
    const stage = hero.querySelector(".stage");
    const dish = hero.querySelector(".stage__dish");
    const reduce = opts.reduce;
    const gsap = window.gsap;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const S = { time: 0, mx: 0, my: 0, tmx: 0, tmy: 0, fx: 0.66, fy: 0.5, radius: 0.3, reveal: reduce ? 1 : 0, scroll: 0 };

    window.CasaArt.fill(dish);
    const spine = window.CasaArt.enso(hero.querySelector(".enso"));

    const scene = Scene(glCanvas, isMobile);
    const dust = Dust(dustCanvas, isMobile);

    function measure() {
      const hr = hero.getBoundingClientRect();
      // layout box (offsets), so the stage's own transforms don't skew the focus
      const cx = stage.offsetLeft + stage.offsetWidth / 2 + stage.parentElement.offsetLeft;
      const cy = stage.offsetTop + stage.offsetHeight / 2 + stage.parentElement.offsetTop;
      S.fx = cx / hr.width;
      S.fy = 1 - cy / hr.height;
      S.radius = (stage.offsetWidth * 0.41) / hr.height;
      scene && scene.resize();
      dust.resize();
    }
    measure();
    window.addEventListener("resize", () => { measure(); if (reduce) render(0); });

    /* render loop — runs only while the hero is on screen */
    let running = false, last = 0, visible = true;
    function render(dt) {
      S.mx += (S.tmx - S.mx) * 0.05;
      S.my += (S.tmy - S.my) * 0.05;
      scene && scene.draw(S);
      dust.draw(S, dt);
    }
    function loop(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      S.time += dt;
      scene && scene.adapt(dt * 1000);
      render(dt);
      requestAnimationFrame(loop);
    }
    function play() { if (running || reduce) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
    function pause() { running = false; }
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; visible ? play() : pause(); }, { threshold: 0 }).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? pause() : visible && play()));

    if (!scene) glCanvas.classList.add("is-fallback");

    if (reduce || !gsap) {
      S.reveal = 1; S.time = 12;
      render(0);
      root.classList.remove("intro");
      opts.onDone && opts.onDone();
      return { S };
    }

    /* pointer: light, parallax */
    const qStage = { x: gsap.quickTo(stage, "x", { duration: 1.4, ease: "power3" }), y: gsap.quickTo(stage, "y", { duration: 1.4, ease: "power3" }) };
    const copy = hero.querySelector(".hero__copy"), vert = hero.querySelector(".hero__vertical");
    const qCopy = { x: gsap.quickTo(copy, "x", { duration: 1.6, ease: "power3" }), y: gsap.quickTo(copy, "y", { duration: 1.6, ease: "power3" }) };
    const qVert = { y: gsap.quickTo(vert, "y", { duration: 1.8, ease: "power3" }) };
    if (window.matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width * 2 - 1, ny = (e.clientY - r.top) / r.height * 2 - 1;
        S.tmx = nx; S.tmy = -ny;
        qStage.x(-nx * 14); qStage.y(-ny * 10);
        qCopy.x(nx * 6); qCopy.y(ny * 4);
        qVert.y(ny * 12);
      });
    }

    /* ---------- opening timeline ---------- */
    const chars = [];
    hero.querySelectorAll("[data-split]").forEach((el) => chars.push(...splitChars(el)));
    const eyebrow = hero.querySelectorAll(".hero__eyebrow > *");
    const lede = hero.querySelector(".hero__lede");
    const actions = hero.querySelectorAll(".hero__actions > *");
    const kanji = hero.querySelector(".hero__kanji");
    const jp = hero.querySelector(".hero__jp");
    const hanko = hero.querySelector(".hanko");
    const halo = hero.querySelector(".stage__halo");
    const cap = hero.querySelector(".stage__cap");
    const meta = hero.querySelector(".hero__meta");
    const nav = document.querySelector(".nav");
    const dishInner = dish.querySelector(".ph");

    gsap.set(nav, { yPercent: -100, autoAlpha: 0 });
    gsap.set(eyebrow, { autoAlpha: 0, y: 12 });
    gsap.set(chars, { yPercent: 118, rotate: 5, transformOrigin: "0% 100%" });
    gsap.set([lede, ...actions], { autoAlpha: 0, y: 26 });
    gsap.set(kanji, { clipPath: "inset(0% 0% 100% 0%)" });
    gsap.set(jp, { autoAlpha: 0, y: -14 });
    gsap.set(hanko, { scale: 2, autoAlpha: 0, rotate: -16 });
    gsap.set(stage, { scale: 0.86 });
    gsap.set(dish, { clipPath: "circle(0% at 50% 50%)" });
    gsap.set(dishInner, { scale: 1.3 });
    gsap.set(spine, { strokeDashoffset: 1.05 });
    gsap.set([halo, cap, meta], { autoAlpha: 0 });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
    /* the tamatebako opener (js/opener.js) adds its own scenes and the "open" label */
    const opener = !opts.short && window.CasaOpener ? window.CasaOpener.build(tl, { gsap, isMobile }) : null;
    if (!opener) {
      const op = document.querySelector(".opener");
      op && gsap.set(op, { display: "none" });
      tl.addLabel("open", 0.1);
    }

    tl.to(S, { reveal: 1, duration: 3.6, ease: "power2.out" }, "open+=0.2")
      .to(stage, { scale: 1, duration: 3.8, ease: "power3.out" }, "open+=0.15")
      .to(halo, { autoAlpha: 1, duration: 2.4, ease: "power2.out" }, "open+=0.6")
      .to(dish, { clipPath: "circle(50% at 50% 50%)", duration: 2, ease: "expo.inOut" }, "open+=0.45")
      .to(dishInner, { scale: 1, duration: 3.4, ease: "power3.out" }, "open+=0.45")
      .to(spine, { strokeDashoffset: 0, duration: 2.1, ease: "power2.inOut" }, "open+=0.85")
      .to(kanji, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" }, "open+=1.0")
      .to(jp, { autoAlpha: 1, y: 0, duration: 1.4, ease: "power3.out" }, "open+=1.6")
      .to(hanko, { scale: 1, autoAlpha: 1, rotate: -3, duration: 0.55, ease: "back.out(2.4)" }, "open+=2.15")
      .to(hero.querySelector(".hero__inner"), { y: 1.5, duration: 0.06, yoyo: true, repeat: 1, ease: "none" }, "open+=2.3")
      .to(eyebrow, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, "open+=1.05")
      .to(chars, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.022 }, "open+=1.15")
      .to(lede, { autoAlpha: 1, y: 0, duration: 1.3 }, "open+=1.9")
      .to(actions, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }, "open+=2.05")
      .to(nav, { yPercent: 0, autoAlpha: 1, duration: 1.3 }, "open+=1.7")
      .to([cap, meta], { autoAlpha: 1, duration: 1.4, ease: "power2.out" }, "open+=2.4");

    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      opener && opener.hide();
      root.classList.remove("intro");
      try { sessionStorage.setItem("casa-intro-seen", "1"); } catch (e) {}
      window.removeEventListener("keydown", onKey);
      scrollOut();
      opts.onDone && opts.onDone();
    }
    tl.eventCallback("onComplete", finish);

    /* skip: hurry the remaining choreography rather than cutting it */
    let skipped = false;
    function skip() {
      if (skipped || finished) return;
      skipped = true;
      if (opener && tl.time() < tl.labels.open + 1.9) {
        opener.fadeOut();
        if (tl.time() < tl.labels.open) tl.seek("open");
      }
      tl.timeScale(3.2);
    }
    const skipBtn = document.querySelector(".skip-intro");
    skipBtn.addEventListener("click", skip);
    const onKey = (e) => { if (["Escape", " ", "Enter", "ArrowDown", "PageDown"].includes(e.key)) skip(); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("touchmove", skip, { passive: true, once: true });

    window.__casaIntroTL = tl; // handy for inspecting the choreography in devtools
    const begin = () => { play(); tl.play(0); };
    const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1200))]).then(begin);

    /* ---------- scroll-out: doors slide closed ---------- */
    function scrollOut() {
      if (!window.ScrollTrigger) return;
      const doorL = hero.querySelector(".door--l"), doorR = hero.querySelector(".door--r");
      gsap.set(doorL, { x: 0, xPercent: -101 });
      gsap.set(doorR, { x: 0, xPercent: 101 });
      const inner = hero.querySelector(".hero__inner");
      gsap.timeline({
        scrollTrigger: { trigger: hero, start: "top top", end: "+=115%", pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 10 }
      })
        .to(S, { scroll: 1, ease: "none", duration: 1 }, 0)
        .to(inner, { yPercent: -6, ease: "none", duration: 1 }, 0)
        .to(copy, { autoAlpha: 0, yPercent: -10, ease: "power1.in", duration: 0.5 }, 0.02)
        .to(vert, { autoAlpha: 0, duration: 0.4 }, 0)
        .to(meta, { autoAlpha: 0, duration: 0.2 }, 0)
        .to(stage, { scale: 1.16, ease: "power1.in", duration: 0.8 }, 0)
        .to(doorL, { xPercent: 0, ease: "power2.inOut", duration: 0.52 }, 0.48)
        .to(doorR, { xPercent: 0, ease: "power2.inOut", duration: 0.52 }, 0.48);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }

    return { S, skip };
  }

  window.CasaHero = { start, splitChars };
})();

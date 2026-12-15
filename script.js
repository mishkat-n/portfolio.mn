  /* ===== ALL YOUR CONTENT IS HERE. Edit this, nothing else. ===== */
const CONTENT = {
  first: "Mishkat", last: "Noor",
  role: "Undergrad Student",
  code: "ID · 2513012",
  strapText: "UNDERGRAD STUDENT • MISHKAT NOOR • ",
  badge: "Open to collaborations",
  tagline: "Materials science & engineering student at RUET. I turn how materials behave into clear code, models and presentations.",
  tools: ["AutoCAD", "Code::Blocks", "MATLAB", "SolidWorks", "MS Excel", "MS PowerPoint", "MS Word"],
  skills: ["Materials handling", "C programming", "MATLAB", "CAD design", "Science journalism", "Presentations", "Content writing", "Data analysing", "Team management", "Leadership"],
  rails: [
    { title: "Programs", note: "Basic C", vis: 1.6, items: [
      { tag: "C program", title: "THERMOGAP 2.0", text: "Thermal expansion and clearance analyzer." },
      { tag: "C program", title: "Tensile Load Safety Checker", text: "Checks whether a tensile load is safe." },
      { tag: "Proposal", title: "Corrosion Rate Calculator", text: "Calculates corrosion rate by weight loss method." } ] },
    { title: "Presentations", note: "Slides", vis: 2.6, items: [
      { tag: "Slides", title: "Bangladeshi Numismatics", text: "A historical journey to Bangladeshi Money System", img: "assets/slide-numismatics.jpg" },
      { tag: "Group talk", title: "From Gen Z to Gen Alpha", text: "Language Evolution and Our Perspective.", img: "assets/slide-genz.jpg" } ] }
  ],
  steps: [
    ["Understand", "I start with the theory and what the problem really asks."],
    ["Plan", "I choose simple tools and write the steps before the code or slides."],
    ["Build and test", "I build a small version, then check it against real numbers."],
    ["Present", "I explain the result in plain words so anyone can follow it."]
  ],
  aboutTitle: "I like explaining how materials work.",
  about: [
    "I’m Mishkat Noor, an undergraduate student of Materials Science and Engineering at Rajshahi University of Engineering & Technology.",
    "I’m a General Member at the IEOM RUET Student Chapter (since 5 October 2026) and at the Astronomy & Science Society of RUET (since 25 August 2026) and an Executive Member at Tachyon (since 2 December 2025). Before that, I was an Executive Member at the DMRC Science Club, Dhaka, from January 2024 to February 2025."
  ],
  strengths: ["Materials handling", "Programming in C", "Science journalism", "Content writing", "Data analysing", "Team management", "Leadership"],
  education: [
    ["Rajshahi University of Engineering & Technology (RUET)<br> Rajshahi-6204", ["Department of Materials Science & Engineering", "B.Sc. [Engg.] in Materials Science & Engineering"], "2026-Present"],
    ["Dr. Mahbubur Rahman Mollah College<br> Jatrabari, Dhaka", ["Higher Secondary Certificate (HSC)", "Group: Science"], "2023-2024 (HSC 25)"],
    ["Haji Md. Ekhlasuddin Bhuiyan High School & College<br> Rupganj, Narayanganj", ["Secondary School Certificate (SSC)", "Group: Science"], "2021-2022 (SSC 23)"]
  ],
  languages: ["Bangla", "English"],
  revealHint: "Hover the photo",
  contactTitle: "Let’s make something worth sharing.",
  email: "2513012@student.ruet.ac.bd",
  phone: "+8801577380513",
  uni: "Rajshahi University of Engineering & Technology (RUET), Rajshahi-6204",
  socials: [["WhatsApp", "https://wa.me/8801577380513", "whatsapp"], ["LinkedIn", "https://www.linkedin.com/in/mishkat-noor16", "linkedin"]],
  photos: { card: "assets/me-card.webp", normal: "assets/me-front.webp", mask: "assets/me-mask.webp" },
  collab: { label: "Contact Info", link: "#contact" }
};

/* ===== helpers ===== */
const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const C = CONTENT, fullName = `${C.first} ${C.last}`;

/* ===== fill the page ===== */
$("#navName").textContent = fullName;
$("#heroName").innerHTML = `${C.first}<br>${C.last}`;
$("#badge").textContent = C.badge;
$("#tagline").textContent = C.tagline;
$("#tools").innerHTML = C.tools.map((t) => `<li>${t}</li>`).join("");
const sk = C.skills.map((s) => `<span>${s}</span>`).join("");
$("#strip").innerHTML = sk.repeat(4);
$("#cardName").textContent = fullName;
$("#cardRole").textContent = C.role;
$("#cardCode").textContent = C.code;
$("#cardPhoto").src = C.photos.card;
$("#strapText").textContent = C.strapText.repeat(8);
$("#rails").innerHTML = C.rails.map((r, i) => `
  <div class="rail__head"><div><h3>${r.title}</h3><small>${r.note}</small></div>
    <div class="arrows"><button type="button" data-rail="${i}" data-dir="-1" aria-label="Previous">←</button><button type="button" data-rail="${i}" data-dir="1" aria-label="Next">→</button></div></div>
  <div class="rail" id="rail${i}" style="--vis:${r.vis}">${r.items.map((p) => `<article class="pcard"$${p.img ? ' style="background-image:linear-gradient(180deg,rgba(18,17,16,.15),rgba(18,17,16,.88)),url(' + p.img + ')"' : ""}><span class="pcard__tag">${p.tag}</span><div><h4>${p.title}</h4><p>${p.text}</p></div></article>`).join("")}</div>`).join("");
document.querySelectorAll(".arrows button").forEach((b) => b.addEventListener("click", () => {
  const rail = $("#rail" + b.dataset.rail); rail.scrollBy({ left: rail.clientWidth * 0.8 * b.dataset.dir, behavior: "smooth" });
}));
$("#steps").innerHTML = C.steps.map((s, i) => `<li><b>0${i + 1}</b><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join("");
$("#aboutTitle").textContent = C.aboutTitle;
$("#aboutBody").innerHTML = C.about.map((p) => `<p>${p}</p>`).join("");
$("#pills").innerHTML = C.strengths.map((s, i) => `<li><b>0${i + 1}</b>${s}</li>`).join("");
$("#edu").innerHTML = `<p class="label">Education</p>` + C.education.map((e) => `<div><b>${e[0]}</b>${e[1].map((l) => `<span>${l}</span>`).join("")}<em>${e[2]}</em></div>`).join("");
$("#langs").innerHTML = `<span>Languages</span>` + C.languages.map((l) => `<i>${l}</i>`).join("");
$("#revealHint").textContent = C.revealHint;
$("#contactTitle").textContent = C.contactTitle;
$("#emailLink").textContent = C.email; $("#emailLink").href = "mailto:" + C.email;
$("#phoneLink").textContent = C.phone; $("#phoneLink").href = "tel:" + C.phone;
$("#uni").textContent = C.uni;
const ICON = {
  whatsapp: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
};
$("#socials").innerHTML = C.socials.map((s) => `<a class="soc soc--${s[2]}" href="${s[1]}" target="_blank" rel="noopener">${ICON[s[2]]}<span>${s[0]}</span></a>`).join("");
$("#copy").textContent = `© ${new Date().getFullYear()} ${fullName}`;
$("#copyEmail").addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText(C.email); e.target.textContent = "Copied"; } catch { e.target.textContent = "Select and copy"; }
  setTimeout(() => (e.target.textContent = "Copy"), 1600);
});
$("#copyPhone").addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText(C.phone); e.target.textContent = "Copied"; } catch { e.target.textContent = "Select and copy"; }
  setTimeout(() => (e.target.textContent = "Copy"), 1600);
});
const tick = () => { $("#clock").textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(new Date()); };
tick(); setInterval(tick, 30000);

/* ===== loader (timecode, under 1 second) ===== */
const tc = (s) => { const f = Math.floor((s % 1) * 25), ss = Math.floor(s) % 60, m = Math.floor(s / 60) % 60; return [0, m, ss, f].map((n) => String(n).padStart(2, "0")).join(":"); };
let loaderGone = false, onLoaded = [];
(function runLoader() {
  const t0 = performance.now(), dur = reduce ? 80 : 850;
  const f = (now) => {
    const k = Math.min(1, (now - t0) / dur); $("#tc").textContent = tc(k * 0.484);
    if (k < 1) return requestAnimationFrame(f);
    $("#loader").classList.add("done"); loaderGone = true; onLoaded.forEach((fn) => fn());
  };
  requestAnimationFrame(f);
})();

/* ===== nav: hide on scroll down, rainbow progress line ===== */
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  lastY = y; processTick();
}, { passive: true });

/* ===== EFFECT 1: hanging, stretchy ID card (Verlet rope) ===== */
const SEGMENTS = 12, GRAVITY = 0.55, DAMPING = 0.982, MAX_SPEED = 16, CLIP_GAP = 16, ANCHOR_X = 0.5;
const stage = $("#stage"), card = $("#card"), inner = $(".card__inner"), strap = $("#strapPath"), hint = $("#hint");
let W, H, anchor, segLen, pts = [], cons = [], drag = null, hasDragged = false, settled = 0, running = false, idle = 0, lastH = 0;

function build() {
  W = card.offsetWidth; H = card.offsetHeight;
  const sh = stage.clientHeight; lastH = sh;
  const narrow = innerWidth <= 860, restTop = narrow ? 190 : Math.max(110, (sh - H) / 2 - 20), ropeLen = Math.max(60, restTop - CLIP_GAP + 20);
  anchor = { x: stage.clientWidth * ANCHOR_X, y: -20 };
  segLen = ropeLen / SEGMENTS; pts = []; cons = [];
  const lift = reduce ? 0 : ropeLen + H + 60, sway = reduce ? 0 : 90;
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS, x = anchor.x + sway * t, y = anchor.y + i * segLen - lift * t;
    pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : 1 });
  }
  const clip = pts[SEGMENTS], top = clip.y + CLIP_GAP, cx = clip.x + (reduce ? 0 : 30);
  [[cx - W / 2, top], [cx + W / 2, top], [cx + W / 2, top + H], [cx - W / 2, top + H]].forEach(([x, y]) => pts.push({ x, y, px: x, py: y, w: 0.35 }));
  const [TL, TR, BR, BL] = [SEGMENTS + 1, SEGMENTS + 2, SEGMENTS + 3, SEGMENTS + 4];
  for (let i = 0; i < SEGMENTS; i++) cons.push({ a: i, b: i + 1, len: segLen, stretchOnly: true });
  const d = Math.hypot(W / 2, CLIP_GAP), diag = Math.hypot(W, H);
  cons.push({ a: SEGMENTS, b: TL, len: d }, { a: SEGMENTS, b: TR, len: d }, { a: TL, b: TR, len: W }, { a: TR, b: BR, len: H },
    { a: BR, b: BL, len: W }, { a: BL, b: TL, len: H }, { a: TL, b: BR, len: diag }, { a: TR, b: BL, len: diag });
  card.classList.add("ready"); start();
}
const corners = () => pts.slice(SEGMENTS + 1, SEGMENTS + 5);
function solve() {
  for (const c of cons) {
    const A = pts[c.a], B = pts[c.b], dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy) || 0.0001;
    if (c.stretchOnly && dist <= c.len) continue;
    const diff = (dist - c.len) / dist, ws = A.w + B.w; if (!ws) continue;
    A.x += dx * diff * (A.w / ws); A.y += dy * diff * (A.w / ws); B.x -= dx * diff * (B.w / ws); B.y -= dy * diff * (B.w / ws);
  }
}
function bilinear(u, v) {
  const [a, b, c, d] = corners();
  return { x: (1 - u) * (1 - v) * a.x + u * (1 - v) * b.x + u * v * c.x + (1 - u) * v * d.x, y: (1 - u) * (1 - v) * a.y + u * (1 - v) * b.y + u * v * c.y + (1 - u) * v * d.y, w: [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v] };
}
function step() {
  for (const p of pts) {
    if (!p.w) continue;
    const vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED), vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + GRAVITY;
  }
  if (drag) {
    const g = bilinear(drag.u, drag.v), dx = drag.x - g.x, dy = drag.y - g.y;
    corners().forEach((p, i) => { const k = g.w[i] * 1.6; p.x += dx * k; p.y += dy * k; p.px = lerp(p.px, p.x, 0.25); p.py = lerp(p.py, p.y, 0.25); });
  }
  for (let i = 0; i < 14; i++) solve();
}
function render() {
  const [TL, TR, BR, BL] = corners();
  const ax = (TR.x - TL.x) / W, ay = (TR.y - TL.y) / W, bx = (BL.x - TL.x) / H, by = (BL.y - TL.y) / H;
  card.style.transform = `matrix(${ax},${ay},${bx},${by},${TL.x},${TL.y})`;
  const cxv = (TL.x - TL.px + TR.x - TR.px) / 2, cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
  const ry = clamp(cxv * 2.2, -40, 40), rx = clamp(-cyv * 1.2, -25, 25);
  inner.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
  let d = `M ${pts[0].x} ${pts[0].y - 40} L ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < SEGMENTS; i++) d += ` Q ${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
  strap.setAttribute("d", d + ` L ${pts[SEGMENTS].x} ${pts[SEGMENTS].y + 6}`);
  if (!hasDragged) {
    hint.style.left = `${(BR.x + BL.x) / 2}px`; hint.style.top = `${Math.max(BR.y, BL.y) + 22}px`;
    settled = Math.abs(cxv) + Math.abs(cyv) < 0.6 ? settled + 1 : 0; hint.classList.toggle("show", settled > 30);
  }
  return Math.abs(cxv) + Math.abs(cyv);
}
function loop() {
  if (!running) return;
  step(); const motion = render();
  idle = motion < 0.05 && !drag ? idle + 1 : 0;
  if (idle > 120) { running = false; return; }   /* at rest: stop the loop, restart on drag */
  requestAnimationFrame(loop);
}
function start() { idle = 0; if (!running) { running = true; requestAnimationFrame(loop); } }
const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
card.addEventListener("pointerdown", (e) => {
  e.preventDefault(); const p = local(e), [TL, TR, , BL] = corners();
  const ux = TR.x - TL.x, uy = TR.y - TL.y, vx = BL.x - TL.x, vy = BL.y - TL.y, rx = p.x - TL.x, ry = p.y - TL.y;
  drag = { u: clamp((rx * ux + ry * uy) / (W * W), 0, 1), v: clamp((rx * vx + ry * vy) / (H * H), 0, 1), ...p };
  card.classList.add("dragging"); card.setPointerCapture(e.pointerId);
  if (!hasDragged) { hasDragged = true; hint.classList.remove("show"); } start();
});
card.addEventListener("pointermove", (e) => { if (drag) Object.assign(drag, local(e)); });
const release = () => { drag = null; card.classList.remove("dragging"); pts.forEach((p) => { p.px = lerp(p.px, p.x, 0.6); p.py = lerp(p.py, p.y, 0.6); }); start(); };
card.addEventListener("pointerup", release); card.addEventListener("pointercancel", release);
let rz; addEventListener("resize", () => {
  clearTimeout(rz); rz = setTimeout(() => {
    if (!anchor || !loaderGone) return;
    if (Math.abs(stage.clientHeight - lastH) > 80) { build(); return; }
    const nx = stage.clientWidth * ANCHOR_X, dx = nx - anchor.x;
    pts.forEach((p) => { p.x += dx; p.px += dx; }); anchor.x = nx; pts[0].x = pts[0].px = nx; start();
  }, 120);
});
onLoaded.push(build);   /* the card drops in after the loader */

/* ===== EFFECT 2: superhero mask reveal (Iron Man) ===== */
(function reveal() {
  const wrap = $("#reveal"), frame = $("#frame"), layer = $("#heroLayer"), ring = $("#ring");
  $("#normal").src = C.photos.normal; $("#hero").src = C.photos.mask;
  const SIZE = 0.2, PRESS = 0.32, SMOOTH = 0.18;
  let tx = 0.5, ty = 0.5, x = 0.5, y = 0.5, r = 0, tr = 0, raf = null;
  const tickR = () => {
    const k = reduce ? 1 : SMOOTH; x = lerp(x, tx, k); y = lerp(y, ty, k); r = lerp(r, tr, reduce ? 1 : 0.12);
    const w = frame.clientWidth, h = frame.clientHeight;
    layer.style.setProperty("--mx", `${x * w}px`); layer.style.setProperty("--my", `${y * h}px`); layer.style.setProperty("--r", `${r}px`);
    ring.style.left = `${x * w}px`; ring.style.top = `${y * h}px`; ring.style.width = ring.style.height = `${r * 2}px`;
    raf = Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.001 || Math.abs(y - ty) > 0.001 ? requestAnimationFrame(tickR) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tickR); };
  const setPos = (e) => { const b = frame.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };
  const on = (n) => { tr = frame.clientWidth * n; wrap.classList.add("active"); };
  const off = () => { tr = 0; wrap.classList.remove("active"); kick(); };
  frame.addEventListener("pointerenter", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } on(SIZE); kick(); });
  frame.addEventListener("pointermove", (e) => { setPos(e); if (tr < frame.clientWidth * SIZE) tr = frame.clientWidth * SIZE; kick(); });
  frame.addEventListener("pointerleave", off);
  frame.addEventListener("pointerdown", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } on(PRESS); frame.setPointerCapture(e.pointerId); kick(); });
  frame.addEventListener("pointerup", (e) => { if (e.pointerType === "mouse") { on(SIZE); kick(); } else off(); });
  frame.addEventListener("pointercancel", off);
})();

/* ===== Process: timeline tilts flat on scroll, steps light up ===== */
const tl = $("#tl"), ph = $("#ph"), stepEls = [...document.querySelectorAll("#steps li")];
function processTick() {
  const r = tl.getBoundingClientRect(), p = clamp(1 - (r.top - innerHeight * 0.15) / (innerHeight * 0.7), 0, 1);
  tl.style.setProperty("--tilt", `${reduce ? 0 : (1 - clamp(p * 1.6, 0, 1)) * 38}deg`);
  ph.style.setProperty("--p", p.toFixed(3)); $("#tlTc").textContent = tc(p * 24);
  const a = Math.min(stepEls.length - 1, Math.floor(p * stepEls.length));
  stepEls.forEach((el, i) => el.classList.toggle("on", p > 0.02 && i <= a));
}
processTick();

/* ===== EFFECT 4: cursor follower ring ===== */
if (fine && !reduce) {
  const mk = (c) => { const d = document.createElement("div"); d.className = "cur " + c; d.style.opacity = 0; document.body.appendChild(d); return d; };
  const dot = mk("cur--dot"), ring = mk("cur--ring"), halo = mk("cur--halo");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, hx = mx, hy = my, shown = false;
  addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; if (!shown) { shown = true; rx = hx = mx; ry = hy = my; [dot, ring, halo].forEach((d) => (d.style.opacity = 1)); } }, { passive: true });
  document.addEventListener("pointerover", (e) => document.documentElement.classList.toggle("hot", !!e.target.closest("a,button,.card,.pcard,.reveal__frame")));
  document.documentElement.addEventListener("pointerleave", () => [dot, ring, halo].forEach((d) => (d.style.opacity = 0)));
  (function cur() {
    rx = lerp(rx, mx, 0.2); ry = lerp(ry, my, 0.2); hx = lerp(hx, mx, 0.12); hy = lerp(hy, my, 0.12);
    const t = (x, y) => `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    dot.style.transform = t(mx, my); ring.style.transform = t(rx, ry); halo.style.transform = t(hx, hy);
    requestAnimationFrame(cur);
  })();
}

/* ===== EFFECT 3: 3D "let's collab" goo button (Venom Button by exteestudio, MIT) ===== */
(function collab() {
  const frame = $("#venomFrame"), hit = $("#venomHit"), SPEED_TEST = false;
  hit.textContent = C.collab.label; hit.href = C.collab.link;
  if (/^https?:/.test(C.collab.link)) { hit.target = "_blank"; hit.rel = "noopener"; }
  let geo = null, ready = false, rect = null;
  if (!fine || reduce) { frame.remove(); return; }   /* phones and reduced motion keep the simple glossy pill */
  try { if (localStorage.getItem("gooSlow") === "1") { frame.remove(); return; } } catch {}
  const gpuFast = () => {
    try {
      const w = frame.contentWindow, v = w.VenomButton, cv = w.document.getElementById("stage");
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const sync = () => { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); };
      v._debug.paused = true; sync(); const t = [];
      for (let i = 0; i < 5; i++) { const s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
      v._debug.paused = false; t.sort((a, b) => a - b); return t[2] < 10;
    } catch { return false; }
  };
  const measure = () => { rect = frame.getBoundingClientRect(); };
  const place = () => { if (!geo || !ready) return; measure(); Object.assign(hit.style, { left: `${rect.left + geo.cx - geo.hw}px`, top: `${rect.top + geo.cy - geo.hh}px`, width: `${geo.hw * 2}px`, height: `${geo.hh * 2}px` }); };
  const send = (t, e) => { if (!ready || !rect) return; frame.contentWindow.postMessage({ venom: "ptr", t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*"); };
  addEventListener("pointermove", (e) => send("move", e), { passive: true });
  addEventListener("pointerdown", (e) => send("down", e), { passive: true });
  addEventListener("pointerup", (e) => send("up", e), { passive: true });
  document.documentElement.addEventListener("pointerleave", () => send("leave"));
  addEventListener("blur", () => send("leave"));
  addEventListener("resize", () => { measure(); send("layout"); place(); });
  addEventListener("message", (m) => {
    if (m.source !== frame.contentWindow || !m.data) return; const d = m.data;
    if (d.venom === "layout") { geo = d; place(); }
    if (d.venom === "ready") setTimeout(() => {
      if (SPEED_TEST && !gpuFast()) { frame.remove(); try { localStorage.setItem("gooSlow", "1"); } catch {} return; }
      ready = true; measure(); document.documentElement.classList.add("goo-ready"); place();
    }, 400);
    if (d.venom === "engaged") document.documentElement.classList.toggle("venom-engaged", !!d.on);
  });
  setTimeout(() => { const go = () => { if (window.VENOM_HTML) frame.srcdoc = window.VENOM_HTML; else frame.src = `collab/venom.html?label=${encodeURIComponent(C.collab.label)}`; }; "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : go(); }, 3500);
})();

// Cinematic front page: full-bleed lead story, "now" timeline, numbered top-stories rail, scroll reveals.
// Runs after advanced.js has added the live and reels sections (same DOMContentLoaded, registered later).
document.addEventListener("DOMContentLoaded", () => {
  const D = window.DEMO, I = window.Icon || {};
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const art = (s) => (s.img ? ` style="--img:url('${esc(s.img)}')"` : "");
  const L = D.lead, pool = D.shorts.filter((s) => s.title !== L.title);
  const now = pool.slice(0, 5), rail = pool.slice(0, 8);
  const listen = I.listenBtn ? I.listenBtn(L.title + ". " + (L.dek || "")) : "";

  const hero = document.createElement("section");
  hero.className = "hero-x";
  hero.innerHTML = `
    <div class="hx-art ${L.c || "c-pol"}${L.img ? " has-img" : ""}"${art(L)}><i class="hx-glow"></i><i class="hx-mark"></i><i class="hx-grain"></i></div>
    <div class="wrap hx-grid">
      <div class="hx-copy reveal">
        <div class="hx-tags"><span class="hx-cat">${esc(L.cat)}</span>${L.breaking || !D.real ? '<span class="hx-live">లైవ్</span>' : ""}<span class="hx-time">${esc(L.time)}</span></div>
        <h1><a href="${esc(L.url || "#")}">${esc(L.title)}</a></h1>
        <p>${esc(L.dek)}</p>
        <div class="hx-cta"><a class="hx-btn" href="${esc(L.url || "#")}">పూర్తి కథనం <b>→</b></a>${listen}</div>
      </div>
      <aside class="hx-now reveal">
        <p class="hx-label"><span></span>ఇప్పుడే</p>
        <ol>${now.map((s) => `<li><a href="${esc(s.url || "#")}"><time>${esc(s.time)}</time><b>${esc(s.title)}</b><small>${esc(s.cat)}${s.district ? " · " + esc(s.district) : ""}</small></a></li>`).join("")}</ol>
      </aside>
    </div>
    <div class="hx-scroll" aria-hidden="true">↓</div>`;

  const top = document.createElement("section");
  top.className = "rail-x";
  top.innerHTML = `<div class="wrap"><div class="rx-head reveal"><span class="rx-big">TOP</span><h2>టాప్ స్టోరీస్</h2>
      <div class="rx-nav"><button type="button" data-d="-1" aria-label="వెనక్కి">←</button><button type="button" data-d="1" aria-label="ముందుకు">→</button></div></div>
    <div class="rx-track">${rail.map((s, i) => `<a class="rx-card reveal" href="${esc(s.url || "#")}" style="--d:${i * 60}ms">
      <div class="rx-img ${s.c}"${art(s)}></div><span class="rx-n">${String(i + 1).padStart(2, "0")}</span>
      <div class="rx-txt"><span class="rx-cat">${esc(s.cat)}</span><h3>${esc(s.title)}</h3><small>${esc(s.time)}${s.district ? " · " + esc(s.district) : ""}</small></div></a>`).join("")}</div></div>`;

  const main = document.querySelector("main.wrap");
  main.before(hero);
  main.replaceWith(top);
  document.body.classList.add("x-home");

  top.querySelector(".rx-nav").onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const t = top.querySelector(".rx-track");
    t.scrollBy({ left: +b.dataset.d * t.clientWidth * 0.8, behavior: "smooth" });
  };

  // Giant outlined word behind each section title.
  const WORD = { politics: "POLITICS", cinema: "CINEMA", reviews: "REVIEWS", videos: "VIDEO", nri: "NRI", live: "LIVE", reels: "REELS" };
  document.querySelectorAll(".sec").forEach((sec) => {
    const h = sec.querySelector(".sec-head");
    if (h && WORD[sec.id]) h.insertAdjacentHTML("afterbegin", `<span class="sx-big" aria-hidden="true">${WORD[sec.id]}</span>`);
    sec.querySelectorAll(".sec-head, .grid4 > a, .card, .reel").forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", `${(i % 6) * 70}ms`); });
  });

  // Hero parallax + reveal on scroll (skipped when the reader prefers less motion).
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  const watch = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => (calm ? el.classList.add("in") : io.observe(el)));
  watch();
  if (!calm) {
    const a = hero.querySelector(".hx-art");
    addEventListener("scroll", () => { const y = Math.min(scrollY, 900); a.style.transform = `translateY(${y * 0.35}px) scale(${1 + y / 4000})`; }, { passive: true });
  }
});

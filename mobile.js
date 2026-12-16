// Simple phone home page (≤720px): one header, category tabs, lead story, plain list.
// The richer desktop sections stay hidden on phones (mobile.css).
(() => {
  const C = window.ICON_CONTENT, A = (C && C.articles || []).filter((a) => a.status !== "draft");
  if (!A.length) return;
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() / 1000 - t) / 60));
    return m < 60 ? `${m} నిమిషాలు` : m < 1440 ? `${Math.round(m / 60)} గంటలు` : `${Math.round(m / 1440)} రోజులు`; };
  const tone = { "రాజకీయాలు": "c-pol", "సినిమా": "c-cin", "ఎన్నారై": "c-nri", "స్పోర్ట్స్": "c-spo", "బిజినెస్": "c-biz", "రివ్యూలు": "c-cin", "వీడియోలు": "c-vid" };
  const pic = (a, cls) => a.image ? `<img class="${cls}" src="${esc(a.image)}" alt="" loading="lazy">`
    : `<span class="${cls} m-ph ${tone[a.cat] || "c-pol"}"><img src="assets/favicon.svg" alt=""></span>`;
  const meta = (a) => `<span class="m-cat">${esc(a.cat)}</span> · ${ago(a.published || a.updated)}${a.live && a.live.length ? ' · <b class="m-live">లైవ్</b>' : ""}`;
  const sorted = A.slice().sort((x, y) => (y.lead - x.lead) || (y.published - x.published));
  const cats = ["తాజా", ...new Set(sorted.map((a) => a.cat))];
  const brk = sorted.find((a) => a.breaking);

  // Line icons from Lucide (lucide.dev, ISC licence — free to use, no attribution needed)
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    home: svg('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    zap: svg('<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'),
    play: svg('<circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l6-3.5z"/>'),
    star: svg('<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>'),
    menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    keys: svg('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),
    moon: svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  };
  const root = document.createElement("div");
  root.id = "m-home";
  root.innerHTML = `
    <header class="m-top">
      <a href="./" class="m-logo"><img class="light" src="assets/logo-lockup-light.png" alt="ఐకాన్ తెలుగు"><img class="dark" src="assets/logo-lockup-dark.png" alt=""></a>
      <button type="button" class="m-btn m-theme" aria-label="డార్క్ / లైట్">${IC.moon}</button>
    </header>
    <nav class="m-tabs">${cats.map((c, i) => `<button type="button"${i ? "" : ' class="on"'}>${esc(c)}</button>`).join("")}</nav>
    ${brk ? `<a class="m-brk" href="a/${brk.id}/"><b>బ్రేకింగ్</b><span>${esc(brk.title)}</span></a>` : ""}
    <main class="m-feed"></main>
    <nav class="m-bar">
      <button type="button" class="on" data-go="home"><i>${IC.home}</i>హోమ్</button>
      <button type="button" data-go="shorts"><i>${IC.zap}</i>షార్ట్స్</button>
      <button type="button" data-go="వీడియోలు"><i>${IC.play}</i>వీడియోలు</button>
      <button type="button" data-go="me"><i>${IC.star}</i>మై ఐకాన్</button>
      <button type="button" data-go="menu"><i>${IC.menu}</i>మెనూ</button>
    </nav>
    <div class="m-sheet" hidden><div class="m-sheet-in">
      <div class="m-grab"></div>
      <h3>విభాగాలు</h3>
      <div class="m-grid">${["తాజా", "రాజకీయాలు", "సినిమా", "రివ్యూలు", "ఎన్నారై", "బిజినెస్", "స్పోర్ట్స్", "వీడియోలు"].map((c) => `<button type="button" data-cat="${c}">${c}</button>`).join("")}</div>
      <h3>మరిన్ని</h3>
      <div class="m-links"><button type="button" class="m-theme2">${IC.moon}<span>డార్క్ / లైట్</span></button></div>
    </div></div>
    <footer class="m-foot">© ${new Date().getFullYear()} ఐకాన్ తెలుగు · తెలుగు వార్తలకు కొత్త ఐకాన్</footer>`;
  document.body.prepend(root);

  const feed = root.querySelector(".m-feed");
  const render = (cat) => {
    const list = cat === "తాజా" ? sorted : sorted.filter((a) => a.cat === cat);
    const [lead, ...rest] = list;
    feed.innerHTML = !lead ? '<p class="m-empty">ఈ విభాగంలో ఇంకా వార్తలు లేవు.</p>' : `
      <a class="m-lead" href="a/${lead.id}/">${pic(lead, "m-lead-img")}
        <div class="m-meta">${meta(lead)}</div><h1>${esc(lead.title)}</h1>${lead.dek ? `<p>${esc(lead.dek)}</p>` : ""}</a>
      ${rest.map((a) => `<a class="m-row" href="a/${a.id}/"><div><h2>${esc(a.title)}</h2><div class="m-meta">${meta(a)}</div></div>${pic(a, "m-thumb")}</a>`).join("")}`;
  };
  const pick = (cat) => {
    let b = [...root.querySelectorAll(".m-tabs button")].find((x) => x.textContent === cat);
    root.querySelectorAll(".m-tabs button").forEach((x) => x.classList.toggle("on", x === b));
    b?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    render(cat); scrollTo({ top: 0, behavior: "smooth" });
  };
  root.querySelector(".m-tabs").onclick = (e) => { const b = e.target.closest("button"); if (b) pick(b.textContent); };

  // bottom bar + menu sheet
  const sheet = root.querySelector(".m-sheet"), bar = root.querySelector(".m-bar");
  const setBar = (go) => bar.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x.dataset.go === go));
  const openSheet = (open) => { sheet.hidden = !open; document.body.style.overflow = open ? "hidden" : ""; };
  bar.onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return; const go = b.dataset.go;
    if (go === "home") { openSheet(false); setBar("home"); pick("తాజా"); }
    else if (go === "shorts") { openSheet(false); document.querySelector(".to-shorts")?.click(); }
    else if (go === "me") { openSheet(false); (window.Icon && window.Icon.openPrefs) ? window.Icon.openPrefs() : document.getElementById("myIcon")?.click(); }
    else if (go === "menu") { openSheet(sheet.hidden); setBar(sheet.hidden ? "home" : "menu"); }
    else { openSheet(false); setBar(go); pick(go); }
  };
  sheet.onclick = (e) => {
    if (e.target === sheet) { openSheet(false); setBar("home"); return; }
    const c = e.target.closest("[data-cat]"); if (c) { openSheet(false); setBar(c.dataset.cat === "వీడియోలు" ? "వీడియోలు" : "home"); pick(c.dataset.cat); }
  };
  const themeBtn = root.querySelector(".m-theme"), real = () => document.getElementById("themeBtn");
  const label = () => { themeBtn.innerHTML = (real()?.textContent || "").includes("లైట్") ? IC.sun : IC.moon; };
  themeBtn.onclick = () => { real()?.click(); label(); };
  root.querySelector(".m-theme2").onclick = () => { real()?.click(); label(); };
  setTimeout(label, 0);
  render("తాజా");
})();

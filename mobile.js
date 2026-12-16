// Phone experience (≤720px). One bottom menu on every screen: home, shorts, story pages.
//  - Home: one header, category tabs, lead story, plain list (desktop sections hidden by mobile.css).
//  - Shorts: the bottom menu stays; the phone's Back button closes shorts.
//  - Story pages (body[data-page=story]): top bar with back + share, "more news", same bottom menu.
(() => {
  const C = window.ICON_CONTENT, A = (C && C.articles || []).filter((a) => a.status !== "draft");
  const story = document.body.dataset.page === "story";
  const base = story ? "../../" : "";
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ago = (t) => { const m = Math.max(1, Math.round((Date.now() / 1000 - t) / 60));
    return m < 60 ? `${m} నిమిషాలు` : m < 1440 ? `${Math.round(m / 60)} గంటలు` : `${Math.round(m / 1440)} రోజులు`; };
  const tone = { "రాజకీయాలు": "c-pol", "సినిమా": "c-cin", "ఎన్నారై": "c-nri", "స్పోర్ట్స్": "c-spo", "బిజినెస్": "c-biz", "రివ్యూలు": "c-cin", "వీడియోలు": "c-vid" };
  const img = (src) => /^(https?:|\/|data:)/.test(src) ? src : base + src;
  const pic = (a, cls) => a.image ? `<img class="${cls}" src="${esc(img(a.image))}" alt="" loading="lazy">`
    : `<span class="${cls} m-ph ${tone[a.cat] || "c-pol"}"><img src="${base}assets/favicon.svg" alt=""></span>`;
  const meta = (a) => `<span class="m-cat">${esc(a.cat)}</span> · ${ago(a.published || a.updated)}${a.live && a.live.length ? ' · <b class="m-live">లైవ్</b>' : ""}`;
  const sorted = A.slice().sort((x, y) => (y.lead - x.lead) || (y.published - x.published));
  const row = (a) => `<a class="m-row" href="${base}a/${a.id}/"><div><h2>${esc(a.title)}</h2><div class="m-meta">${meta(a)}</div></div>${pic(a, "m-thumb")}</a>`;
  const SECTIONS = ["తాజా", "రాజకీయాలు", "సినిమా", "రివ్యూలు", "ఎన్నారై", "బిజినెస్", "స్పోర్ట్స్", "వీడియోలు"];

  // Line icons from Lucide (lucide.dev, ISC licence — free to use, no attribution needed)
  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    home: svg('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    zap: svg('<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>'),
    play: svg('<circle cx="12" cy="12" r="10"/><path d="M10 8.5v7l6-3.5z"/>'),
    star: svg('<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>'),
    menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    moon: svg('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
    back: svg('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'),
    share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>'),
  };

  // ---- theme (same storage key as the desktop toggle)
  const getTheme = () => { try { return JSON.parse(localStorage.getItem("icon-theme")); } catch { return null; } };
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
  if (story && getTheme()) document.documentElement.dataset.theme = getTheme();
  const toggleTheme = () => { const t = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = t;
    try { localStorage.setItem("icon-theme", JSON.stringify(t)); } catch {} paintTheme(); };
  const paintTheme = () => document.querySelectorAll(".m-theme").forEach((b) => { b.innerHTML = isDark() ? IC.sun : IC.moon; });

  // ---- bottom menu + sections sheet (shared by every phone screen)
  const chrome = document.createElement("div");
  chrome.id = "m-chrome";
  chrome.innerHTML = `
    <nav class="m-bar" aria-label="మెనూ">
      <button type="button" data-go="home"><i>${IC.home}</i>హోమ్</button>
      <button type="button" data-go="shorts"><i>${IC.zap}</i>షార్ట్స్</button>
      <button type="button" data-go="వీడియోలు"><i>${IC.play}</i>వీడియోలు</button>
      <button type="button" data-go="me"><i>${IC.star}</i>మై ఐకాన్</button>
      <button type="button" data-go="menu"><i>${IC.menu}</i>మెనూ</button>
    </nav>
    <div class="m-sheet" hidden><div class="m-sheet-in">
      <div class="m-grab"></div>
      <h3>విభాగాలు</h3>
      <div class="m-grid">${SECTIONS.map((c) => `<button type="button" data-cat="${c}">${c}</button>`).join("")}</div>
      <h3>మరిన్ని</h3>
      <div class="m-links"><button type="button" class="m-theme2">${IC.moon}<span>డార్క్ / లైట్</span></button></div>
    </div></div>`;
  document.body.append(chrome);
  const bar = chrome.querySelector(".m-bar"), sheet = chrome.querySelector(".m-sheet");
  // Keep the menu on screen whenever Shorts is open, however it was opened (inline !important beats any stylesheet).
  const phone = matchMedia("(max-width: 720px)");
  const pinMenu = () => {
    const on = document.body.classList.contains("shorts-mode") && phone.matches;
    if (on) chrome.style.setProperty("display", "block", "important"); else chrome.style.removeProperty("display");
    const sh = document.getElementById("shorts");
    if (sh) { if (on) sh.style.setProperty("bottom", "calc(62px + env(safe-area-inset-bottom))", "important"); else sh.style.removeProperty("bottom"); }
    if (on) bar.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x.dataset.go === "shorts"));
  };
  new MutationObserver(pinMenu).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  phone.addEventListener?.("change", pinMenu);
  const setBar = (go) => bar.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x.dataset.go === go));
  const openSheet = (open) => { sheet.hidden = !open; document.body.classList.toggle("m-locked", open); };
  chrome.querySelector(".m-theme2").onclick = () => { toggleTheme(); openSheet(false); };

  // ---------------- story page ----------------
  if (story) {
    const title = document.querySelector("h1")?.textContent || "";
    const top = document.createElement("header");
    top.className = "m-top m-story-top";
    top.innerHTML = `<a class="m-btn m-icon m-back" href="${base}" aria-label="వెనక్కి">${IC.back}</a>
      <a href="${base}" class="m-logo m-logo-c"><img class="light" src="${base}assets/logo-lockup-light.png" alt="ఐకాన్ తెలుగు"><img class="dark" src="${base}assets/logo-lockup-dark.png" alt=""></a>
      <button type="button" class="m-btn m-icon m-share" aria-label="షేర్">${IC.share}</button>`;
    document.body.prepend(top);
    top.querySelector(".m-back").onclick = (e) => {
      if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) { e.preventDefault(); history.back(); }
    };
    top.querySelector(".m-share").onclick = () => {
      const data = { title, url: location.href };
      if (navigator.share) navigator.share(data).catch(() => {});
      else location.href = "https://wa.me/?text=" + encodeURIComponent(title + "\n" + location.href);
    };
    const id = location.pathname.split("/").filter(Boolean).pop();
    const me = sorted.find((a) => a.id === id);
    const more = sorted.filter((a) => a.id !== id).sort((x, y) => (me && (y.cat === me.cat) - (x.cat === me.cat)) || 0).slice(0, 6);
    if (more.length) document.querySelector("main")?.insertAdjacentHTML("beforeend",
      `<section class="m-more"><h3>మరిన్ని వార్తలు</h3>${more.map(row).join("")}</section>`);
    bar.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return; const go = b.dataset.go;
      if (go === "menu") { openSheet(sheet.hidden); setBar(sheet.hidden ? "" : "menu"); return; }
      location.href = base + (go === "home" ? "" : go === "shorts" ? "#shorts" : go === "me" ? "#me" : "#cat=" + encodeURIComponent(go));
    };
    sheet.onclick = (e) => {
      if (e.target === sheet) { openSheet(false); setBar(""); return; }
      const c = e.target.closest("[data-cat]"); if (c) location.href = base + "#cat=" + encodeURIComponent(c.dataset.cat);
    };
    paintTheme();
    return;
  }

  // ---------------- home page ----------------
  if (!A.length) return;
  const cats = ["తాజా", ...new Set(sorted.map((a) => a.cat))];
  const brk = sorted.find((a) => a.breaking);
  const root = document.createElement("div");
  root.id = "m-home";
  root.innerHTML = `
    <header class="m-top">
      <a href="./" class="m-logo"><img class="light" src="assets/logo-lockup-light.png" alt="ఐకాన్ తెలుగు"><img class="dark" src="assets/logo-lockup-dark.png" alt=""></a>
      <button type="button" class="m-btn m-icon m-theme" aria-label="డార్క్ / లైట్">${IC.moon}</button>
    </header>
    <nav class="m-tabs">${cats.map((c, i) => `<button type="button"${i ? "" : ' class="on"'}>${esc(c)}</button>`).join("")}</nav>
    ${brk ? `<a class="m-brk" href="a/${brk.id}/"><b>బ్రేకింగ్</b><span>${esc(brk.title)}</span></a>` : ""}
    <main class="m-feed"></main>
    <footer class="m-foot">© ${new Date().getFullYear()} ఐకాన్ తెలుగు · తెలుగు వార్తలకు కొత్త ఐకాన్</footer>`;
  document.body.prepend(root);

  const feed = root.querySelector(".m-feed");
  const render = (cat) => {
    const list = cat === "తాజా" ? sorted : sorted.filter((a) => a.cat === cat);
    const [lead, ...rest] = list;
    feed.innerHTML = !lead ? `<p class="m-empty">“${esc(cat)}” విభాగంలో ఇంకా వార్తలు లేవు.<br><button type="button" class="m-btn" data-all>తాజా వార్తలు చూడండి</button></p>` : `
      <a class="m-lead" href="a/${lead.id}/">${pic(lead, "m-lead-img")}
        <div class="m-meta">${meta(lead)}</div><h1>${esc(lead.title)}</h1>${lead.dek ? `<p>${esc(lead.dek)}</p>` : ""}</a>
      ${rest.map(row).join("")}`;
    feed.querySelector("[data-all]")?.addEventListener("click", () => { pick("తాజా"); setBar("home"); });
  };
  const tabs = root.querySelector(".m-tabs");
  const pick = (cat) => {
    if (![...tabs.children].some((x) => x.textContent === cat)) tabs.insertAdjacentHTML("beforeend", `<button type="button">${esc(cat)}</button>`);
    const b = [...tabs.children].find((x) => x.textContent === cat);
    [...tabs.children].forEach((x) => x.classList.toggle("on", x === b));
    b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    render(cat); scrollTo({ top: 0, behavior: "smooth" });
  };
  tabs.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; pick(b.textContent); setBar(b.textContent === "వీడియోలు" ? "వీడియోలు" : "home"); };

  // Shorts: the bottom menu stays visible; phone Back closes shorts.
  const inShorts = () => document.body.classList.contains("shorts-mode");
  const exitBtn = () => document.querySelector("#shorts .sh-full:not(.sh-me)");
  const openShorts = () => {
    if (inShorts()) return;
    document.querySelector(".to-shorts")?.click(); setBar("shorts");
    if (location.hash !== "#shorts") history.pushState({ shorts: 1 }, "", "#shorts");
  };
  const closeShorts = () => { if (inShorts()) exitBtn()?.click(); };
  addEventListener("popstate", () => { if (location.hash !== "#shorts") { closeShorts(); setBar("home"); } });
  document.querySelector("#shorts .sh-full:not(.sh-me)")?.addEventListener("click", () => {
    setBar("home"); if (location.hash === "#shorts") history.replaceState(null, "", location.pathname);
  });

  bar.onclick = (e) => {
    const b = e.target.closest("button"); if (!b) return; const go = b.dataset.go;
    if (go === "menu") { openSheet(sheet.hidden); setBar(sheet.hidden ? (inShorts() ? "shorts" : "home") : "menu"); return; }
    openSheet(false);
    if (go === "shorts") return openShorts();
    if (inShorts()) { history.replaceState(null, "", location.pathname); closeShorts(); }
    if (go === "home") { setBar("home"); pick("తాజా"); }
    else if (go === "me") { setBar("home"); window.Icon?.openPrefs ? window.Icon.openPrefs() : document.getElementById("myIcon")?.click(); }
    else { setBar(go); pick(go); }
  };
  sheet.onclick = (e) => {
    if (e.target === sheet) { openSheet(false); setBar(inShorts() ? "shorts" : "home"); return; }
    const c = e.target.closest("[data-cat]"); if (!c) return;
    openSheet(false); if (inShorts()) { history.replaceState(null, "", location.pathname); closeShorts(); }
    setBar(c.dataset.cat === "వీడియోలు" ? "వీడియోలు" : "home"); pick(c.dataset.cat);
  };
  root.querySelector(".m-theme").onclick = toggleTheme;

  // Links from story pages: #shorts, #me, #cat=…
  const h = decodeURIComponent(location.hash);
  setBar("home"); render("తాజా");
  if (h === "#shorts") { history.replaceState(null, "", location.pathname); openShorts(); }
  else if (h === "#me") { history.replaceState(null, "", location.pathname); setTimeout(() => window.Icon?.openPrefs?.(), 50); }
  else if (h.startsWith("#cat=")) { history.replaceState(null, "", location.pathname); const c = h.slice(5); pick(c); setBar(c === "వీడియోలు" ? "వీడియోలు" : "home"); }
  paintTheme(); pinMenu();
})();

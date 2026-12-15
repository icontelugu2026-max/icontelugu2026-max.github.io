(() => {
  const D = window.DEMO, $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bg = (img) => (img ? ` style="background-image:url('${esc(img)}')"` : "");
  const thumb = (c, tag, extra = "", img = "") => `<div class="thumb ${c}${img ? " has-img" : ""}"${bg(img)}>${tag ? `<span class="tag">${esc(tag)}</span>` : ""}${extra}</div>`;
  const href = (s) => esc(s.url || "#");
  const card = (s, c, cat) => `<a href="${href(s)}">${thumb(s.c || c, cat, "", s.img)}<h3>${esc(s.title)}</h3><div class="meta">${esc(s.time)}</div></a>`;

  $("today").textContent = new Date().toLocaleDateString("te-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("yr").textContent = new Date().getFullYear();
  if (D.real) document.querySelector(".demo-banner")?.remove();

  const t = D.ticker.map((x) => `<span>${esc(x)}</span>`).join("");
  $("tick").innerHTML = t + t;

  const L = D.lead;
  $("lead").href = L.url || "#";
  $("lead").innerHTML = `${thumb(L.c, L.cat, L.video ? '<span class="play"></span>' : "", L.img)}<h2>${esc(L.title)}</h2><p>${esc(L.dek)}</p><div class="meta"><b>ఐకాన్ డెస్క్</b> · ${esc(L.time)}</div>`;
  $("side").innerHTML = D.side.map((s) => `<a class="row" href="${href(s)}">${thumb(s.c, "", "", s.img)}<div><p class="eyebrow">${esc(s.cat)}</p><h3>${esc(s.title)}</h3><div class="meta">${esc(s.time)}</div></div></a>`).join("");

  $("pol").innerHTML = D.pol.map((s) => card(s, "c-pol", "రాజకీయాలు")).join("");
  $("most").innerHTML = D.most.map((x) => typeof x === "string" ? `<li><a href="#">${esc(x)}</a></li>` : `<li><a href="${href(x)}">${esc(x.title)}</a></li>`).join("");
  $("cin").innerHTML = D.cin.map((s) => card(s, "c-cin", "సినిమా")).join("");
  $("rev").innerHTML = D.rev.map((s) => {
    const full = Math.round(s.r || 0);
    const stars = s.r != null ? `<div class="stars"><i>${"★".repeat(full)}${"☆".repeat(5 - full)}</i><span>${s.r}/5</span></div>` : "";
    return `<a class="rev" href="${href(s)}">${thumb("c-cin", "రివ్యూ", "", s.img)}<h3>${esc(s.title)}</h3>${stars}</a>`;
  }).join("");
  $("vid").innerHTML = D.vid.map((s) => `<a href="${href(s)}">${thumb("c-vid", D.real ? "వీడియో" : s.time, '<span class="play"></span>', s.img)}<h3>${esc(s.title)}</h3></a>`).join("");
  $("nriG").innerHTML = D.nri.map((s) => card(s, "c-nri", "ఎన్నారై")).join("");
})();

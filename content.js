// Turns Icon Studio stories (content/articles.js) into the shape the page scripts render.
// With no published stories the demo data stays, so the layout can still be previewed.
(() => {
  const C = window.ICON_CONTENT, A = (C && C.articles) || [];
  if (!A.length) return;
  const CLS = { "రాజకీయాలు": "c-pol", "సినిమా": "c-cin", "రివ్యూలు": "c-cin", "ఎన్నారై": "c-nri", "బిజినెస్": "c-biz", "స్పోర్ట్స్": "c-spo", "వీడియోలు": "c-vid" };
  const ago = (ts) => {
    const m = Math.max(0, Math.round((Date.now() / 1000 - ts) / 60));
    return m < 60 ? `${m || 1} ని` : m < 1440 ? `${Math.round(m / 60)} గం` : `${Math.round(m / 1440)} రోజు`;
  };
  const ytThumb = (u) => { const m = /(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/.exec(u || ""); return m ? `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` : ""; };
  const S = A.map((a) => ({
    id: a.id, title: a.title, dek: a.dek || "", sum: a.dek || "", cat: a.cat, district: a.district || "", c: CLS[a.cat] || "c-pol",
    img: a.image || ytThumb(a.video), video: !!a.video, r: a.rating, time: ago(a.published || a.updated), url: `a/${a.id}/`,
    lead: a.lead, breaking: a.breaking, live: a.live || [],
  }));
  const by = (cat) => S.filter((s) => s.cat === cat).slice(0, 8);
  const lead = S.find((s) => s.lead) || S[0];
  const rest = S.filter((s) => s !== lead);
  const liveStory = S.find((s) => s.live.length);
  const brk = S.filter((s) => s.breaking).map((s) => s.title);

  Object.assign(window.DEMO, {
    real: true,
    ticker: (brk.length ? brk : S.slice(0, 6).map((s) => s.title)),
    lead: lead,
    side: rest.slice(0, 4),
    pol: by("రాజకీయాలు"), cin: by("సినిమా"), nri: by("ఎన్నారై"),
    rev: by("రివ్యూలు"),
    vid: S.filter((s) => s.video).slice(0, 8),
    most: rest.slice(0, 5).map((s) => ({ title: s.title, url: s.url })),
    shorts: S,
    live: liveStory ? { title: liveStory.title, url: liveStory.url, entries: liveStory.live, incoming: [] } : null,
    reels: S.filter((s) => s.video).slice(0, 8).map((s) => ({ title: s.title, len: "", c: "c-vid", img: s.img, url: s.url })),
  });
})();

// Small helpers shared by every page.
window.UI = (() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, kids = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === "text" ? (n.textContent = v) : n.setAttribute(k, v);
    for (const kid of [].concat(kids)) if (kid !== "" && kid != null) n.append(kid);
    return n;
  };
  const paragraphs = (s) => s.split(/\n\s*\n/).map((p) => el("p", { text: p.trim() }));
  // Who wrote a session: the DM's invisible narrator, or us from our own notes and recordings.
  // Our own write-ups open with a note on where they came from ("Jurnal belum menulis sesi ini..."):
  // show that note as the source line and start the story after it.
  const lead = (s) => s.fromTable && /^Jurnal (belum|tidak)/.test(s.text.trim()) ? s.text.trim().split(/\n\s*\n/)[0] : null;
  const source = (s) => lead(s) || (s.fromTable ? "Ditulis dari catatan meja kita." : "Dari jurnal tak terlihat.");
  const body = (s) => { const l = lead(s); return l ? s.text.trim().slice(l.length).trim() : s.text; };
  const fresh = () => {
    const c = window.CAMPAIGN, f = $("fresh");
    if (f) f.textContent = `Terakhir diperbarui setelah sesi ${c.lastUpdate.session}, ${c.lastUpdate.date}.`;
  };
  return { $, el, paragraphs, source, body, fresh };
})();

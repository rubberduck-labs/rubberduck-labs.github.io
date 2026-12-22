// Prøveeksamen og øving per område for CCA-sidene. Siden definerer Q (spørsmålene, riktige alternativer først i o) og CERT før dette skriptet.
(() => {
  const C = CERT, LETTERS = "ABCDE", $ = id => document.getElementById(id);
  const track = (e, l) => { try { window.rdTrack && window.rdTrack(e, l); } catch (x) {} };
  const nOf = q => q.n || 1;
  const strip = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
  const claudeUrl = t => "https://claude.ai/new?q=" + encodeURIComponent(t);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const all = Q.map((q, i) => i);

  const css = document.createElement("style");
  css.textContent = `
  .exam-head { display:flex; justify-content:space-between; align-items:center; gap:12px; font-size:.9rem; color:var(--muted) }
  .clock { font:600 1.05rem var(--mono); color:var(--fg); font-variant-numeric:tabular-nums }
  .clock.low { color:var(--bad) }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(36px,1fr)); gap:4px; margin:18px 0 0 }
  .grid button { font:500 .8rem var(--mono); height:32px; border:1px solid var(--line); border-radius:4px; background:var(--opt); color:var(--muted); cursor:pointer }
  .grid button.done { background:var(--fill); color:var(--fg) }
  .grid button.flag { border-color:var(--bad); box-shadow:inset 0 -3px 0 var(--bad) }
  .grid button.cur { outline:2px solid var(--accent); outline-offset:1px; color:var(--fg) }
  .rules-list { margin:14px 0 20px; padding-left:20px; display:flex; flex-direction:column; gap:4px }
  .legend { font-size:.82rem; color:var(--muted); margin:8px 0 0 }
  .actions { flex-wrap:wrap }
  .art { font:.82rem/1.5 var(--mono); background:var(--opt); border:1px solid var(--line); border-radius:6px; padding:10px 12px; margin:10px 0; white-space:pre-wrap; overflow-wrap:anywhere; font-weight:400 }`;
  document.head.append(css);

  // ---- valg av spørsmål
  function examIds() {
    const picked = [];
    C.counts.forEach((k, d) => picked.push(...shuffle(all.filter(i => Q[i].d === d)).slice(0, k)));
    const order = shuffle(picked);
    if (!C.scenarios) return order;
    const scen = shuffle(C.scenarios.map((_, i) => i).slice(1));
    const rank = i => Q[i].s ? scen.indexOf(Q[i].s) : scen.length;
    return order.sort((a, b) => rank(a) - rank(b));
  }
  const newRun = ids => ({ order: ids, perm: Object.fromEntries(ids.map(i => [i, shuffle(Q[i].o.map((_, k) => k))])), pos: 0, pick: {}, flag: {}, shown: {}, done: false });
  function valid(s) {
    return !!s && Array.isArray(s.order) && s.order.length === C.counts.reduce((a, b) => a + b, 0) && new Set(s.order).size === s.order.length &&
      s.order.every(i => Number.isInteger(i) && Q[i] && Array.isArray(s.perm && s.perm[i]) && s.perm[i].length === Q[i].o.length && [...s.perm[i]].sort().join() === Q[i].o.map((_, k) => k).join()) &&
      Number.isInteger(s.pos) && s.pos >= 0 && s.pos < s.order.length && s.pick && typeof s.pick === "object" && s.flag && typeof s.end === "number";
  }

  let exam = null, practice = null, confirmSubmit = false, focusSel = null;
  const load = () => { try { const s = JSON.parse(localStorage.getItem(C.key)); return valid(s) ? s : null; } catch (e) { return null; } };
  exam = load();
  // En annen fane har lagret: bruk den nyeste, så denne ikke skriver over svar eller en levert prøve.
  window.addEventListener("storage", e => { if (e.key === C.key) { exam = load(); confirmSubmit = false; render(); } });
  function save() {
    let ok = true;
    try { if (exam) localStorage.setItem(C.key, JSON.stringify(exam)); else localStorage.removeItem(C.key); } catch (e) { ok = false; }
    $("store-note").textContent = ok ? "Progress is saved in this browser." : "This browser isn't saving progress, so a reload starts over.";
  }
  const areaFromHash = () => C.anchors.indexOf((location.hash || "").slice(1));
  const run = () => practice || exam;

  const picks = (r, qi) => { const p = r.pick[qi]; return p === undefined ? [] : Array.isArray(p) ? p : [p]; };
  const correct = (r, qi) => { const p = picks(r, qi), n = nOf(Q[qi]); return p.length === n && p.every(x => x < n); };
  const answered = (r, qi) => picks(r, qi).length === nOf(Q[qi]);
  const where = q => (q.s && C.scenarios ? C.scenarios[q.s] + " · " : "") + C.domains[q.d];
  const rightText = q => q.o.slice(0, nOf(q)).join(" + ");
  const links = q => `<span class="read">Read more: ${q.l.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).concat(`<a href="${C.guide}${C.anchors[q.d]}/">Study guide: ${C.domains[q.d]}</a>`).join(" · ")}</span>`;
  const intro = `I'm studying for Anthropic's ${C.name}.`;
  function askUrl(r, qi) {
    const q = Q[qi], perm = r.perm[qi], letter = oi => LETTERS[perm.indexOf(oi)];
    return claudeUrl([intro + " Help me with this practice question.", "", "Question: " + strip(q.q), ...perm.map((oi, k) => LETTERS[k] + ". " + strip(q.o[oi])), "",
      "My answer: " + (picks(r, qi).map(letter).join(" and ") || "none"), "Correct answer: " + q.o.slice(0, nOf(q)).map((_, oi) => letter(oi)).join(" and "), "",
      "Explain why the correct answer is right and, if mine is different, why mine is wrong, based on Anthropic's current docs. Then ask me one similar question."].join("\n"));
  }

  function options(r, qi, reveal) {
    const q = Q[qi], n = nOf(q), sel = picks(r, qi);
    return r.perm[qi].map((oi, k) => {
      let c = "opt" + (n > 1 ? " multi" : "");
      if (reveal) { if (oi < n) c += " right"; else if (sel.includes(oi)) c += " wrong"; } else if (sel.includes(oi)) c += " sel";
      const mark = reveal ? (oi < n ? `<span class="tag ok">Correct answer</span>` : sel.includes(oi) ? `<span class="tag no">Your answer</span>` : "") : "";
      return `<li><button class="${c}" data-oi="${oi}" aria-pressed="${sel.includes(oi)}" ${reveal ? "disabled" : ""}><span class="k">${LETTERS[k]}</span><span class="otext">${q.o[oi]}${mark}</span></button></li>`;
    }).join("");
  }
  function choose(r, qi, oi) {
    const n = nOf(Q[qi]);
    if (n === 1) r.pick[qi] = oi;
    else {
      const cur = picks(r, qi).slice(), at = cur.indexOf(oi);
      if (at >= 0) cur.splice(at, 1); else if (cur.length < n) cur.push(oi);
      r.pick[qi] = cur;
    }
    focusSel = `.opt[data-oi="${oi}"]`;
  }
  const question = (r, qi, reveal) => {
    const q = Q[qi], n = nOf(q);
    return `<div class="q" id="qtext" tabindex="-1">${q.q}</div>
      ${n > 1 && !reveal ? `<p class="hint">Select ${n === 2 ? "two" : n}. ${picks(r, qi).length} of ${n} selected.</p>` : ""}
      <ul class="opts">${options(r, qi, reveal)}</ul>`;
  };
  const progress = x => { $("progress").innerHTML = `<i style="width:${Math.round(100 * x)}%"></i>`; };

  // ---- startside
  function renderStart() {
    progress(0);
    $("sheet").innerHTML = `
      <div class="meta"><span>${C.code}</span><span>Practice exam</span></div>
      <p class="q" id="qtext" tabindex="-1">Sit it like the real exam.</p>
      <ul class="rules-list">
        <li>${C.counts.reduce((a, b) => a + b, 0)} questions, weighted by area like the exam.</li>
        <li>120 minutes. The clock keeps running if you close the page.</li>
        <li>No answers until you submit. Flag questions and go back to them.</li>
        <li>Pass mark here: ${C.pass}%. The real exam reports a scaled score and passes at 720 of 1,000.</li>
        ${C.scenarios ? `<li>Questions are grouped by scenario, as on the exam.</li>` : ""}
      </ul>
      <div class="actions"><button class="btn primary" id="start">Start practice exam</button></div>`;
    $("start").onclick = () => { exam = newRun(examIds()); exam.end = Date.now() + 120 * 60_000; focusSel = "#qtext"; track("cca_start", C.track + "Exam"); save(); render(); };
  }

  // ---- selve prøven
  const left = () => Math.max(0, exam.end - Date.now());
  const clockText = ms => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
  function submit() {
    exam.done = true; exam.used = Math.min(120 * 60_000, 120 * 60_000 - left()); confirmSubmit = false; focusSel = "#score";
    track("cca_score", `${C.track}Exam ${exam.order.filter(i => correct(exam, i)).length} of ${exam.order.length}`);
    save(); render();
  }
  function renderExam() {
    const r = exam, qi = r.order[r.pos], q = Q[qi], total = r.order.length;
    const unanswered = r.order.filter(i => !answered(r, i)).length, flagged = r.order.filter(i => r.flag[i]).length;
    progress((total - unanswered) / total);
    $("sheet").innerHTML = `
      <div class="exam-head"><span>Question ${r.pos + 1} of ${total}</span><span class="clock ${left() < 600_000 ? "low" : ""}" id="clock" role="timer">${clockText(left())}</span></div>
      <div class="meta"><span>${q.s && C.scenarios ? "Scenario: " + C.scenarios[q.s] : ""}</span></div>
      ${question(r, qi, false)}
      <div class="actions">
        <button class="btn" id="back" ${r.pos === 0 ? "disabled" : ""}>Previous</button>
        <button class="btn" id="flag" aria-pressed="${!!r.flag[qi]}">${r.flag[qi] ? "Unflag" : "Flag for review"}</button>
        <button class="btn primary" id="next" ${r.pos === total - 1 ? "disabled" : ""}>Next</button>
      </div>
      <nav class="grid" aria-label="Questions">${r.order.map((i, k) => `<button data-k="${k}" class="${answered(r, i) ? "done" : ""} ${r.flag[i] ? "flag" : ""} ${k === r.pos ? "cur" : ""}" aria-label="Question ${k + 1}${answered(r, i) ? ", answered" : ""}${r.flag[i] ? ", flagged" : ""}">${k + 1}</button>`).join("")}</nav>
      <p class="legend">Grey: answered. Red underline: flagged.</p>
      <div class="actions">${confirmSubmit
        ? `<span>${unanswered} unanswered, ${flagged} flagged. Submit anyway?</span><button class="btn primary" id="yes">Submit</button><button class="btn" id="no">Keep working</button>`
        : `<button class="btn" id="submit">Submit exam</button>`}</div>`;
    $("sheet").querySelectorAll(".opt").forEach(b => b.onclick = () => { choose(r, qi, +b.dataset.oi); save(); render(); });
    $("sheet").querySelectorAll(".grid button").forEach(b => b.onclick = () => { r.pos = +b.dataset.k; focusSel = "#qtext"; save(); render(); });
    $("back").onclick = () => { r.pos--; focusSel = "#qtext"; save(); render(); };
    $("next").onclick = () => { r.pos++; focusSel = "#qtext"; save(); render(); };
    $("flag").onclick = () => { r.flag[qi] = !r.flag[qi]; focusSel = "#flag"; save(); render(); };
    if ($("submit")) $("submit").onclick = () => { if (unanswered || flagged) { confirmSubmit = true; focusSel = "#yes"; render(); } else submit(); };
    if ($("yes")) { $("yes").onclick = submit; $("no").onclick = () => { confirmSubmit = false; focusSel = "#submit"; render(); }; }
  }
  setInterval(() => {
    if (!exam || exam.done) return;
    if (!left()) { practice = null; return submit(); }
    const c = $("clock");
    if (c) { c.textContent = clockText(left()); c.classList.toggle("low", left() < 600_000); }
  }, 500);

  // ---- resultat
  function renderResults() {
    const r = exam, n = r.order.length, ok = r.order.filter(i => correct(r, i)).length, pct = Math.round(100 * ok / n), pass = 100 * ok >= C.pass * n;
    const byDomain = C.domains.map((name, d) => [name, r.order.filter(i => Q[i].d === d)]);
    const missed = r.order.filter(i => !correct(r, i));
    const bars = byDomain.filter(([, ids]) => ids.length).map(([name, ids]) => {
      const c = ids.filter(i => correct(r, i)).length, p = Math.round(100 * c / ids.length);
      return `<div class="drow"><span>${name}</span><div class="bar"><i class="${p < C.pass ? "low" : ""}" style="width:${Math.max(p, 2)}%"></i></div><span class="n">${c} of ${ids.length}</span></div>`;
    }).join("");
    const plan = claudeUrl([intro + ` My practice exam result: ${ok} of ${n} (${pct}%).`, ...byDomain.filter(([, ids]) => ids.length).map(([name, ids]) => `${name}: ${ids.filter(i => correct(r, i)).length} of ${ids.length}`), "", "Make me a short study plan for the weakest areas, pointing to the exam guide and Anthropic's docs. Then quiz me on the first topic, one question at a time."].join("\n"));
    const item = qi => {
      const good = correct(r, qi), mine = picks(r, qi).map(i => Q[qi].o[i]).join(" + ") || "none";
      return `<li class="${good ? "ok" : "no"}"><details><summary><span class="mark">${good ? "✓" : "✗"}</span><span>${Q[qi].q}</span></summary>
        <div class="body"><span class="small">${where(Q[qi])}</span>${good ? "" : `<span class="yours">Your answer: ${mine}</span>`}<span class="ans">Correct: ${rightText(Q[qi])}</span><span class="w">${Q[qi].w}</span>${links(Q[qi])}<span class="small"><a href="${askUrl(r, qi)}" target="_blank" rel="noopener">Ask Claude about this question</a></span></div></details></li>`;
    };
    progress(1);
    $("sheet").innerHTML = `
      <div class="meta"><span>${C.code} practice exam</span><span>Results</span></div>
      <div class="score" id="score" tabindex="-1"><b>${ok} of ${n}</b><span class="verdict ${pass ? "ok" : "no"}">${pass ? "Pass" : "Not yet"} · ${pct}%</span><span class="fine">Time used ${clockText(r.used || 0)}. ${C.pass}% is our practice mark, not a prediction: the real exam reports a scaled score and passes at 720 of 1,000.</span></div>
      <div class="group"><h2>By area</h2>${bars}</div>
      <div class="actions"><button class="btn primary" id="again">New practice exam</button>${missed.length ? `<button class="btn" id="retry">Practise the ${missed.length} I missed</button>` : ""}<a href="${plan}" target="_blank" rel="noopener">Make a study plan with Claude</a></div>
      ${missed.length ? `<h2>Missed</h2><ul class="review">${missed.map(item).join("")}</ul>` : ""}
      ${missed.length < n ? `<h2>Correct</h2><ul class="review">${r.order.filter(i => correct(r, i)).map(item).join("")}</ul>` : ""}`;
    $("again").onclick = () => { exam = null; focusSel = "#qtext"; save(); render(); };
    if (missed.length) $("retry").onclick = () => { practice = newRun(shuffle(missed)); practice.title = "Missed questions"; focusSel = "#qtext"; render(); };
  }

  // ---- øving: fasit etter hvert spørsmål, lagres ikke
  function renderPractice() {
    const r = practice, total = r.order.length;
    if (r.done) {
      progress(1);
      $("sheet").innerHTML = `<div class="meta"><span>${r.title}</span><span>Practice</span></div><div class="score" id="score" tabindex="-1"><b>${r.order.filter(i => correct(r, i)).length} of ${total}</b></div><div class="actions"><button class="btn primary" id="leave">Go to the practice exam</button></div>`;
    } else {
      const qi = r.order[r.pos], q = Q[qi], reveal = !!r.shown[qi];
      progress(r.pos / total);
      $("sheet").innerHTML = `<div class="meta"><span>${r.title}</span><span>${r.pos + 1} of ${total}</span></div>
        ${question(r, qi, reveal)}
        ${reveal ? `<div class="why"><span><b class="${correct(r, qi) ? "ok" : "no"}">${correct(r, qi) ? "Correct." : "Not quite."}</b> ${q.w}</span>${links(q)}<span class="askc"><a href="${askUrl(r, qi)}" target="_blank" rel="noopener">Ask Claude about this question</a></span></div>` : ""}
        <div class="actions"><button class="btn" id="leave">Leave practice</button><button class="btn primary" id="go" ${!reveal && !answered(r, qi) ? "disabled" : ""}>${!reveal ? "Check answer" : r.pos === total - 1 ? "Finish" : "Next"}</button></div>`;
      $("sheet").querySelectorAll(".opt").forEach(b => b.onclick = () => { choose(r, qi, +b.dataset.oi); render(); });
      $("go").onclick = () => { if (!reveal) { r.shown[qi] = true; focusSel = "#go"; } else if (r.pos === total - 1) { r.done = true; focusSel = "#score"; } else { r.pos++; focusSel = "#qtext"; } render(); };
    }
    $("leave").onclick = () => { practice = null; try { history.replaceState(null, "", location.pathname); } catch (e) {} focusSel = "#qtext"; render(); };
  }

  function render() {
    if (practice) renderPractice(); else if (!exam) renderStart(); else if (exam.done) renderResults(); else renderExam();
    if (focusSel) { const el = document.querySelector(focusSel); if (el) el.focus({ preventScroll: focusSel.startsWith(".opt") }); focusSel = null; }
  }
  function fromHash() {
    const d = areaFromHash();
    // Ingen øving med fasit mens en prøve går.
    practice = d < 0 || (exam && !exam.done && left() > 0) ? null : newRun(shuffle(all.filter(i => Q[i].d === d)));
    if (practice) practice.title = C.domains[d];
    render();
  }
  window.addEventListener("hashchange", fromHash);
  if (exam && !exam.done && !left()) submit();
  save(); fromHash();
})();

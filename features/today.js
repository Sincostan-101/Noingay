/* ===================== HÔM NAY: CHUỖI NGÀY, MỤC TIÊU, BÀI CHƯA HOÀN THÀNH =====================
   Dùng ở trang chủ (renderLanding trong index.html). Nạp trước script chính; các biến store, ymd, LESSONS, PRON…
   được đọc lúc gọi hàm nên không phụ thuộc thứ tự nạp.

   - Ngày "có học": có XP từ vựng, có hoạt động trong Lịch sử học (trừ Thành tựu) hoặc có bước bài học được xác nhận.
   - Mục tiêu hôm nay: số hoạt động trong ngày, mặc định 5 (store.prefs.goal):
       mỗi bước bài học xác nhận xong = 1, mỗi 10 XP từ vựng = 1, mỗi bài báo đọc = 1.
   - Bài chưa hoàn thành: bài đã học dở (có tiến độ) hoặc bài mở gần nhất, chưa xác nhận hoàn thành; mới nhất trước. */
const Today = {
  GOALS: [3, 5, 8, 12],
  goal(){ const g = +(store.prefs.goal || 5); return g > 0 ? g : 5; },
  /* các bước đã xác nhận theo ngày: {"2026-12-05": 3, ...} */
  confDays(){
    const out = {};
    for(const src of [store.progress || {}, store.pron || {}])
      for(const id in src){ const c = (src[id] || {}).conf || {}; for(const i in c){ const d = c[i]; if(d) out[d] = (out[d] || 0) + 1; } }
    return out;
  },
  activeDays(){
    const s = new Set(), v = vtState();
    for(const d in v.days) if(v.days[d] > 0) s.add(d);
    for(const e of Hist.list()) if(e.kind !== "ach" && e.at) s.add(ymd(new Date(e.at)));
    for(const d in this.confDays()) s.add(d);
    return s;
  },
  streak(){
    const s = this.activeDays(), d = new Date(); let n = 0;
    if(!s.has(ymd(d))) d.setDate(d.getDate() - 1);
    while(s.has(ymd(d))){ n++; d.setDate(d.getDate() - 1); }
    return n;
  },
  parts(day = ymd(new Date())){
    const steps = this.confDays()[day] || 0, xp = vtState().days[day] || 0;
    const news = new Set(Hist.list().filter(e => e.kind === "news" && e.at && ymd(new Date(e.at)) === day).map(e => e.key)).size;
    return {steps, xp, news, total: steps + Math.floor(xp / 10) + news};
  },
  /* thẻ chuỗi ngày + mục tiêu hôm nay */
  card(){
    const st = this.streak(), p = this.parts(), g = this.goal(), done = Math.min(p.total, g), pct = Math.round(done / g * 100);
    const bits = [p.steps ? `${p.steps} bước bài học` : "", p.xp ? `${p.xp} XP từ vựng` : "", p.news ? `${p.news} bài báo` : ""].filter(Boolean).join(" · ");
    const R = 22, C = 2 * Math.PI * R;
    return `<div class="hcard tdy ${p.total >= g ? "met" : ""}">
      <span class="hcard-k">Chuỗi ngày & mục tiêu</span>
      <div class="tdy-row">
        <div class="tdy-fire" title="Số ngày học liên tiếp"><b>🔥 ${st}</b><small>ngày liên tiếp</small></div>
        <div class="tdy-goal">
          <svg class="tdy-ring" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="${R}" class="tdy-ring-bg"/><circle cx="27" cy="27" r="${R}" class="tdy-ring-fg" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${(C * (1 - pct / 100)).toFixed(1)}"/></svg>
          <span class="tdy-num"><b>${done}/${g}</b><small>mục tiêu</small></span>
        </div>
      </div>
      <span class="tdy-sub">${p.total >= g ? "🎉 Đã đạt mục tiêu hôm nay!" : bits ? `Đã làm: ${bits}` : "Xác nhận 1 bước bài học, ôn 10 XP từ vựng hoặc đọc 1 bài báo = 1 hoạt động."}</span>
      <span class="tdy-set" role="group" aria-label="Đặt mục tiêu mỗi ngày">Mục tiêu mỗi ngày: ${this.GOALS.map(n => `<button data-act="tdygoal" data-v="${n}" aria-pressed="${n === g}">${n}</button>`).join("")}</span>
    </div>`;
  },
  /* danh sách bài chưa hoàn thành của ngôn ngữ đang học */
  unfinished(lang = store.prefs.lang){
    const seen = {}, out = [];
    for(const e of Hist.list()) if(e.at && e.id && !seen[e.id]) seen[e.id] = e.at;
    const last = store.prefs.last;
    const push = (les, kind) => {
      const pc = lesPct(les, kind), done = kind === "pron" ? pronDone(les) : lesDone(les); if(done) return;
      const started = pc > 0 || (kind === "pron" ? pronStarted(les) : lesStarted(les));
      const isLast = last && last.id === les.id;
      if(started || isLast) out.push({les, kind, pc, at: seen[les.id] || (isLast ? 1 : 0)});
    };
    for(const les of (LESSONS[lang] || [])) push(les, "les");
    for(const les of (PRON[lang] || [])) push(les, "pron");
    return out.sort((a, b) => b.at - a.at);
  },
  /* bài nên học tiếp khi chưa có bài dở: bài giao tiếp cơ bản đầu tiên chưa xong */
  nextNew(lang = store.prefs.lang){ return lessonsOf(lang).find(l => !lesDone(l)) || null; },
  unfinishedCard(){
    const L = store.prefs.lang, list = this.unfinished(L), max = 3;
    const row = it => {
      const l = it.les, name = it.kind === "pron" ? l.title + " · " + l.sub : l.title;
      const where = it.kind === "pron" ? "Phát âm" : l.work ? "Công việc" : "Giao tiếp";
      return `<div class="unf-row">
        <span class="unf-t"><b>${esc(name)}</b><small>${where} · ${it.pc}%</small><span class="lprog-b"><i style="width:${it.pc}%"></i></span></span>
        <button class="btn small" data-act="${it.kind === "pron" ? "popen" : "open"}" data-id="${l.id}">Học tiếp →</button></div>`;
    };
    let body;
    if(list.length) body = list.slice(0, max).map(row).join("") + (list.length > max ? `<span class="unf-more">và ${list.length - max} bài khác đang học dở</span>` : "");
    else { const nx = this.nextNew(L);
      body = `<span class="unf-empty">Chưa có bài nào học dở.</span>${nx ? `<div class="unf-row"><span class="unf-t"><b>${esc(nx.title)}</b><small>Bài gợi ý để bắt đầu</small></span><button class="btn small" data-act="open" data-id="${nx.id}">Bắt đầu →</button></div>` : ""}`; }
    return `<div class="hcard unf"><span class="hcard-k">Bài chưa hoàn thành${list.length ? ` · ${list.length}` : ""}</span>${body}</div>`;
  },
  act(act, el){
    if(act === "tdygoal"){ store.prefs.goal = +el.dataset.v; saveStore(); render(); return true; }
    return false;
  }
};
document.addEventListener("click", ev => { const el = ev.target.closest("[data-act^='tdy']"); if(el) Today.act(el.dataset.act, el); });

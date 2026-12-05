/* ===================== GIAO DIỆN ĐIỆN THOẠI (màn hình ≤ 700px) =====================
   - Đầu trang gọn 1 hàng: logo · tên mục · 🔥 chuỗi ngày · nhạc · pomodoro · cài đặt.
   - Thanh tab dưới đáy: Trang chủ · Học (bảng chọn các mục học) · Từ vựng · Lịch · Hồ sơ.
   - Khi đang học một bài (Phát âm, Giao tiếp cơ bản, Công việc): toàn màn hình, ẩn đầu trang và thanh tab,
     chỉ còn nút ✕ (về danh sách bài) và thanh tiến độ các bước.
   - Cài như ứng dụng (PWA): manifest.webmanifest + sw.js; nút cài ở trang chủ (điện thoại) và trong Cài đặt.
   Gắn vào index.html: render() gọi Mobile.paint() ở cuối; setgHtml() thêm Mobile.installRow().
   Kiểu dáng ở mobile/mobile.css. Nạp trước script chính. */
const Mobile = {
  mq: window.matchMedia("(max-width:700px)"),
  on(){ return this.mq.matches; },
  sheet: false,
  deferred: null,
  LEARN: ["pron", "speak", "work", "news", "listen", "story", "grammar"],
  TABS: [
    {id:"home", name:"Trang chủ"},
    {id:"learn", name:"Học"},
    {id:"vocab", name:"Từ vựng"},
    {id:"plan", name:"Lịch"},
    {id:"profile", name:"Hồ sơ"}
  ],
  ICON_LEARN: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7 12 3l10 4-10 4z"/><path d="M6 9v5c0 1.7 2.7 3 6 3s6-1.3 6-3V9"/><path d="M22 7v6"/></svg>',
  ICON_X: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  standalone(){ return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true; },
  isIOS(){ return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); },
  lessonMode(){ return ui.view === "lesson" && (ui.section === "pron" || ui.section === "speak" || ui.section === "work"); },
  activeTab(){ const s = ui.section; return ["home", "vocab", "plan", "profile"].includes(s) ? s : "learn"; },

  /* gọi ở cuối render() */
  paint(){
    const on = this.on(), les = on && this.lessonMode(), b = document.body;
    b.classList.toggle("m-on", on);
    b.classList.toggle("m-lesson", les);
    b.classList.toggle("m-home", on && ui.section === "home");
    if(!on){ this.sheet = false; this.drawTabs(false); return; }
    this.drawTabs(!les);
    this.topBar();
    if(les) this.lessonBar();
    if(ui.section === "home") this.installBanner();
  },
  icon(id){ return id === "learn" ? this.ICON_LEARN : (SECTION_ICONS[id] || ""); },
  drawTabs(show){
    let nav = document.getElementById("mtabs");
    if(!show){ if(nav) nav.remove(); const s = document.getElementById("msheet"); if(s) s.remove(); return; }
    if(!nav){ nav = document.createElement("nav"); nav.id = "mtabs"; nav.className = "mtabs"; nav.setAttribute("aria-label", "Điều hướng chính"); document.body.appendChild(nav); }
    const cur = this.sheet ? "learn" : this.activeTab();
    nav.innerHTML = this.TABS.map(t => `<button ${t.id === "learn" ? 'data-mact="mbsheet"' : `data-act="section" data-v="${t.id}"`} ${cur === t.id ? 'aria-current="page"' : ""}>
      <span class="mt-i" aria-hidden="true">${this.icon(t.id)}</span><span class="mt-t">${t.name}</span></button>`).join("");
    this.drawSheet();
  },
  drawSheet(){
    let sh = document.getElementById("msheet");
    if(!sh){ sh = document.createElement("div"); sh.id = "msheet"; sh.className = "msheet"; document.body.appendChild(sh); }
    sh.classList.toggle("open", this.sheet);
    if(!this.sheet){ sh.innerHTML = ""; sh.setAttribute("aria-hidden", "true"); return; }
    sh.removeAttribute("aria-hidden");
    const items = this.LEARN.map(id => SECTIONS.find(s => s.id === id)).filter(Boolean);
    const L = LANGS.find(g => g.id === store.prefs.lang) || LANGS[0];
    sh.innerHTML = `<div class="msheet-bg" data-mact="mbclose"></div>
      <div class="msheet-box" role="dialog" aria-label="Chọn mục học">
        <span class="msheet-grip" aria-hidden="true"></span>
        <div class="msheet-h"><b>Học gì hôm nay?</b><button class="msheet-lang" data-act="section" data-v="home" title="Đổi ngôn ngữ ở trang chủ"><i class="hlang-ic" style="--c:${L.c}">${L.mark}</i>${L.name}</button></div>
        <div class="msheet-list">${items.map(s => s.ready
          ? `<button data-act="section" data-v="${s.id}" ${ui.section === s.id ? 'aria-current="page"' : ""}><span class="si" aria-hidden="true">${SECTION_ICONS[s.id] || ""}</span><span class="st"><b>${esc(secName(s))}</b><small>${esc(SECTION_DESC[s.id] || "")}</small></span></button>`
          : `<div class="soon"><span class="si" aria-hidden="true">${SECTION_ICONS[s.id] || ""}</span><span class="st"><b>${esc(secName(s))}</b><small>Sắp có</small></span></div>`).join("")}
          <button data-act="section" data-v="history" ${ui.section === "history" ? 'aria-current="page"' : ""}><span class="si" aria-hidden="true">🕘</span><span class="st"><b>Lịch sử học</b><small>Các bài và hoạt động bạn đã làm</small></span></button>
          <button data-act="section" data-v="privacy" ${ui.section === "privacy" ? 'aria-current="page"' : ""}><span class="si" aria-hidden="true">🔒</span><span class="st"><b>Quyền riêng tư</b><small>Dữ liệu của bạn ở đâu và cách xoá</small></span></button>
        </div>
      </div>`;
  },
  /* chuỗi ngày trên đầu trang */
  topBar(){
    const tr = document.querySelector(".top .topright"); if(!tr || tr.querySelector(".mstreak")) return;
    const n = Today.streak(), b = document.createElement("button");
    b.className = "mstreak" + (n ? "" : " zero"); b.dataset.act = "section"; b.dataset.v = "home";
    b.title = "Số ngày học liên tiếp"; b.setAttribute("aria-label", `${n} ngày học liên tiếp`);
    b.innerHTML = `<span aria-hidden="true">🔥</span>${n}`;
    tr.prepend(b);
  },
  /* thanh trên cùng khi học toàn màn hình: ✕ + tên bài + các bước */
  lessonBar(){
    const main = document.querySelector(".main"); if(!main || main.querySelector(".mles")) return;
    const pron = ui.section === "pron", c = pron ? curPron() : curLesson(); if(!c) return;
    const les = c.lesson, kind = pron ? "pron" : "les", n = pron ? PRON_STEPS : LES_STEPS, names = pron ? PSTEP_NAMES : STEP_NAMES;
    const segs = Array.from({length: n}, (_, i) => `<i class="${stepConf(les, kind, i) ? "ok" : ""} ${ui.step === i ? "cur" : ""}"></i>`).join("");
    const bar = document.createElement("div"); bar.className = "mles";
    bar.innerHTML = `<button class="mles-x" data-act="home" aria-label="Thoát bài, về danh sách bài" title="Về danh sách bài">${this.ICON_X}</button>
      <div class="mles-mid"><b>${esc(pron ? les.title + " · " + les.sub : les.title)}</b><span class="mles-steps" aria-label="Bước ${ui.step + 1}/${n}: ${esc(names[ui.step] || "")}">${segs}</span></div>
      <span class="mles-n">${ui.step + 1}/${n}</span>`;
    main.prepend(bar);
  },
  /* ===== Cài như ứng dụng ===== */
  installBanner(){
    if(this.standalone() || store.prefs.installHide) return;
    const q = document.querySelector(".landing .hquick"); if(!q || document.querySelector(".minst")) return;
    const d = document.createElement("div"); d.className = "minst";
    d.innerHTML = `<span class="minst-i" aria-hidden="true">📲</span><span class="minst-t"><b>Cài SFY lên điện thoại</b><small>Mở nhanh từ màn hình chính, toàn màn hình như ứng dụng.</small></span>
      <button class="btn small" data-mact="mbinstall">Cài</button><button class="minst-x" data-mact="mbhide" aria-label="Ẩn gợi ý cài ứng dụng">×</button>`;
    q.after(d);
  },
  installRow(){
    if(this.standalone()) return `<div class="pomo-sub">Ứng dụng</div><div class="pomo-msg" style="text-align:left">✓ Bạn đang dùng SFY dạng ứng dụng.</div>`;
    return `<div class="pomo-sub">Ứng dụng</div><button class="setg-row setg-link" data-mact="mbinstall"><span>📲 Cài SFY lên màn hình chính <small>dùng như ứng dụng, toàn màn hình</small></span><span aria-hidden="true">›</span></button>`;
  },
  async install(){
    if(this.deferred){
      const e = this.deferred; this.deferred = null;
      try{ e.prompt(); const r = await e.userChoice; if(r && r.outcome === "accepted") toast("✓ Đã cài SFY. Mở từ màn hình chính nhé!"); }catch(err){}
      return;
    }
    this.howTo();
  },
  howTo(){
    const ios = this.isIOS();
    const steps = ios
      ? ["Mở web này bằng <b>Safari</b> (Chrome trên iPhone chưa cài được).", "Bấm nút <b>Chia sẻ</b> <span class='minst-k'>⬆︎</span> ở thanh dưới.", "Chọn <b>Thêm vào MH chính</b> (Add to Home Screen), rồi bấm <b>Thêm</b>."]
      : ["Bấm nút <b>⋮</b> (menu) ở góc trình duyệt.", "Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.", "Bấm <b>Cài đặt</b>. Biểu tượng SFY sẽ có trên màn hình chính."];
    const m = document.createElement("div"); m.className = "mhow"; m.dataset.mact = "mbhowclose";
    m.innerHTML = `<div class="mhow-box" role="dialog" aria-label="Cách cài SFY">
      <b>Cài SFY lên ${ios ? "iPhone / iPad" : "điện thoại"}</b>
      <ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol>
      ${ios ? "" : `<p>Cốc Cốc, Chrome, Edge, Samsung Internet đều có mục này. Nếu không thấy, hãy mở web bằng Chrome.</p>`}
      <button class="btn" data-mact="mbhowclose">Đã hiểu</button></div>`;
    document.body.appendChild(m);
  },
  act(a, el, ev){
    if(a === "mbsheet"){ this.sheet = !this.sheet; this.drawTabs(true); return; }
    if(a === "mbclose"){ this.sheet = false; this.drawTabs(true); return; }
    if(a === "mbinstall"){ if(ui.setgOpen){ ui.setgOpen = false; render(); } this.install(); return; }
    if(a === "mbhide"){ store.prefs.installHide = 1; saveStore(); const b = document.querySelector(".minst"); if(b) b.remove(); return; }
    if(a === "mbhowclose"){ if(ev.target === el || el.tagName === "BUTTON"){ const m = document.querySelector(".mhow"); if(m) m.remove(); } return; }
  }
};
document.addEventListener("click", ev => {
  const el = ev.target.closest("[data-mact]");
  if(el){ Mobile.act(el.dataset.mact, el, ev); return; }
  /* bấm một mục trong bảng Học thì đóng bảng (việc mở mục do script chính làm) */
  if(Mobile.sheet && ev.target.closest("#msheet [data-act]")) Mobile.sheet = false;
  else if(Mobile.sheet && ev.target.closest("#mtabs [data-act]")) Mobile.sheet = false;
}, true);
document.addEventListener("keydown", ev => { if(ev.key === "Escape" && Mobile.sheet){ Mobile.sheet = false; Mobile.drawTabs(true); } });
Mobile.mq.addEventListener("change", () => { try{ render(); }catch(e){} });
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); Mobile.deferred = e; });
window.addEventListener("appinstalled", () => { Mobile.deferred = null; store.prefs.installHide = 1; try{ saveStore(); render(); }catch(e){} });
if("serviceWorker" in navigator && /^https?:$/.test(location.protocol))
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });

/* ===================== ẢNH ĐẠI DIỆN VÀ KHUNG (mục Hồ sơ) =====================
   store.avatar = {kind:"letter"|"emoji"|"img", emoji, img (ảnh đã thu về 256×256, dạng dataURL), bg, frame}
   - Avatar.html(px)  : ảnh đại diện có khung, dùng ở đầu trang Hồ sơ (renderProfile)
   - Avatar.inner()   : chỉ phần ảnh/chữ/biểu tượng, dùng ở nút Hồ sơ nhỏ trên thanh đầu trang (profInitial)
   - Avatar.editor()  : bảng đổi ảnh (tải ảnh lên, biểu tượng, chữ cái + màu nền) và chọn khung
   - Khung có điều kiện mở khóa theo cấp, XP, chuỗi ngày, số thành tựu, số bài đã hoàn thành (FRAMES[].need).
   Kiểu dáng ở features/avatar.css. Nạp trước script chính. */
const Avatar = {
  EMOJI: ["🦊","🐼","🐱","🐶","🐰","🦉","🐸","🐯","🦁","🐨","🐧","🐢","🐳","🦄","🐝","🦋","🌱","🌻","🍀","🌵","🌸","🍊","☕","📚","🎧","🎨","⚽","🎮","🚀","⭐","🌙","🔥"],
  FRAMES: [
    {id:"none", name:"Không khung"},
    {id:"leaf", name:"Lá non"},
    {id:"dawn", name:"Bình minh"},
    {id:"sketch", name:"Nét vẽ"},
    {id:"sakura", name:"Hoa anh đào", need:{streak:3}},
    {id:"bronze", name:"Đồng", need:{ach:1}},
    {id:"silver", name:"Bạc", need:{lv:3}},
    {id:"jade", name:"Ngọc bích", need:{les:10}},
    {id:"gold", name:"Vàng", need:{ach:5}},
    {id:"flame", name:"Ngọn lửa", need:{streak:7}},
    {id:"rainbow", name:"Cầu vồng", need:{xp:500}},
    {id:"crown", name:"Vương miện", need:{lv:10}}
  ],
  get(){ const a = store.avatar = store.avatar || {}; if(!a.kind) a.kind = "letter"; if(!a.bg) a.bg = AvBgs.COLORS[0].id; if(!a.frame) a.frame = "leaf"; if(!a.bgV2){ if(a.kind === "emoji") a.bg = "#c8e8c6"; a.bgV2 = 1; } return a; },
  stats(){
    const v = vtState();
    const les = Object.values(store.progress || {}).filter(p => p && p.done).length + Object.values(store.pron || {}).filter(p => p && p.done).length;
    let streak = 0; try{ streak = Today.streak(); }catch(e){ streak = vtStreak(); }
    return {lv: vtLevel(v.xp).lv, xp: v.xp, streak, ach: Object.keys(store.ach || {}).length, les};
  },
  NEED_TXT: {lv:n => `Đạt cấp ${n}`, xp:n => `Đạt ${n} XP`, streak:n => `Học ${n} ngày liên tiếp`, ach:n => n === 1 ? "Đạt 1 thành tựu" : `Đạt ${n} thành tựu`, les:n => `Hoàn thành ${n} bài học`},
  /* trả về null nếu đã mở, hoặc {txt, cur, n} nếu còn khóa */
  lock(f, st = this.stats()){
    if(!f.need) return null;
    const k = Object.keys(f.need)[0], n = f.need[k];
    return st[k] >= n ? null : {txt: this.NEED_TXT[k](n), cur: st[k], n};
  },
  inner(){
    const a = this.get(), name = ((store.vocab && store.vocab.name) || "").trim();
    if(a.kind === "img" && a.img) return `<img src="${a.img}" alt="">`;
    if(a.kind === "emoji" && a.emoji) return `<span class="av-emo">${a.emoji}</span>`;
    return name ? `<span class="av-let">${esc(name[0].toUpperCase())}</span>` : SECTION_ICONS.profile;
  },
  bgOf(a){ return a.kind === "img" ? "transparent" : AvBgs.css(a.bg); },
  html(px, frame){
    const a = this.get(), fr = frame || a.frame;
    return `<span class="av fr-${fr}" style="--s:${px}px"><span class="av-in" style="--avbg:${this.bgOf(a).replace(/"/g, "&quot;")};--avink:${AvBgs.ink(a.bg)}">${this.inner()}</span>${fr === "none" ? "" : AvFrames.svg(fr)}</span>`;
  },
  editor(){
    const a = this.get(), st = this.stats(), t = ui.avTab || a.kind || "letter";
    const tabs = [["letter","⭐ Mặc định"],["emoji","😊 Biểu tượng"],["img","🖼️ Ảnh của bạn"]].map(([k, n]) => `<button data-act="avtab" data-v="${k}" aria-pressed="${t === k}">${n}</button>`).join("");
    let body = "";
    if(t === "img") body = `<div class="ave-up">
        <label class="btn"><input type="file" accept="image/*" data-avfile hidden>📷 Chọn ảnh từ máy</label>
        ${a.img ? `<button class="btn ghost" data-act="avuse" data-v="img" ${a.kind === "img" ? "disabled" : ""}>${a.kind === "img" ? "✓ Đang dùng ảnh này" : "Dùng lại ảnh đã tải"}</button><button class="linkbtn" data-act="avdelimg">Xoá ảnh</button>` : ""}
        <p class="ave-note">Ảnh được cắt vuông ở giữa, thu nhỏ còn 256×256 và chỉ lưu trên máy này.</p></div>`;
    if(t === "emoji") body = `<div class="ave-grid">${this.EMOJI.map(e => `<button data-act="avemoji" data-v="${e}" aria-pressed="${a.kind === "emoji" && a.emoji === e}">${e}</button>`).join("")}</div>`;
    if(t === "letter") body = `<div class="ave-up"><button class="btn ${a.kind === "letter" ? "" : "ghost"}" data-act="avuse" data-v="letter" ${a.kind === "letter" ? "disabled" : ""}>${a.kind === "letter" ? "✓ Đang dùng ảnh mặc định" : "Dùng ảnh mặc định"}</button><p class="ave-note">Ảnh mặc định là chữ cái đầu của tên hiển thị (đổi tên ở phía trên). Đổi nền ở nút "Chỉnh sửa ảnh nền".</p></div>`;
    const frames = this.FRAMES.map(f => { const lk = this.lock(f, st), on = a.frame === f.id;
      return `<button class="ave-fr ${lk ? "locked" : ""}" data-act="avframe" data-v="${f.id}" aria-pressed="${on}" ${lk ? `title="${lk.txt} để mở khóa"` : ""}>
        ${this.html(58, f.id)}<b>${f.name}</b><small>${lk ? `🔒 ${lk.txt} (${lk.cur}/${lk.n})` : on ? "✓ Đang dùng" : "Đã mở"}</small></button>`; }).join("");
    const open = this.FRAMES.filter(f => !this.lock(f, st)).length;
    /* 3 bảng riêng: "av" ảnh đại diện, "bg" ảnh nền, "fr" khung (ui.avEdit) */
    const mode = ui.avEdit === "bg" || ui.avEdit === "fr" ? ui.avEdit : "av";
    const title = {av:"✏️ Chỉnh sửa avatar", bg:"🖼️ Chỉnh sửa ảnh nền", fr:"🖼️ Chỉnh sửa khung"}[mode].replace("🖼️ Chỉnh sửa khung", "💠 Chỉnh sửa khung");
    let inner = "";
    if(mode === "av") inner = `<div class="ave-top"><div class="ave-prev">${this.html(110)}</div>
        <div class="ave-side"><div class="seg ave-tabs">${tabs}</div>${body}</div></div>`;
    if(mode === "bg") inner = `<div class="ave-top"><div class="ave-prev">${this.html(110)}</div><div class="ave-side">
      <div class="ave-warn"><span aria-hidden="true">⚠️</span><span><b>Lưu ý:</b> ảnh nền chỉ dùng được với avatar có sẵn của web (⭐ Mặc định hoặc 😊 Biểu tượng). Ảnh bạn tự tải lên sẽ che kín nền.${a.kind === "img" ? " Bạn đang dùng ảnh của mình, nên khi chọn nền, avatar sẽ tự chuyển về ảnh Mặc định." : ""}</span></div></div></div>
      <div class="ave-h2"><b>Màu trơn</b></div>
      <div class="ave-bgs">${AvBgs.COLORS.map(c => `<button data-act="avbg" data-v="${c.id}" style="--c:${c.id}" aria-pressed="${a.bg === c.id}" aria-label="Màu ${c.id}"></button>`).join("")}</div>
      <div class="ave-h2"><b>Ảnh nền</b></div>
      <div class="ave-scenes">${AvBgs.SCENES.map(c => `<button data-act="avbg" data-v="${c.id}" aria-pressed="${a.bg === c.id}"><i style="background:${c.css.replace(/"/g, "&quot;")}"></i><small>${c.name}</small></button>`).join("")}</div>`;
    if(mode === "fr") inner = `<div class="ave-top"><div class="ave-prev">${this.html(110)}</div><div class="ave-side"><p class="ave-note">Đã mở ${open}/${this.FRAMES.length} khung. Khung có 🔒 sẽ mở khi bạn học đủ điều kiện ghi bên dưới.</p></div></div>
      <div class="ave-frames">${frames}</div>`;
    return `<section class="ave ave-${mode}" aria-label="${title}">
      <div class="ave-h"><b>${title}</b><button class="btn small" data-act="avclose">Xong</button></div>
      ${inner}
    </section>`;
  },
  /* chọn ảnh từ máy → hộp chỉnh khung hình (features/cropper.js) → lưu */
  load(file){
    Cropper.open(file, {aspect:1, round:true, out:[256,256], title:"Chỉnh khung ảnh đại diện"}).then(url => {
      if(!url) return;
      const a = this.get(); a.img = url; a.kind = "img";
      try{ saveStore(); toast("✓ Đã đổi ảnh đại diện"); }catch(e){ toast("Không lưu được ảnh (bộ nhớ trình duyệt đầy)."); }
      render();
    });
  },
  act(act, el){
    const a = this.get(), v = el.dataset.v;
    if(act === "avedit"){
      /* bấm ảnh: bật/tắt bảng; bấm nút "Chỉnh sửa ảnh đại diện" / "Chỉnh sửa ảnh nền": mở bảng và cuộn tới đúng phần */
      const m = v || "av"; ui.avEdit = ui.avEdit === m && !v ? false : m; if(ui.avEdit){ ui.cvEdit = false; ui.ncEdit = false; if(m === "av") ui.avTab = a.kind; } render();
      if(ui.avEdit){ const e = document.querySelector(".ave"); if(e) e.scrollIntoView({behavior:"smooth", block:"start"}); }
      return true; }
    if(act === "avclose"){ ui.avEdit = false; render(); return true; }
    if(act === "avtab"){ ui.avTab = v; render(); return true; }
    if(act === "avemoji"){ a.kind = "emoji"; a.emoji = v; saveStore(); render(); return true; }
    if(act === "avbg"){ a.bg = v; if(a.kind === "img"){ a.kind = "letter"; ui.avTab = "letter"; } saveStore(); render(); return true; }
    if(act === "avuse"){ a.kind = v || "img"; saveStore(); render(); return true; }
    if(act === "avdelimg"){ delete a.img; if(a.kind === "img") a.kind = "letter"; saveStore(); render(); return true; }
    if(act === "avframe"){ const f = this.FRAMES.find(x => x.id === v), lk = f && this.lock(f);
      if(lk){ toast(`🔒 ${lk.txt} để mở khung "${f.name}" (hiện ${lk.cur}/${lk.n})`); return true; }
      a.frame = v; saveStore(); render(); return true; }
    return false;
  }
};
document.addEventListener("click", ev => { const el = ev.target.closest("[data-act^='av']"); if(el) Avatar.act(el.dataset.act, el); });
document.addEventListener("change", ev => { const f = ev.target.closest("input[data-avfile]"); if(f && f.files && f.files[0]){ Avatar.load(f.files[0]); f.value = ""; } });

/* ===================== ẢNH BÌA KHUNG HỒ SƠ =====================
   store.cover = {kind:"none"|"scene"|"img", id (ảnh nền vẽ sẵn trong AvBgs.SCENES hoặc mã màu), img (dataURL 1200×400)}
   - Cover.banner(): dải ảnh bìa đầu khung Hồ sơ (renderProfile); không chọn ảnh bìa thì trả về "".
   - Cover.editor(): bảng chọn ảnh bìa (ui.cvEdit): không dùng, ảnh vẽ sẵn, màu, hoặc ảnh tải từ máy (cắt 3:1).
   Kiểu dáng ở features/cover.css. Nạp trước script chính. */
const Cover = {
  get(){ const c = store.cover = store.cover || {}; if(!c.kind) c.kind = "none"; return c; },
  css(){
    const c = this.get();
    if(c.kind === "img" && c.img) return `url("${c.img}") center/cover`;
    if(c.kind === "scene" && c.id) return AvBgs.css(c.id);
    return "";
  },
  banner(){
    const bg = this.css(); if(!bg) return "";
    return `<div class="prof-cover" style="background:${bg.replace(/"/g, "&quot;")}"><button class="prof-cover-btn" data-act="cvedit" aria-label="Chỉnh sửa ảnh bìa">🏞️ Đổi ảnh bìa</button></div>`;
  },
  editor(){
    const c = this.get(), on = (k, id) => c.kind === k && (id === undefined || c.id === id);
    const prev = this.css();
    return `<section class="ave cve" aria-label="Chỉnh sửa ảnh bìa">
      <div class="ave-h"><b>Ảnh bìa khung Hồ sơ</b><button class="btn small" data-act="cvclose">Xong</button></div>
      <div class="cve-prev" style="${prev ? `background:${prev.replace(/"/g, "&quot;")}` : ""}">${prev ? "" : "<span>Chưa có ảnh bìa</span>"}</div>
      <div class="ave-up">
        <label class="btn"><input type="file" accept="image/*" data-cvfile hidden>📷 Chọn ảnh từ máy</label>
        ${c.img ? `<button class="btn ghost" data-act="cvset" data-k="img" ${on("img") ? "disabled" : ""}>${on("img") ? "✓ Đang dùng ảnh của bạn" : "Dùng lại ảnh đã tải"}</button><button class="linkbtn" data-act="cvdelimg">Xoá ảnh</button>` : ""}
        <button class="btn ghost" data-act="cvset" data-k="none" ${on("none") ? "disabled" : ""}>${on("none") ? "✓ Không dùng ảnh bìa" : "Bỏ ảnh bìa"}</button>
        <p class="ave-note">Ảnh của bạn được cắt theo khung ngang 3:1 ở giữa ảnh, thu nhỏ còn 1200×400 và chỉ lưu trên máy này.</p>
      </div>
      <div class="ave-h2"><b>Ảnh bìa có sẵn</b></div>
      <div class="cve-grid">${AvBgs.SCENES.map(s => `<button data-act="cvset" data-k="scene" data-v="${s.id}" aria-pressed="${on("scene", s.id)}"><i style="background:${s.css.replace(/"/g, "&quot;")}"></i><small>${s.name}</small></button>`).join("")}</div>
      <div class="ave-h2"><b>Màu trơn</b></div>
      <div class="ave-bgs">${AvBgs.COLORS.map(x => `<button data-act="cvset" data-k="scene" data-v="${x.id}" style="--c:${x.id}" aria-pressed="${on("scene", x.id)}" aria-label="Màu ${x.id}"></button>`).join("")}</div>
    </section>`;
  },
  load(file){
    if(!file || !/^image\//.test(file.type)){ toast("Hãy chọn một file ảnh."); return; }
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const W = 1200, H = 400, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const r = W / H, iw = im.naturalWidth, ih = im.naturalHeight;
      let sw = iw, sh = iw / r; if(sh > ih){ sh = ih; sw = ih * r; }
      const g = cv.getContext("2d"); g.imageSmoothingQuality = "high";
      g.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, W, H); URL.revokeObjectURL(url);
      const c = this.get(); c.img = cv.toDataURL("image/jpeg", 0.8); c.kind = "img";
      try{ saveStore(); toast("✓ Đã đổi ảnh bìa"); }catch(e){ delete c.img; c.kind = "none"; toast("Không lưu được ảnh (bộ nhớ trình duyệt đầy). Hãy thử ảnh khác."); }
      render();
    };
    im.onerror = () => { URL.revokeObjectURL(url); toast("Không đọc được ảnh này, hãy thử ảnh khác (JPG, PNG)."); };
    im.src = url;
  },
  act(act, el){
    const c = this.get();
    if(act === "cvedit"){ ui.cvEdit = true; ui.avEdit = false; render(); const e = document.querySelector(".cve"); if(e) e.scrollIntoView({behavior:"smooth", block:"start"}); return; }
    if(act === "cvclose"){ ui.cvEdit = false; render(); return; }
    if(act === "cvset"){ c.kind = el.dataset.k; if(el.dataset.v) c.id = el.dataset.v; saveStore(); render(); return; }
    if(act === "cvdelimg"){ delete c.img; if(c.kind === "img") c.kind = "none"; saveStore(); render(); return; }
  }
};
document.addEventListener("click", ev => { const el = ev.target.closest("[data-act^='cv']"); if(el) Cover.act(el.dataset.act, el); });
document.addEventListener("change", ev => { const f = ev.target.closest("input[data-cvfile]"); if(f && f.files && f.files[0]){ Cover.load(f.files[0]); f.value = ""; } });

/* ===================== CHỈNH KHUNG HÌNH KHI CHỌN ẢNH TỪ MÁY =====================
   Cropper.open(file, {aspect, round, out:[w,h], title}) → Promise<dataURL | null>
   Hiện hộp chỉnh: kéo ảnh để dời (chuột hoặc 1 ngón), kéo 2 ngón hoặc lăn chuột / thanh trượt để phóng to,
   nút xoay 90°, đặt lại. Avatar dùng khung tròn 1:1 (256×256), ảnh bìa dùng khung 3:1 (1200×400).
   Ảnh luôn phủ kín khung (không để lộ khoảng trống). Kiểu dáng ở features/cropper.css. */
const Cropper = {
  open(file, opt){
    return new Promise(resolve => {
      if(!file || !/^image\//.test(file.type)){ toast("Hãy chọn một file ảnh."); resolve(null); return; }
      const url = URL.createObjectURL(file), im = new Image();
      im.onerror = () => { URL.revokeObjectURL(url); toast("Không đọc được ảnh này, hãy thử ảnh khác (JPG, PNG)."); resolve(null); };
      im.onload = () => this.show(im, url, opt, resolve);
      im.src = url;
    });
  },
  show(im, url, opt, resolve){
    const A = opt.aspect || 1, box = document.createElement("div");
    box.className = "crp"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", opt.title || "Chỉnh khung hình");
    box.innerHTML = `<div class="crp-box">
      <div class="crp-h"><b>${opt.title || "Chỉnh khung hình"}</b><small>Kéo ảnh để chọn phần muốn giữ · kéo 2 ngón hoặc thanh trượt để phóng to</small></div>
      <div class="crp-stage ${opt.round ? "round" : ""}" style="aspect-ratio:${A}"><img alt="" draggable="false"><i class="crp-mask"></i><i class="crp-grid"></i></div>
      <div class="crp-tools">
        <button class="crp-ic" data-c="out" aria-label="Thu nhỏ">−</button>
        <input type="range" min="1" max="4" step="0.01" value="1" aria-label="Phóng to">
        <button class="crp-ic" data-c="in" aria-label="Phóng to">+</button>
        <button class="crp-ic" data-c="rot" aria-label="Xoay 90 độ" title="Xoay">⟳</button>
        <button class="crp-ic" data-c="reset" aria-label="Đặt lại" title="Đặt lại">↺</button>
      </div>
      <div class="crp-btns"><button class="btn ghost" data-c="cancel">Huỷ</button><button class="btn" data-c="ok">✓ Dùng ảnh này</button></div></div>`;
    document.body.appendChild(box);
    const stage = box.querySelector(".crp-stage"), img = box.querySelector("img"), rng = box.querySelector("input");
    img.src = url;
    const S = {z:1, rot:0, tx:0, ty:0};
    const dims = () => { const r = S.rot % 180 !== 0; return {iw: r ? im.naturalHeight : im.naturalWidth, ih: r ? im.naturalWidth : im.naturalHeight}; };
    const size = () => { const r = stage.getBoundingClientRect(); return {W: r.width, H: r.height}; };
    const scale = () => { const {W, H} = size(), {iw, ih} = dims(); return Math.max(W / iw, H / ih) * S.z; };
    const clamp = () => { const {W, H} = size(), {iw, ih} = dims(), s = scale(); S.tx = Math.min(0, Math.max(W - iw * s, S.tx)); S.ty = Math.min(0, Math.max(H - ih * s, S.ty)); };
    const paint = () => {
      clamp(); const s = scale(), {iw, ih} = dims();
      /* ảnh gốc đặt ở tâm vùng (iw×ih đã xoay), rồi xoay quanh tâm */
      img.style.width = im.naturalWidth * s + "px"; img.style.height = im.naturalHeight * s + "px";
      const cx = S.tx + iw * s / 2, cy = S.ty + ih * s / 2;
      img.style.transform = `translate(${cx - im.naturalWidth * s / 2}px, ${cy - im.naturalHeight * s / 2}px) rotate(${S.rot}deg)`;
      rng.value = S.z;
    };
    const center = () => { const {W, H} = size(), {iw, ih} = dims(), s = scale(); S.tx = (W - iw * s) / 2; S.ty = (H - ih * s) / 2; };
    const zoomTo = (z, px, py) => {
      const {W, H} = size(); px = px == null ? W / 2 : px; py = py == null ? H / 2 : py;
      const s0 = scale(), ix = (px - S.tx) / s0, iy = (py - S.ty) / s0;
      S.z = Math.max(1, Math.min(4, z)); const s1 = scale(); S.tx = px - ix * s1; S.ty = py - iy * s1; paint();
    };
    requestAnimationFrame(() => { center(); paint(); });
    /* kéo và chụm ngón */
    const pts = new Map(); let last = null, pinch = null;
    stage.addEventListener("pointerdown", e => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x: e.clientX, y: e.clientY}); last = {x: e.clientX, y: e.clientY};
      if(pts.size === 2){ const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a.x - b.x, a.y - b.y), z: S.z}; } });
    stage.addEventListener("pointermove", e => {
      if(!pts.has(e.pointerId)) return; pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
      if(pts.size === 2 && pinch){ const [a, b] = [...pts.values()], r = stage.getBoundingClientRect();
        zoomTo(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); return; }
      if(pts.size === 1 && last){ S.tx += e.clientX - last.x; S.ty += e.clientY - last.y; last = {x: e.clientX, y: e.clientY}; paint(); }
    });
    const up = e => { pts.delete(e.pointerId); pinch = null; const p = [...pts.values()][0]; last = p ? {x: p.x, y: p.y} : null; };
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", e => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomTo(S.z * (e.deltaY < 0 ? 1.08 : 1 / 1.08), e.clientX - r.left, e.clientY - r.top); }, {passive: false});
    rng.addEventListener("input", () => zoomTo(+rng.value));
    const onResize = () => paint(); window.addEventListener("resize", onResize);
    const done = val => { window.removeEventListener("resize", onResize); document.removeEventListener("keydown", onKey); box.remove(); URL.revokeObjectURL(url); resolve(val); };
    const onKey = e => { if(e.key === "Escape") done(null); }; document.addEventListener("keydown", onKey);
    box.addEventListener("click", e => {
      const c = (e.target.closest("[data-c]") || {}).dataset; if(!c || !c.c) { if(e.target === box) done(null); return; }
      if(c.c === "in") zoomTo(S.z * 1.2); else if(c.c === "out") zoomTo(S.z / 1.2);
      else if(c.c === "rot"){ S.rot = (S.rot + 90) % 360; S.z = 1; center(); paint(); }
      else if(c.c === "reset"){ S.rot = 0; S.z = 1; center(); paint(); }
      else if(c.c === "cancel") done(null);
      else if(c.c === "ok") done(this.render(im, S, scale(), size(), opt));
    });
  },
  /* vẽ phần ảnh nằm trong khung ra canvas cỡ opt.out */
  render(im, S, s, sz, opt){
    const [OW, OH] = opt.out || [256, 256], cv = document.createElement("canvas"); cv.width = OW; cv.height = OH;
    const g = cv.getContext("2d"), k = OW / sz.W; g.imageSmoothingQuality = "high"; g.fillStyle = "#fff"; g.fillRect(0, 0, OW, OH);
    const iw = S.rot % 180 ? im.naturalHeight : im.naturalWidth, ih = S.rot % 180 ? im.naturalWidth : im.naturalHeight;
    g.translate((S.tx + iw * s / 2) * k, (S.ty + ih * s / 2) * k); g.rotate(S.rot * Math.PI / 180); g.scale(s * k, s * k);
    g.drawImage(im, -im.naturalWidth / 2, -im.naturalHeight / 2);
    return cv.toDataURL("image/jpeg", opt.q || 0.85);
  }
};

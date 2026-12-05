/* ===================== QUYỀN RIÊNG TƯ =====================
   Theo rà soát pháp lý 05/12/2026 (CLAUDE.md, mục "Rà soát pháp lý"):
   - Privacy.page(): trang #privacy giải thích dữ liệu nào ở trên máy, dữ liệu nào gửi tới dịch vụ bên ngoài, cách xoá.
   - Thông báo micro: lần đầu bấm "Bấm và nói" hiện hộp giải thích giọng nói được gửi tới dịch vụ nhận giọng của trình duyệt;
     đồng ý thì lưu store.prefs.micOk và bật micro, không đồng ý thì mở ô gõ thay vì nói.
   - Xoá dữ liệu: nút trong trang này và trong Cài đặt (Privacy.settingsRow), bấm 2 lần để xác nhận, xoá localStorage của web rồi tải lại.
   Gắn vào index.html: render() gọi Privacy.page() khi ui.section === "privacy"; setgHtml() thêm Privacy.settingsRow(). */
const Privacy = {
  UPDATED: "05/12/2026",
  page(){
    const armed = ui.privWipe;
    return `<section class="page priv">
      <h2>🔒 Quyền riêng tư</h2>
      <p class="priv-lead">SFY không có máy chủ riêng, không có tài khoản và không gắn công cụ theo dõi hay quảng cáo nào. Trang này nói rõ dữ liệu của bạn nằm ở đâu. Cập nhật ${this.UPDATED}.</p>

      <div class="priv-card"><h3>📱 Lưu trên máy của bạn</h3>
        <p>Những thứ sau chỉ nằm trong bộ nhớ trình duyệt trên máy này (localStorage), SFY không gửi đi đâu:</p>
        <ul><li>Tên hiển thị, màu tên, ảnh đại diện, ảnh bìa, khung ảnh</li><li>Tiến độ học, điểm nói, XP, chuỗi ngày, thành tựu, lịch sử học</li><li>Sổ từ vựng, bài báo bạn dán vào, lịch và việc cần làm, cài đặt</li></ul>
        <p>Vì vậy đổi máy hoặc xoá dữ liệu trình duyệt thì những thứ này cũng mất.</p></div>

      <div class="priv-card"><h3>🌐 Gửi tới dịch vụ bên ngoài (đặt ở nước ngoài)</h3>
        <ul>
          <li><b>Giọng nói khi bấm micro:</b> SFY dùng tính năng nhận giọng nói có sẵn của trình duyệt. Chrome, Cốc Cốc, Edge gửi âm thanh tới máy chủ nhận giọng của Google hoặc Microsoft để đổi thành chữ. SFY chỉ nhận lại chữ để chấm điểm, không lưu bản ghi âm. Không muốn thì dùng "Gõ thay vì nói".</li>
          <li><b>Chữ bạn bấm để tra hoặc dịch:</b> gửi tới Google Dịch (translate.googleapis.com), MyMemory (api.mymemory.translated.net) và Free Dictionary (api.dictionaryapi.dev). Đừng bôi đen để dịch những đoạn có thông tin riêng tư.</li>
          <li><b>Phông chữ, nhạc, bản thu âm mẫu:</b> tải từ Google Fonts, Free Music Archive và Wikimedia. Các trang này nhận được địa chỉ IP và thông tin trình duyệt như khi bạn mở bất kỳ trang web nào.</li>
          <li><b>Trang web:</b> đặt trên GitHub Pages (GitHub, Mỹ).</li>
        </ul>
        <p>Mỗi dịch vụ có chính sách riêng của họ. SFY không bán, không chia sẻ dữ liệu của bạn cho ai.</p></div>

      <div class="priv-card"><h3>🧒 Người học dưới 16 tuổi</h3>
        <p>Hãy cùng bố mẹ hoặc người giám hộ đọc trang này trước khi dùng micro hoặc tải ảnh lên.</p></div>

      <div class="priv-card"><h3>🗑️ Xoá dữ liệu</h3>
        <p>Xoá toàn bộ dữ liệu SFY trên máy này: tên, ảnh, tiến độ, sổ từ, lịch, cài đặt. Không khôi phục được.</p>
        <button class="btn ${armed ? "priv-danger" : "ghost"}" data-act="privwipe">${armed ? "⚠️ Bấm lần nữa để xoá hết" : "🗑️ Xoá toàn bộ dữ liệu trên máy này"}</button>
        ${armed ? `<button class="linkbtn" data-act="privcancel">Huỷ</button>` : ""}
        <p class="priv-note">Muốn bỏ cho phép dùng micro: vào phần cài đặt trang web của trình duyệt (biểu tượng ổ khoá cạnh địa chỉ) → Micro → Chặn. ${store.prefs.micOk ? `Hoặc <button class="linkbtn" data-act="privmicreset">hiện lại thông báo micro</button>.` : ""}</p></div>

      <p class="priv-foot">Câu hỏi về dữ liệu: liên hệ người quản lý SFY qua trang GitHub của dự án (github.com/sincostan-101/Noingay).</p>
    </section>`;
  },
  settingsRow(){
    return `<div class="pomo-sub">Quyền riêng tư</div>
      <button class="setg-row setg-link" data-act="privopen"><span>🔒 Dữ liệu của bạn ở đâu <small>và cách xoá</small></span><span aria-hidden="true">›</span></button>`;
  },
  wipe(){
    try{ localStorage.removeItem(STORE_KEY); }catch(e){}
    try{ for(const k of Object.keys(localStorage)) if(/^noingay|^sfy/i.test(k)) localStorage.removeItem(k); }catch(e){}
    location.replace(location.pathname);
  },
  /* hộp thông báo trước lần dùng micro đầu tiên */
  micAsk(btn){
    const m = document.createElement("div"); m.className = "mhow priv-mic";
    m.innerHTML = `<div class="mhow-box" role="dialog" aria-label="Về việc dùng micro">
      <b>🎙️ Trước khi bật micro</b>
      <p style="font-size:14px;color:var(--ink)">Để chấm phát âm, SFY dùng tính năng nhận giọng nói của trình duyệt. Trình duyệt (Chrome, Cốc Cốc, Edge…) sẽ <b>gửi âm thanh giọng nói của bạn tới máy chủ nhận giọng ở nước ngoài</b> (Google hoặc Microsoft) để đổi thành chữ. SFY chỉ nhận lại chữ, không lưu bản ghi âm.</p>
      <p>Bạn có thể dùng "Gõ thay vì nói" nếu không muốn gửi giọng nói. Xem thêm ở trang Quyền riêng tư.</p>
      <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn ghost" data-pm="type">Gõ thay vì nói</button><button class="btn" data-pm="ok">Đồng ý, bật micro</button></div></div>`;
    document.body.appendChild(m);
    m.addEventListener("click", e => {
      const b = e.target.closest("[data-pm]"); if(!b && e.target !== m) return;
      m.remove();
      if(b && b.dataset.pm === "ok"){ store.prefs.micOk = new Date().toISOString(); saveStore(); btn.click(); }
      else if(b && b.dataset.pm === "type"){ const k = btn.dataset.key, t = k && document.querySelector(`[data-act="type"][data-key="${CSS.escape(k)}"]`); if(t) t.click(); }
    });
  },
  act(a){
    if(a === "privopen"){ ui.setgOpen = false; ui.prevSection = ui.section; ui.section = "privacy"; ui.view = "home"; render(); window.scrollTo(0, 0); return; }
    if(a === "privwipe"){ if(ui.privWipe) this.wipe(); else { ui.privWipe = true; render(); } return; }
    if(a === "privcancel"){ ui.privWipe = false; render(); return; }
    if(a === "privmicreset"){ delete store.prefs.micOk; saveStore(); render(); toast("Lần bấm micro tới sẽ hiện lại thông báo."); return; }
  }
};
/* chặn lần bấm micro đầu tiên để hiện thông báo (pha bắt sự kiện, chạy trước script chính) */
document.addEventListener("click", ev => {
  const mic = ev.target.closest('[data-act="mic"]');
  if(mic && !store.prefs.micOk && !mic.classList.contains("listening")){ ev.stopPropagation(); ev.preventDefault(); Privacy.micAsk(mic); return; }
  const el = ev.target.closest("[data-act^='priv']"); if(el){ ev.stopPropagation(); Privacy.act(el.dataset.act); }
}, true);

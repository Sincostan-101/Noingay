/* ===================== NÚT "CHỈNH SỬA HỒ SƠ" =====================
   Một nút bên phải avatar; bấm mở danh sách 5 lựa chọn, mỗi lựa chọn mở một bảng riêng (chỉ mở một bảng mỗi lúc):
   avatar (ui.avEdit="av"), ảnh nền ("bg"), khung ("fr"), ảnh bìa (ui.cvEdit), màu tên (ui.ncEdit).
   Danh sách mở/đóng bằng ui.peOpen; bấm ra ngoài thì đóng. Kiểu dáng trong features/cover.css (.pe-*). */
const ProfEdit = {
  ITEMS: [
    {k:"av", icon:"✏️", name:"Chỉnh sửa avatar", sub:"Ảnh mặc định, biểu tượng hoặc ảnh của bạn"},
    {k:"bg", icon:"🖼️", name:"Chỉnh sửa ảnh nền", sub:"Màu và ảnh nền sau avatar"},
    {k:"fr", icon:"💠", name:"Chỉnh sửa khung", sub:"12 khung, mở thêm khi học"},
    {k:"cv", icon:"🏞️", name:"Chỉnh sửa ảnh bìa", sub:"Ảnh ngang trên đầu khung Hồ sơ"},
    {k:"nc", icon:"🎨", name:"Màu tên", sub:"Màu trơn hoặc chuyển sắc"}
  ],
  cur(){ return ui.cvEdit ? "cv" : ui.ncEdit ? "nc" : ui.avEdit || ""; },
  button(){
    const cur = this.cur();
    return `<div class="pe">
      <button class="btn pe-btn" data-act="peopen" aria-expanded="${!!ui.peOpen}">✏️ Chỉnh sửa hồ sơ <span class="pe-chev" aria-hidden="true">▾</span></button>
      ${ui.peOpen ? `<div class="pe-menu" role="menu">${this.ITEMS.map(x => `<button role="menuitem" data-act="pepick" data-v="${x.k}" aria-current="${cur === x.k}"><span class="pe-i" aria-hidden="true">${x.icon}</span><span class="pe-t"><b>${x.name}</b><small>${x.sub}</small></span></button>`).join("")}</div>` : ""}
    </div>`;
  },
  pick(k){
    ui.peOpen = false; ui.avEdit = false; ui.cvEdit = false; ui.ncEdit = false;
    if(k === "cv") ui.cvEdit = true; else if(k === "nc") ui.ncEdit = true;
    else { ui.avEdit = k; if(k === "av") ui.avTab = Avatar.get().kind; }
    render();
    const e = document.querySelector(".ave"); if(e) e.scrollIntoView({behavior:"smooth", block:"start"});
  }
};
document.addEventListener("click", ev => {
  const el = ev.target.closest("[data-act='peopen'],[data-act='pepick']");
  if(el){ if(el.dataset.act === "peopen"){ ui.peOpen = !ui.peOpen; render(); } else ProfEdit.pick(el.dataset.v); return; }
  if(ui.peOpen && !ev.target.closest(".pe")){ ui.peOpen = false; render(); }
});

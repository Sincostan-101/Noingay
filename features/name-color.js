/* ===================== MÀU TÊN HIỂN THỊ (Hồ sơ) =====================
   store.vocab.nameColor = id trong NameColor.LIST (mặc định "ink" = màu chữ thường).
   Màu trơn tô thẳng; màu dải (gradient) tô bằng background-clip:text, có ánh sáng chạy qua (features/cover.css: .nc-grad).
   NameColor.attr() trả về class + style gắn vào thẻ tên; NameColor.picker() là hàng ô chọn màu dưới ô tên. */
const NameColor = {
  LIST: [
    {id:"ink", name:"Mặc định", c:"var(--ink)"},
    {id:"green", name:"Xanh lá", c:"#1a7a40"}, {id:"blue", name:"Xanh dương", c:"#2563eb"}, {id:"red", name:"Đỏ", c:"#dc2626"},
    {id:"orange", name:"Cam", c:"#ea580c"}, {id:"purple", name:"Tím", c:"#7c3aed"}, {id:"teal", name:"Ngọc", c:"#0d9488"},
    {id:"pink", name:"Hồng", c:"#db2777"}, {id:"brown", name:"Nâu", c:"#92400e"},
    {id:"rainbow", name:"Cầu vồng", g:"linear-gradient(90deg,#ef4444,#f59e0b,#eab308,#22c55e,#06b6d4,#3b82f6,#a855f7,#ef4444)"},
    {id:"sunset", name:"Hoàng hôn", g:"linear-gradient(90deg,#f97316,#ec4899,#8b5cf6,#f97316)"},
    {id:"ocean", name:"Đại dương", g:"linear-gradient(90deg,#0ea5e9,#14b8a6,#2563eb,#0ea5e9)"},
    {id:"gold", name:"Vàng kim", g:"linear-gradient(90deg,#b8860b,#facc15,#fff3b0,#d4a017,#b8860b)"},
    {id:"forest", name:"Rừng xanh", g:"linear-gradient(90deg,#14532d,#22c55e,#a3e635,#14532d)"},
    {id:"candy", name:"Kẹo ngọt", g:"linear-gradient(90deg,#f472b6,#c084fc,#60a5fa,#f472b6)"}
  ],
  cur(){ const id = (store.vocab && store.vocab.nameColor) || "ink"; return this.LIST.find(x => x.id === id) || this.LIST[0]; },
  attr(){ const n = this.cur(); return n.g ? `class="nc-grad" style="--ncg:${n.g}"` : `style="color:${n.c}"`; },
  editor(){
    const v = vtState();
    return `<section class="ave nce" aria-label="Màu tên">
      <div class="ave-h"><b>🎨 Màu tên</b><button class="btn small" data-act="ncclose">Xong</button></div>
      <div class="nce-prev"><span ${this.attr()}>${esc(v.name || "Người học SFY")}</span></div>
      <div class="ave-h2"><b>Màu trơn</b></div>
      <div class="nc-row">${this.LIST.filter(x => !x.g).map(x => this.sw(x)).join("")}</div>
      <div class="ave-h2"><b>Màu chuyển sắc</b><span>có ánh sáng chạy qua chữ</span></div>
      <div class="nc-row">${this.LIST.filter(x => x.g).map(x => this.sw(x)).join("")}</div>
    </section>`;
  },
  sw(x){ const cur = this.cur().id; return `<button data-act="ncset" data-v="${x.id}" aria-pressed="${cur === x.id}" title="${x.name}" aria-label="${x.name}" style="--sw:${x.g || x.c}"></button>`; },
  picker(){
    const cur = this.cur().id;
    return `<div class="nc-row" role="group" aria-label="Màu tên"><span>🎨 Màu tên</span>${this.LIST.map(x => `<button data-act="ncset" data-v="${x.id}" aria-pressed="${cur === x.id}" title="${x.name}" aria-label="${x.name}" style="--sw:${x.g || x.c}"></button>`).join("")}</div>`;
  }
};
document.addEventListener("click", ev => {
  if(ev.target.closest("[data-act='ncclose']")){ ui.ncEdit = false; render(); return; }
  const el = ev.target.closest("[data-act='ncset']"); if(!el) return;
  vtState().nameColor = el.dataset.v; saveStore(); render();
});

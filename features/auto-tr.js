/* ===================== DỊCH TỰ ĐỘNG PHẦN CÒN LẠI KHI ĐỔI NGÔN NGỮ GIAO DIỆN =====================
   Khi giao diện là English hoặc 中文: câu nào có trong bảng i18n/strings.js thì dùng bản dịch soạn tay;
   chữ tiếng Việt còn lại (nội dung bài học, nghĩa từ, giải thích, mô tả âm, báo…) được dịch máy qua
   Google Dịch (translate.googleapis.com, client=gtx, cùng dịch vụ với nút Dịch của web), gom nhiều câu một lần,
   lưu vào localStorage (sfy.tr.en / sfy.tr.zh) nên mỗi câu chỉ dịch một lần trên mỗi máy.
   Không gửi đi chữ do người dùng tự nhập: tên hiển thị, lịch và việc cần làm, ô nhập, vùng có [data-notr].
   Gắn vào index.html: I18N.node() gọi AutoTr.get() khi không có bản dịch soạn tay. */
const AutoTr = {
  VI: /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i,
  SKIP: ".prof-id h2, .nce-prev, .plan, .pmodal, .pk-pop, input, textarea, [contenteditable], [data-notr]",
  MAX: 6000,
  mem: {}, queue: new Set(), busy: false, failed: 0, timer: null,
  key(L){ return "sfy.tr." + L; },
  load(L){
    if(this.mem[L]) return this.mem[L];
    try{ this.mem[L] = JSON.parse(localStorage.getItem(this.key(L))) || {}; }catch(e){ this.mem[L] = {}; }
    return this.mem[L];
  },
  save(L){
    const m = this.mem[L], ks = Object.keys(m);
    if(ks.length > this.MAX) for(const k of ks.slice(0, ks.length - this.MAX)) delete m[k];
    try{ localStorage.setItem(this.key(L), JSON.stringify(m)); }catch(e){}
  },
  /* trả bản dịch đã có, chưa có thì xếp hàng dịch và trả lại nguyên văn */
  get(s, L, el){
    if(!s || !this.VI.test(s) || s.length > 1500) return s;
    if(el && el.closest && el.closest(this.SKIP)) return s;
    const m = this.load(L); if(m[s]) return m[s];
    if(this.failed < 3){ this.queue.add(L + "\u0001" + s); this.kick(); }
    return s;
  },
  kick(){ clearTimeout(this.timer); this.timer = setTimeout(() => this.run(), 120); },
  async gtx(q, tl){
    const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl=" + tl + "&dt=t&q=" + encodeURIComponent(q));
    if(!r.ok) throw new Error("gtx " + r.status);
    const d = await r.json(); return (d[0] || []).filter(x => x && typeof x[0] === "string").map(x => x[0]).join("");
  },
  async run(){
    if(this.busy || !this.queue.size) return;
    this.busy = true;
    try{
      const items = [...this.queue].slice(0, 40); items.forEach(x => this.queue.delete(x));
      const byL = {}; for(const it of items){ const [L, s] = it.split("\u0001"); (byL[L] = byL[L] || []).push(s); }
      for(const L in byL){
        const tl = L === "zh" ? "zh-CN" : "en", m = this.load(L), list = byL[L].filter(s => !m[s]);
        /* gom các câu ngắn thành một lần gọi, mỗi câu một dòng; số dòng trả về không khớp thì dịch từng câu */
        const groups = []; let g = [], n = 0;
        for(const s of list){ if(n + s.length > 1200 && g.length){ groups.push(g); g = []; n = 0; } g.push(s); n += s.length + 1; }
        if(g.length) groups.push(g);
        for(const grp of groups){
          const out = (await this.gtx(grp.map(s => s.replace(/\n/g, " ")).join("\n"), tl)).split("\n");
          if(out.length === grp.length) grp.forEach((s, i) => { if(out[i].trim()) m[s] = out[i].trim(); });
          else for(const s of grp){ const t = (await this.gtx(s, tl)).trim(); if(t) m[s] = t; }
        }
        this.save(L);
      }
      this.failed = 0;
      if(I18N.lang() !== "vi") I18N.apply();
    }catch(e){ this.failed++; }
    this.busy = false;
    if(this.queue.size && this.failed < 3) this.kick();
  }
};

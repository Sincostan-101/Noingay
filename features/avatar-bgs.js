/* ===================== NỀN ẢNH ĐẠI DIỆN =====================
   Dùng cho ảnh đại diện kiểu Mặc định (chữ cái) và Biểu tượng (emoji); ảnh tự tải lên thì không cần nền.
   AvBgs.COLORS: màu trơn. AvBgs.SCENES: ảnh nền vẽ bằng SVG (dataURL) hoặc dải màu CSS.
   Mỗi nền có ink = màu chữ cái đặt trên nền đó. AvBgs.css(id) trả về giá trị CSS background. */
const AvBgs = {
  COLORS: [
    {id:"#2f7d4f", ink:"#fff"}, {id:"#c8e8c6", ink:"#123524"}, {id:"#3b82f6", ink:"#fff"}, {id:"#e5484d", ink:"#fff"},
    {id:"#f59e0b", ink:"#fff"}, {id:"#8b5cf6", ink:"#fff"}, {id:"#14b8a6", ink:"#fff"}, {id:"#db2777", ink:"#fff"},
    {id:"#475569", ink:"#fff"}, {id:"#fde68a", ink:"#5b3a00"}
  ],
  svg(body, bg){ return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid slice'>${bg ? `<rect width='100' height='100' fill='${bg}'/>` : ""}${body}</svg>`)}") center/cover`; },
  _scenes: null,
  get SCENES(){
    if(this._scenes) return this._scenes;
    const S = this.svg.bind(this);
    const stars = n => Array.from({length: n}, (_, i) => `<circle cx='${(i * 37 + 11) % 100}' cy='${(i * 53 + 7) % 62}' r='${i % 4 ? .7 : 1.3}' fill='#fff' opacity='${.5 + (i % 3) * .2}'/>`).join("");
    const petals = Array.from({length: 14}, (_, i) => `<ellipse cx='${(i * 29 + 9) % 100}' cy='${(i * 41 + 13) % 100}' rx='2.6' ry='4' fill='${i % 2 ? "#ff9bb8" : "#ffc2d4"}' transform='rotate(${i * 47} ${(i * 29 + 9) % 100} ${(i * 41 + 13) % 100})'/>`).join("");
    const leaves = Array.from({length: 12}, (_, i) => { const x = (i * 31 + 5) % 100, y = (i * 43 + 9) % 100; return `<path d='M${x} ${y} q5 -7 0 -14 q-5 7 0 14z' fill='${["#7dd3a0", "#2f9e5b", "#a7e8bd"][i % 3]}' transform='rotate(${i * 61} ${x} ${y - 7})'/>`; }).join("");
    this._scenes = [
      {id:"sunset", name:"Hoàng hôn", ink:"#fff", css: S(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#6d28d9'/><stop offset='.5' stop-color='#f472b6'/><stop offset='.8' stop-color='#fb923c'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/><circle cx='50' cy='70' r='18' fill='#fde68a'/><rect y='72' width='100' height='28' fill='#7c2d12' opacity='.55'/><path d='M0 78 h100 M10 84 h80 M24 90 h52' stroke='#fde68a' stroke-width='1.4' opacity='.7'/>`)},
      {id:"ocean", name:"Biển xanh", ink:"#fff", css: S(`<rect width='100' height='100' fill='#7dd3fc'/><circle cx='78' cy='22' r='9' fill='#fef3c7'/><path d='M0 55 q12 -8 25 0 t25 0 t25 0 t25 0 V100 H0z' fill='#38bdf8'/><path d='M0 68 q12 -8 25 0 t25 0 t25 0 t25 0 V100 H0z' fill='#0ea5e9'/><path d='M0 82 q12 -8 25 0 t25 0 t25 0 t25 0 V100 H0z' fill='#0369a1'/>`)},
      {id:"forest", name:"Rừng thông", ink:"#fff", css: S(`<rect width='100' height='100' fill='#bbf7d0'/><circle cx='22' cy='22' r='8' fill='#fef9c3'/>${[[10, 70, 1], [30, 76, .8], [52, 66, 1.2], [75, 74, .9], [92, 68, 1]].map(([x, y, s]) => `<path d='M${x} ${y - 40 * s} l${14 * s} ${40 * s} h${-28 * s}z' fill='#15803d'/><path d='M${x} ${y - 28 * s} l${11 * s} ${28 * s} h${-22 * s}z' fill='#166534'/>`).join("")}<rect y='78' width='100' height='22' fill='#14532d'/>`)},
      {id:"night", name:"Đêm sao", ink:"#fff", css: S(`<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0f172a'/><stop offset='1' stop-color='#3730a3'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/>${stars(28)}<circle cx='74' cy='26' r='10' fill='#fef9c3'/><circle cx='79' cy='22' r='9' fill='#1e1b4b'/><path d='M0 85 q25 -14 50 -4 t50 -6 V100 H0z' fill='#1e1b4b'/>`)},
      {id:"sakura", name:"Mùa xuân", ink:"#831843", css: S(petals, "#ffe4ec")},
      {id:"sky", name:"Trời mây", ink:"#0c4a6e", css: S(`<rect width='100' height='100' fill='#bae6fd'/>${[[22, 30, 1], [70, 22, .8], [55, 62, 1.2], [14, 80, .9]].map(([x, y, s]) => `<g transform='translate(${x} ${y}) scale(${s})'><circle cx='0' cy='0' r='8' fill='#fff'/><circle cx='9' cy='2' r='6' fill='#fff'/><circle cx='-9' cy='3' r='5.5' fill='#fff'/><rect x='-14' y='2' width='28' height='6' rx='3' fill='#fff'/></g>`).join("")}`)},
      {id:"mountain", name:"Núi tuyết", ink:"#fff", css: S(`<rect width='100' height='100' fill='#fde7c8'/><circle cx='70' cy='28' r='10' fill='#fb923c' opacity='.8'/><path d='M-5 90 L30 38 L52 66 L70 44 L105 90z' fill='#64748b'/><path d='M30 38 L22 50 L30 47 L36 52z M70 44 L63 53 L70 51 L76 54z' fill='#fff'/><path d='M-5 100 V82 q30 -10 55 -2 t55 -4 V100z' fill='#334155'/>`)},
      {id:"leafy", name:"Lá xanh", ink:"#14532d", css: S(leaves, "#dcfce7")},
      {id:"dots", name:"Chấm bi", ink:"#7c2d12", css: S(Array.from({length: 36}, (_, i) => `<circle cx='${(i % 6) * 18 + (Math.floor(i / 6) % 2 ? 9 : 0) + 4}' cy='${Math.floor(i / 6) * 18 + 4}' r='3.2' fill='#fdba74'/>`).join(""), "#fff7ed")},
      {id:"candy", name:"Kẹo ngọt", ink:"#fff", css: "repeating-linear-gradient(45deg,#f472b6 0 8px,#f9a8d4 8px 16px)"},
      {id:"aurora", name:"Cực quang", ink:"#fff", css: "radial-gradient(circle at 20% 20%,#5eead4,transparent 55%),radial-gradient(circle at 80% 30%,#a78bfa,transparent 55%),radial-gradient(circle at 50% 90%,#22d3ee,transparent 60%),#0f172a"},
      {id:"peach", name:"Đào cam", ink:"#7c2d12", css: "linear-gradient(135deg,#fed7aa,#fda4af 55%,#f9a8d4)"}
    ];
    return this._scenes;
  },
  find(id){ return this.COLORS.find(c => c.id === id) || this.SCENES.find(s => s.id === id) || this.COLORS[0]; },
  css(id){ const b = this.find(id); return b.css || b.id; },
  ink(id){ return this.find(id).ink; }
};

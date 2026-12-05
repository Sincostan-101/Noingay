/* ===================== HÌNH VẼ KHUNG ẢNH ĐẠI DIỆN (SVG) =====================
   AvFrames.svg(id) trả về một <svg> phủ lên ảnh đại diện (features/avatar.js gọi trong Avatar.html).
   Toạ độ: khung ảnh là hình vuông 0..100, tâm (50,50); ảnh tròn bán kính 41, vành khung từ 41 đến 50.
   viewBox mở rộng -22..122 để trang trí (lá, vương miện, lửa, tua) tràn ra ngoài.
   Mỗi lần vẽ dùng hậu tố id riêng (AvFrames.n) để nhiều ảnh trên cùng trang không lẫn gradient.
   Chuyển động (lửa, tia nắng, cánh hoa rơi, lấp lánh) khai báo trong features/avatar.css. */
const AvFrames = {
  n: 0,
  f: x => Math.round(x * 100) / 100,
  /* điểm trên đường tròn: góc tính theo chiều kim đồng hồ từ đỉnh */
  pt(r, deg){ const a = deg * Math.PI / 180; return [50 + r * Math.sin(a), 50 - r * Math.cos(a)]; },
  at(r, deg, rot = deg){ const [x, y] = this.pt(r, deg); return `translate(${this.f(x)} ${this.f(y)}) rotate(${this.f(rot)})`; },
  grad(id, stops, x2 = 1, y2 = 1){ return `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${this.f(i / (stops.length - 1))}" stop-color="${c}"/>`).join("")}</linearGradient>`; },
  rgrad(id, a, b){ return `<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`; },
  ring(fill, w = 9, r = 45.5){ return `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${fill}" stroke-width="${w}"/>`; },
  rim(color, w = 0.9){ return `<circle cx="50" cy="50" r="41.2" fill="none" stroke="${color}" stroke-width="${w}"/><circle cx="50" cy="50" r="49.8" fill="none" stroke="${color}" stroke-width="${w}"/>`; },
  shine(){ return `<g class="av-orb av-sheen"><path d="M17 30 A40 40 0 0 1 44 9" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/></g>`; },
  lf(len, w, fill, vein){ return `<path d="M0 0 C${w} ${-len * .3} ${w * .7} ${-len * .8} 0 ${-len} C${-w * .7} ${-len * .8} ${-w} ${-len * .3} 0 0Z" fill="${fill}"/>${vein ? `<path d="M0 -.5 L0 ${-len * .85}" stroke="${vein}" stroke-width=".45" fill="none"/>` : ""}`; },
  flower(r, petal, center){
    let p = ""; for(let i = 0; i < 5; i++) p += `<ellipse cx="0" cy="${-r * .55}" rx="${r * .42}" ry="${r * .58}" fill="${petal}" transform="rotate(${i * 72})"/><path d="M0 ${-r * .95} l${r * .12} ${r * .2} l${-r * .24} 0z" fill="#fff" fill-opacity=".7" transform="rotate(${i * 72})"/>`;
    for(let i = 0; i < 5; i++) p += `<circle cx="0" cy="${-r * .28}" r="${r * .07}" fill="#c2185b" transform="rotate(${i * 72 + 36})"/>`;
    return p + `<circle r="${r * .2}" fill="${center}"/>`;
  },
  star(r, fill, pts = 5, inner = .45){
    let d = ""; for(let i = 0; i < pts * 2; i++){ const rr = i % 2 ? r * inner : r, a = Math.PI * i / pts; d += (i ? "L" : "M") + this.f(rr * Math.sin(a)) + " " + this.f(-rr * Math.cos(a)); }
    return `<path d="${d}Z" fill="${fill}"/>`;
  },
  sparkle(r, fill = "#fff"){ return `<path d="M0 ${-r} C${r * .15} ${-r * .15} ${r * .15} ${-r * .15} ${r} 0 C${r * .15} ${r * .15} ${r * .15} ${r * .15} 0 ${r} C${-r * .15} ${r * .15} ${-r * .15} ${r * .15} ${-r} 0 C${-r * .15} ${-r * .15} ${-r * .15} ${-r * .15} 0 ${-r}Z" fill="${fill}"/>`; },
  gem(r, c1, c2){ return `<circle r="${r * 1.35}" fill="#b8860b"/><circle r="${r * 1.15}" fill="#ffe680"/><path d="M0 ${-r} L${r} 0 L0 ${r} L${-r} 0Z" fill="${c1}"/><path d="M0 ${-r} L${r} 0 L0 0Z" fill="${c2}"/><circle cx="${-r * .3}" cy="${-r * .35}" r="${r * .22}" fill="#fff" fill-opacity=".85"/>`; },
  wobble(r, amp, seed, pts = 48){
    let d = ""; for(let i = 0; i <= pts; i++){ const a = i / pts * 360, rr = r + amp * Math.sin(i * 1.7 + seed) + amp * .6 * Math.sin(i * 0.53 + seed * 2), [x, y] = this.pt(rr, a); d += (i ? "L" : "M") + this.f(x) + " " + this.f(y); }
    return d;
  },

  svg(id){
    const k = ++this.n, u = s => s + "_" + k, U = s => `url(#${u(s)})`, F = this[id];
    if(!F) return "";
    const [defs, back, front] = F.call(this, u, U);
    return `<svg class="av-fx" viewBox="-22 -22 144 144" aria-hidden="true"><defs>${defs}</defs>${back || ""}<g class="av-front">${front || ""}</g></svg>`;
  },

  /* ===== từng khung: trả về [defs, lớp sau ảnh, lớp trước ảnh] ===== */
  leaf(u, U){
    let leaves = "";
    for(let i = 0; i < 24; i++){ const a = i * 15, out = i % 2 ? 40 : -40;
      leaves += `<g transform="${this.at(49.5, a, a + 90 + out)}">${this.lf(13, 5.2, i % 3 ? U("lf") : "#a7e8bd", "#0e5a2e")}</g>`; }
    let berries = ""; for(const a of [33, 141, 249, 321]){ const [x, y] = this.pt(53.5, a); berries += `<circle cx="${this.f(x)}" cy="${this.f(y)}" r="1.6" fill="#e5484d"/><circle cx="${this.f(x - .5)}" cy="${this.f(y - .5)}" r=".5" fill="#fff"/>`; }
    const sprout = `<g transform="translate(86 88) rotate(-25)"><path d="M0 4 C0 0 0 -4 0 -8" stroke="#2b6b3f" stroke-width="1.6" fill="none" stroke-linecap="round"/><g transform="translate(0 -6) rotate(-55)">${this.lf(9, 4, "#5cc98a", "#0e5a2e")}</g><g transform="translate(0 -7) rotate(50)">${this.lf(11, 4.6, "#2f9e5b", "#0e5a2e")}</g></g>`;
    return [this.grad(u("rg"), ["#0e5a2e", "#5cc98a", "#1a7a40", "#7dd3a0"]) + this.grad(u("lf"), ["#7dd3a0", "#1a7a40"], 0, 1),
      this.ring(U("rg")) + this.rim("#0e5a2e", .8) + this.shine(),
      `<g class="av-orb av-rot-slow"><circle cx="50" cy="50" r="50" fill="none" stroke="#2b6b3f" stroke-width="1"/>${leaves}${berries}</g><g class="av-sway">${sprout}</g>`];
  },
  dawn(u, U){
    let rays = ""; for(let i = 0; i < 32; i++){ const a = i * 11.25, L = i % 2 ? 60 : 66, [x1, y1] = this.pt(50, a - 3), [x2, y2] = this.pt(50, a + 3), [x3, y3] = this.pt(L, a);
      rays += `<path d="M${this.f(x1)} ${this.f(y1)} L${this.f(x3)} ${this.f(y3)} L${this.f(x2)} ${this.f(y2)}Z" fill="${U("ry")}" fill-opacity="${i % 2 ? .55 : .85}"/>`; }
    const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 4 C-14 -2 -7 -5 -4 -2 C-3 -8 6 -8 7 -2 C12 -3 14 3 10 5 Z" fill="#fff" stroke="#f3c6d3" stroke-width=".8"/></g>`;
    const sun = `<g transform="translate(50 -6)">${Array.from({length: 12}, (_, i) => `<path d="M-1 -9 L0 -12.5 L1 -9Z" fill="#ffb347" transform="rotate(${i * 30})"/>`).join("")}<circle r="8" fill="${U("sun")}"/><circle cx="-2.5" cy="-2.5" r="2" fill="#fff" fill-opacity=".6"/></g>`;
    return [this.grad(u("rg"), ["#ffcf70", "#ff8a5c", "#ff6f91", "#c084fc"]) + `<radialGradient id="${u("ry")}" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#ffb347"/><stop offset="1" stop-color="#ff6f91" stop-opacity="0"/></radialGradient>` + this.rgrad(u("sun"), "#fff3b0", "#ffb347"),
      `<g class="av-spin">${rays}</g>` + this.ring(U("rg")) + this.rim("#fff", .7) + this.shine(),
      `<g class="av-bob">${sun}</g><g class="av-drift">${cloud(14, 92, 1.1)}</g><g class="av-drift" style="animation-delay:-3s">${cloud(88, 96, .9)}</g>`];
  },
  sketch(){
    const ink = "var(--ink,#123524)";
    let hatch = ""; for(let i = 0; i < 40; i++){ const a = i * 9 + 3, [x1, y1] = this.pt(42.5, a), [x2, y2] = this.pt(48.5, a + 5); hatch += `<path d="M${this.f(x1)} ${this.f(y1)} L${this.f(x2)} ${this.f(y2)}"/>`; }
    const heart = `<path d="M0 3 C-6 -2 -3 -7 0 -4 C3 -7 6 -2 0 3Z" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"/>`;
    const sq = `<path d="M-6 0 q1.5 -3 3 0 t3 0 t3 0 t3 0" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round"/>`;
    const pencil = `<g transform="translate(92 86) rotate(40)"><rect x="-2.2" y="-12" width="4.4" height="14" fill="#f6c453" stroke="${ink}" stroke-width=".8"/><rect x="-2.2" y="-14.5" width="4.4" height="2.8" fill="#f28b82" stroke="${ink}" stroke-width=".8"/><path d="M-2.2 2 L0 6 L2.2 2Z" fill="#f3e1c0" stroke="${ink}" stroke-width=".8"/><path d="M-.7 4.6 L0 6 L.7 4.6Z" fill="${ink}"/></g>`;
    return ["",
      `<circle cx="50" cy="50" r="45.5" fill="none" stroke="var(--surface,#fff)" stroke-width="9"/><g stroke="${ink}" stroke-width=".7" stroke-opacity=".55" stroke-linecap="round">${hatch}</g>`,
      [0, 1, 2].map(k => `<g class="av-boil${k ? "" : " av-b0"}" style="--d:${k * .2}s"><path d="${this.wobble(41.6, .5, 1 + k * 3)}" fill="none" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/><path d="${this.wobble(49.4, .9, 4 + k * 3)}" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/><path d="${this.wobble(51.2, .7, 7 + k * 3)}" fill="none" stroke="${ink}" stroke-width=".7" stroke-opacity=".7"/></g>`).join("") + `
       <g transform="${this.at(58, 40, 10)}">${this.star(5, "none").replace('fill="none"', 'fill="none" stroke="' + ink + '" stroke-width="1" stroke-linejoin="round"')}</g>
       <g transform="${this.at(57, 300, 0)}"><g class="av-pulse">${heart}</g></g><g transform="${this.at(58, 225, 20)}">${sq}</g><g class="av-orb av-pen">${pencil}</g>`];
  },
  sakura(u, U){
    const branch = `<path d="M-4 84 C4 70 4 40 16 22 C22 12 30 6 38 3" fill="none" stroke="#6d4232" stroke-width="2.6" stroke-linecap="round"/><path d="M8 52 C2 46 -2 44 -6 44 M14 30 C10 22 12 16 16 12 M28 9 C27 4 29 0 32 -2" fill="none" stroke="#6d4232" stroke-width="1.4" stroke-linecap="round"/><path d="M60 98 C72 100 84 96 94 86" fill="none" stroke="#6d4232" stroke-width="2" stroke-linecap="round"/>`;
    const fl = (x, y, r, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${this.flower(r, U("pt"), "#ffd166")}</g>`;
    const bud = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="1.8" ry="2.8" fill="#ff8fab"/><path d="M-1.6 1 Q0 4 1.6 1" fill="#5a8f3e"/></g>`;
    const lv = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${this.lf(6, 2.4, "#7cb35a", "#3d6b2a")}</g>`;
    const petals = [[30, -6, 0], [76, -10, 1.6], [104, 20, 3.1], [-12, 20, 4.2]].map(([x, y, d]) => `<g class="av-fall" style="--d:${d}s"><g transform="translate(${x} ${y})"><ellipse rx="1.6" ry="2.4" fill="#ffb7c9" transform="rotate(30)"/></g></g>`).join("");
    return [this.grad(u("rg"), ["#ffe4ec", "#ff9bb8", "#ffd1dc", "#ff8fab"]) + this.rgrad(u("pt"), "#fff0f5", "#ff9bb8"),
      this.ring(U("rg")) + this.rim("#e76f96", .8) + this.shine(),
      `<g class="av-orb av-breeze">` + branch + lv(6, 58, -60) + lv(17, 18, -20) + lv(84, 93, 40) + fl(2, 70, 6, 10) + fl(10, 38, 7.5, 30) + fl(24, 13, 6.5, 50) + fl(37, 2, 5, 70) + fl(72, 98, 6, 0) + fl(91, 88, 5, 20) + bud(-4, 47, -30) + bud(15, 9, 10) + bud(31, -3, 40) + `</g>` + petals];
  },
  bronze(u, U){
    let rivets = ""; for(let i = 0; i < 12; i++){ const [x, y] = this.pt(45.5, i * 30 + 15); rivets += `<circle cx="${this.f(x)}" cy="${this.f(y)}" r="1.5" fill="${U("rv")}" stroke="#4a2c12" stroke-width=".35"/>`; }
    const ribbon = `<g transform="translate(50 99)"><path d="M-24 -4 L-30 -4 L-27 1 L-30 6 L-20 6Z M24 -4 L30 -4 L27 1 L30 6 L20 6Z" fill="#7a4a1f"/><path d="M-22 -6 Q0 -2 22 -6 L22 5 Q0 9 -22 5Z" fill="${U("rb")}" stroke="#4a2c12" stroke-width=".6"/>${[-8, 0, 8].map(x => `<g transform="translate(${x} 1)">${this.star(2.6, "#ffe0b0")}</g>`).join("")}</g>`;
    const shield = `<g transform="translate(50 -2)"><path d="M-7 -6 L7 -6 L7 1 C7 6 0 9 0 9 C0 9 -7 6 -7 1Z" fill="${U("rg")}" stroke="#4a2c12" stroke-width=".8"/><g transform="translate(0 1)">${this.star(4, "#ffe0b0")}</g></g>`;
    return [this.grad(u("rg"), ["#5c3515", "#e0a46b", "#8a5a2b", "#f3c89a", "#6b4220"]) + this.rgrad(u("rv"), "#ffe0b0", "#7a4a1f") + this.grad(u("rb"), ["#b0703a", "#e8a96c", "#9a5f2c"], 1, 0),
      this.ring(U("rg")) + this.rim("#3d2410", 1.1) + `<circle cx="50" cy="50" r="42.4" fill="none" stroke="#ffe0b0" stroke-opacity=".55" stroke-width=".6"/><circle cx="50" cy="50" r="48.6" fill="none" stroke="#3d2410" stroke-opacity=".35" stroke-width=".6"/>` + rivets + this.shine(),
      ribbon + `<g class="av-bob">${shield}</g>`];
  },
  silver(u, U){
    let ticks = ""; for(let i = 0; i < 72; i++){ const [x1, y1] = this.pt(i % 6 ? 47.6 : 46.2, i * 5), [x2, y2] = this.pt(49.4, i * 5); ticks += `<path d="M${this.f(x1)} ${this.f(y1)} L${this.f(x2)} ${this.f(y2)}"/>`; }
    const gems = [45, 135, 225, 315].map(a => `<g transform="${this.at(44.2, a, 0)}">${this.gem(2.6, "#3b82f6", "#93c5fd")}</g>`).join("");
    const wing = s => `<g transform="translate(50 -5) scale(${s} 1)"><path d="M6 2 C14 -6 24 -6 30 -2 C24 -2 22 0 26 2 C20 2 18 4 21 6 C14 6 10 6 6 4Z" fill="${U("rg")}" stroke="#6b7480" stroke-width=".6"/><path d="M10 2 C16 -1 21 -2 26 -1 M10 4 C15 3 18 3 21 4" fill="none" stroke="#6b7480" stroke-width=".5"/></g>`;
    return [this.grad(u("rg"), ["#7d8792", "#f8fafc", "#9aa3ad", "#e3e8ed", "#6b7480"]) + this.rgrad(u("st"), "#ffffff", "#a8b0ba"),
      this.ring(U("rg")) + `<g stroke="#5b6470" stroke-width=".5" stroke-opacity=".7">${ticks}</g>` + this.rim("#4b5563", .9) + this.shine(),
      `<g class="av-gl">${gems}</g><g class="av-bob">` + wing(1) + wing(-1) + `<g transform="translate(50 -5)">${this.star(8.5, U("st"))}<g fill="none" stroke="#6b7480" stroke-width=".6">${this.star(8.5, "none").replace('fill="none"', 'fill="none" stroke="#6b7480" stroke-width=".6"')}</g><circle r="2" fill="#3b82f6"/></g></g>`];
  },
  jade(u, U){
    let curls = ""; for(let i = 0; i < 10; i++){ curls += `<g transform="${this.at(45.5, i * 36 + 18, i * 36 + 108)}"><path d="M-4 1 C-4 -3 1 -3 1 0 C1 2 -2 2 -2 0" fill="none" stroke="#ccfbf1" stroke-width=".8" stroke-linecap="round"/><path d="M4 -1 C4 3 -1 3 -1 0" fill="none" stroke="#ccfbf1" stroke-width=".8" stroke-linecap="round"/></g>`; }
    const knot = `<g transform="translate(50 -4) rotate(45)"><rect x="-4" y="-4" width="8" height="8" rx="1.5" fill="none" stroke="#c81e1e" stroke-width="1.6"/><rect x="-1.8" y="-1.8" width="3.6" height="3.6" fill="#c81e1e"/>${[0, 90, 180, 270].map(r => `<circle cx="0" cy="-6" r="1.4" fill="none" stroke="#c81e1e" stroke-width="1.2" transform="rotate(${r})"/>`).join("")}</g>`;
    const pend = `<path d="M50 100 L50 106" stroke="#c81e1e" stroke-width="1"/><circle cx="50" cy="112" r="6.5" fill="${U("jd")}" stroke="#d4a017" stroke-width=".8"/><circle cx="50" cy="112" r="2" fill="var(--bg,#faf1d9)" stroke="#d4a017" stroke-width=".5"/><path d="M47 118.5 L50 121 L53 118.5" fill="#c81e1e"/>${[-1.6, -.8, 0, .8, 1.6].map(x => `<path d="M${50 + x} 121 L${50 + x * 1.6} 132" stroke="#e53935" stroke-width=".7"/>`).join("")}`;
    return [this.grad(u("rg"), ["#065f56", "#2dd4bf", "#0f766e", "#99f6e4", "#115e59"]) + this.rgrad(u("jd"), "#a7f3d0", "#0f766e"),
      this.ring(U("rg")) + `<g class="av-orb av-rot-slow">${curls}</g>` + `<circle cx="50" cy="50" r="41.1" fill="none" stroke="#d4a017" stroke-width="1"/><circle cx="50" cy="50" r="50" fill="none" stroke="#d4a017" stroke-width="1.2"/><circle cx="50" cy="50" r="51.4" fill="none" stroke="#d4a017" stroke-width=".4"/>` + this.shine(),
      knot + `<g class="av-swing">${pend}</g>`];
  },
  gold(u, U){
    let laurel = "";
    for(const side of [1, -1]){ laurel += `<path d="M${50 + side * 6} 106 C${50 + side * 40} 104 ${50 + side * 60} 70 ${50 + side * 56} 30" fill="none" stroke="#9a6b00" stroke-width="1.3"/>`;
      for(let i = 0; i < 10; i++){ const a = 180 - side * (12 + i * 11.5), r = 55 + Math.sin(i / 9 * Math.PI) * 1.5;
        laurel += `<g transform="${this.at(r, a, a + side * 60)}">${this.lf(8.5, 3.2, U("lf"), "#7a5200")}</g><g transform="${this.at(r - .5, a - side * 4, a - side * 70 + 180)}">${this.lf(7, 2.8, U("lf"), "#7a5200")}</g>`; } }
    const ribbon = `<g transform="translate(50 104)"><path d="M-3 -2 L-12 10 L-8 9 L-6 13 L1 1Z M3 -2 L12 10 L8 9 L6 13 L-1 1Z" fill="#b91c1c"/><circle r="4" fill="#dc2626" stroke="#7f1d1d" stroke-width=".6"/><circle r="1.6" fill="#fde68a"/></g>`;
    const tw = [[8, 8, 0], [94, 14, .8], [100, 70, 1.6], [-2, 76, 2.2]].map(([x, y, d]) => `<g transform="translate(${x} ${y})"><g class="av-twinkle" style="--d:${d}s">${this.sparkle(4)}</g></g>`).join("");
    return [this.grad(u("rg"), ["#8a5a00", "#fff1a8", "#d4a017", "#ffe066", "#9a6b00"]) + this.grad(u("lf"), ["#fff1a8", "#d4a017", "#9a6b00"], 0, 1) + this.rgrad(u("st"), "#fffbe0", "#e0a800"),
      `<g class="av-orb av-breathe">${laurel}</g>` + this.ring(U("rg")) + this.rim("#7a5200", 1) + `<circle cx="50" cy="50" r="42.4" fill="none" stroke="#fff6c8" stroke-opacity=".7" stroke-width=".6"/>` + this.shine(),
      `<g class="av-swing">${ribbon}</g>` + `<g transform="translate(50 -6)"><g class="av-twirl">${this.star(9, U("st"))}<g transform="scale(.45)">${this.star(9, "#fff8d0")}</g></g></g>` + tw];
  },
  flame(u, U){
    let back = "", front = "";
    for(let i = 0; i < 18; i++){ const a = i * 20, h = i % 2 ? 15 : 22, w = i % 2 ? 4.6 : 5.8, d = (i * 0.37 % 1.4).toFixed(2);
      const fl = (hh, ww, c) => `<path d="M${-ww} 0 C${-ww} ${-hh * .45} ${-ww * .2} ${-hh * .55} 0 ${-hh} C${ww * .15} ${-hh * .6} ${ww} ${-hh * .45} ${ww} 0 Q0 ${hh * .12} ${-ww} 0Z" fill="${c}"/>`;
      back += `<g transform="${this.at(47, a)}"><g class="av-flick" style="--d:${d}s">${fl(h, w, U("fo"))}${fl(h * .66, w * .62, U("fi"))}${fl(h * .33, w * .3, "#fff7cc")}</g></g>`; }
    for(let i = 0; i < 6; i++){ const [x, y] = this.pt(56, i * 60 + 30); front += `<g transform="translate(${this.f(x)} ${this.f(y)})"><circle class="av-ember" style="--d:${(i * .5).toFixed(1)}s" r="1.1" fill="#ffd54f"/></g>`; }
    return [this.grad(u("rg"), ["#b71c1c", "#ff6d00", "#ffb300", "#ff3d00", "#ffd54f"]) + `<linearGradient id="${u("fo")}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d32f2f"/><stop offset=".5" stop-color="#ff6d00"/><stop offset="1" stop-color="#ffb300"/></linearGradient><linearGradient id="${u("fi")}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9800"/><stop offset="1" stop-color="#ffeb3b"/></linearGradient>`,
      back + this.ring(U("rg")) + this.rim("#7f1d1d", 1) + `<circle cx="50" cy="50" r="42.3" fill="none" stroke="#ffe082" stroke-opacity=".8" stroke-width=".7"/>`,
      front];
  },
  rainbow(u, U){
    let seg = ""; const N = 72;
    for(let i = 0; i < N; i++){ const a1 = i * 360 / N, a2 = (i + 1.15) * 360 / N, [x1, y1] = this.pt(45.5, a1), [x2, y2] = this.pt(45.5, a2);
      seg += `<path d="M${this.f(x1)} ${this.f(y1)} A45.5 45.5 0 0 1 ${this.f(x2)} ${this.f(y2)}" stroke="hsl(${i * 5} 85% 58%)" stroke-width="9" fill="none"/>`; }
    const cloud = (x, y, s, fl) => `<g transform="translate(${x} ${y}) scale(${s * fl} ${s})"><path d="M-14 5 C-17 -1 -10 -5 -6 -2 C-5 -9 5 -10 7 -3 C10 -7 17 -4 15 2 C19 3 18 8 13 8 L-11 8 C-15 8 -16 6 -14 5Z" fill="#fff" stroke="#c7d2fe" stroke-width=".9"/></g>`;
    let orbit = ""; for(let i = 0; i < 6; i++){ const [x, y] = this.pt(56, i * 60); orbit += `<g transform="translate(${this.f(x)} ${this.f(y)})">${i % 2 ? `<circle r="1.6" fill="hsl(${i * 60} 90% 65%)"/>` : this.star(3, `hsl(${i * 60} 90% 62%)`)}</g>`; }
    return ["",
      `<g class="av-spin-fast">${seg}</g><g class="av-spin-rev">${orbit}</g>` + this.rim("#fff", .9) + this.shine(),
      cloud(6, 92, 1, 1) + cloud(94, 92, .85, -1)];
  },
  crown(u, U){
    const C = ["#e11d48", "#10b981", "#3b82f6"], C2 = ["#fda4af", "#6ee7b7", "#93c5fd"];
    let studs = ""; for(let i = 0; i < 12; i++) studs += `<g transform="${this.at(45.5, i * 30 + 15, 0)}">${this.gem(2.3, C[i % 3], C2[i % 3])}</g>`;
    const crown = `<g transform="translate(50 -4)">
      <path d="M-20 6 L-23 -10 L-12 -2 L-6 -16 L0 -4 L6 -16 L12 -2 L23 -10 L20 6Z" fill="${U("gd")}" stroke="#7a5200" stroke-width=".9" stroke-linejoin="round"/>
      <rect x="-21" y="4" width="42" height="7" rx="1.5" fill="${U("gd")}" stroke="#7a5200" stroke-width=".9"/>
      ${[-23, -6, 6, 23].map(x => `<circle cx="${x}" cy="${x === -23 || x === 23 ? -10 : -16}" r="2.2" fill="#fff6c8" stroke="#7a5200" stroke-width=".6"/>`).join("")}
      <circle cx="0" cy="-6" r="2.4" fill="#fff6c8" stroke="#7a5200" stroke-width=".6"/>
      ${[[-14, 7.5, 0], [0, 7.5, 1], [14, 7.5, 2]].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${this.gem(1.9, C[c], C2[c])}</g>`).join("")}
      <g transform="translate(0 -2)">${this.gem(2.6, C[0], C2[0])}</g>
      <path d="M-18 -1 L-16 3 M18 -1 L16 3" stroke="#fff6c8" stroke-width=".8" stroke-linecap="round"/></g>`;
    const tw = [[96, 30, .4], [4, 34, 1.3], [92, 96, 2]].map(([x, y, d]) => `<g transform="translate(${x} ${y})"><g class="av-twinkle" style="--d:${d}s">${this.sparkle(3.6, "#fde68a")}</g></g>`).join("");
    return [this.grad(u("rg"), ["#4c1d95", "#a855f7", "#6d28d9", "#c084fc", "#3b0764"]) + this.grad(u("gd"), ["#fff1a8", "#facc15", "#b8860b"], 0, 1),
      `<circle cx="50" cy="50" r="52" fill="none" stroke="#a855f7" stroke-opacity=".12" stroke-width="4"/>` + this.ring(U("rg")) + `<circle cx="50" cy="50" r="41.2" fill="none" stroke="#facc15" stroke-width="1.4"/><circle cx="50" cy="50" r="49.9" fill="none" stroke="#facc15" stroke-width="1.6"/>` + `<g class="av-orb av-rot-slow">${studs}</g>` + this.shine(),
      `<g class="av-bob">${crown}</g>` + tw];
  }
};

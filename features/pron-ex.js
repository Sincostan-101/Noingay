/* ===================== TỪ VÍ DỤ TỪNG TỪ MỘT =====================
   Dùng ở: bước "Nghe âm" và "Khẩu hình" của bài Phát âm (mỗi âm một dãy, key X{âm}_{k}),
   bước "Từ vựng" của bài Giao tiếp (key V{k}).
   Hiện một từ to ở giữa; nghe xong (đọc hết, ui.playingKey trống) mới hiện "Tiếp theo →", bấm để sang từ kế và tự phát.
   Có "← Trước", chấm tiến độ (bấm để nhảy), từ cuối có "↺ Nghe lại từ đầu". Khi đang "Nghe cả danh sách" (ui.playAll),
   từ đang đọc tự hiện lên. ui.exIdx[nhóm] = vị trí; ui.exHeard[key] = đã nghe.
   PronEx.seq(items, nhóm, lang, k => key). Kiểu dáng ở features/pron-ex.css. */
const PronEx = {
  idx(g){ ui.exIdx = ui.exIdx || {}; return ui.exIdx[g] || 0; },
  heard(key){ return !!(ui.exHeard && ui.exHeard[key]); },
  seq(items, g, lang, keyOf){
    const n = items.length; if(!n) return "";
    let k = Math.min(this.idx(g), n - 1);
    if(ui.playAll && ui.playingKey){ for(let j = 0; j < n; j++) if(keyOf(j) === ui.playingKey){ k = j; ui.exIdx[g] = j; } }
    const key = keyOf(k), last = k === n - 1, ok = this.heard(key), playing = ui.playingKey === key;
    const dots = items.map((_, j) => `<button class="pex-dot ${j === k ? "on" : ""} ${this.heard(keyOf(j)) ? "ok" : ""}" data-act="pexgo" data-g="${g}" data-v="${j}" data-k="${keyOf(j)}" aria-label="Từ ${j + 1}"></button>`).join("");
    const next = playing ? `<span class="pex-hint">🔊 Đang đọc…</span>` : !ok ? `<span class="pex-hint">Bấm ▶ để nghe từ này</span>`
      : last ? `<button class="btn" data-act="pexgo" data-g="${g}" data-v="0" data-k="${keyOf(0)}" data-play="1">↺ Nghe lại từ đầu</button>`
      : `<button class="btn pex-next" data-act="pexgo" data-g="${g}" data-v="${k + 1}" data-k="${keyOf(k + 1)}" data-play="1">Tiếp theo →</button>`;
    return `<div class="pex">
      <div class="pex-top"><span class="pex-n">${k + 1}/${n}</span><span class="pex-dots">${dots}</span></div>
      <div class="pex-word">${exBtn(items[k], lang, key)}</div>
      <div class="pex-nav">${k > 0 ? `<button class="btn ghost" data-act="pexgo" data-g="${g}" data-v="${k - 1}" data-k="${keyOf(k - 1)}">← Trước</button>` : "<span></span>"}${next}</div>
    </div>`;
  },
  /* bài Phát âm: âm thứ i */
  card(s, i, lang){ return this.seq(s.ex, "X" + i, lang, k => `X${i}_${k}`); },
  go(el){
    ui.exIdx = ui.exIdx || {}; ui.exIdx[el.dataset.g] = +el.dataset.v;
    if(ui.playAll){ ui.playAll = false; try{ TTS.stop(); }catch(e){} ui.playingKey = null; }
    render();
    if(el.dataset.play){ const b = document.querySelector(`[data-act="say"][data-key="${el.dataset.k}"]`); if(b) b.click(); }
  }
};
document.addEventListener("click", ev => {
  const say = ev.target.closest('[data-act="say"]');
  if(say && say.dataset.key){ (ui.exHeard = ui.exHeard || {})[say.dataset.key] = 1; }
  const el = ev.target.closest('[data-act="pexgo"]'); if(el){ ev.stopPropagation(); PronEx.go(el); }
}, true);

/* ===================== TỪ VÍ DỤ TỪNG TỪ MỘT (bước 1 "Nghe âm" của bài Phát âm) =====================
   Mỗi âm hiện một từ ví dụ to ở giữa; nghe xong từ đó (bấm ▶ hoặc bấm vào từ) thì hiện nút "Tiếp theo →",
   bấm để sang từ kế tiếp và tự phát luôn. Có "← Trước", chấm tiến độ (bấm chấm để nhảy tới từ đó), "Nghe lại từ đầu".
   ui.exIdx[i] = vị trí từ đang xem của âm thứ i; ui.exHeard[key] = từ đã nghe (key dạng X{i}_{k}, giống exBtn).
   Gọi từ renderPronListen (index.html). Kiểu dáng ở features/pron-ex.css. */
const PronEx = {
  idx(i){ ui.exIdx = ui.exIdx || {}; return ui.exIdx[i] || 0; },
  heard(key){ return !!(ui.exHeard && ui.exHeard[key]); },
  card(s, i, lang){
    const n = s.ex.length, k = Math.min(this.idx(i), n - 1), key = `X${i}_${k}`, last = k === n - 1, ok = this.heard(key);
    const dots = s.ex.map((_, j) => `<button class="pex-dot ${j === k ? "on" : ""} ${this.heard(`X${i}_${j}`) ? "ok" : ""}" data-act="pexgo" data-s="${i}" data-v="${j}" aria-label="Từ ${j + 1}"></button>`).join("");
    const playing = ui.playingKey === key;
    const next = playing ? `<span class="pex-hint">🔊 Đang đọc…</span>` : !ok ? `<span class="pex-hint">Bấm ▶ để nghe từ này</span>`
      : last ? `<button class="btn" data-act="pexgo" data-s="${i}" data-v="0" data-play="1">↺ Nghe lại từ đầu</button>`
      : `<button class="btn pex-next" data-act="pexgo" data-s="${i}" data-v="${k + 1}" data-play="1">Tiếp theo →</button>`;
    return `<div class="pex">
      <div class="pex-top"><span class="pex-n">${k + 1}/${n}</span><span class="pex-dots">${dots}</span></div>
      <div class="pex-word">${exBtn(s.ex[k], lang, key)}</div>
      <div class="pex-nav">${k > 0 ? `<button class="btn ghost" data-act="pexgo" data-s="${i}" data-v="${k - 1}">← Trước</button>` : "<span></span>"}${next}</div>
    </div>`;
  },
  go(el){
    const i = +el.dataset.s, k = +el.dataset.v; ui.exIdx = ui.exIdx || {}; ui.exIdx[i] = k; render();
    if(el.dataset.play){ const b = document.querySelector(`[data-act="say"][data-key="X${i}_${k}"]`); if(b) b.click(); }
  }
};
document.addEventListener("click", ev => {
  const say = ev.target.closest('[data-act="say"]');
  if(say && /^X\d+_\d+$/.test(say.dataset.key || "")){ (ui.exHeard = ui.exHeard || {})[say.dataset.key] = 1; }
  const el = ev.target.closest('[data-act="pexgo"]'); if(el){ ev.stopPropagation(); PronEx.go(el); }
}, true);

"""Sinh i18n/pron-l10n.js từ tools/pron_l10n_src.py (bản viết lại phần Phát âm cho giao diện English / 中文)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from pron_l10n_src import GROUPS, SOUNDS
out = {"en": {"g": {}, "s": {}}, "zh": {"g": {}, "s": {}}}
for gid, (en, zh) in GROUPS.items():
    for L, v in (("en", en), ("zh", zh)):
        d = {"title": v[0], "mistake": v[1]}
        if v[2]: d["sub"] = v[2]
        out[L]["g"][gid] = d
for sid, (en, zh) in SOUNDS.items():
    out["en"]["s"][sid] = list(en); out["zh"]["s"][sid] = list(zh)
def gl(f):
    d = {}
    for ln in open(os.path.join(os.path.dirname(__file__), f), encoding="utf-8"):
        ln = ln.rstrip("\n")
        if "=" in ln: k, v = ln.split("=", 1); d[k] = v
    return d
GL = {"en": gl("pron_gloss_en_zh.txt"), "zh": gl("pron_gloss_zh_en.txt")}
js = """/* SFY · Phần Phát âm viết lại cho người học dùng giao diện English / 中文 (sinh bởi tools/pron_l10n_build.py, đừng sửa tay;
   sửa nguồn ở tools/pron_l10n_src.py rồi chạy lại). Không dịch từng chữ: so sánh với âm trong ngôn ngữ của người học.
   PronL10n.apply() (gọi đầu render) đổi tên nhóm, lỗi hay gặp, mô tả và cách phát âm của từng âm theo store.prefs.ui;
   giao diện tiếng Việt dùng lại bản gốc trong data/pron.js. */
const PRON_L10N = """ + json.dumps(out, ensure_ascii=False, indent=0) + """;
/* Nghĩa từ ví dụ: PRON_GL.en = từ tiếng Anh → nghĩa tiếng Trung (giao diện 中文), PRON_GL.zh = "chữ bính_âm" → nghĩa tiếng Anh (giao diện English).
   Cùng ngôn ngữ (từ tiếng Anh, giao diện English) thì bỏ trống nghĩa. */
const PRON_GL = """ + json.dumps(GL, ensure_ascii=False, separators=(",", ":")) + """;
const PronL10n = {
  cur: "vi", orig: null, origV: null,
  apply(){
    const L = (store.prefs && store.prefs.ui) || "vi"; if(L === this.cur) return;
    if(!this.orig){ this.orig = {g: new Map(), s: new Map()};
      for(const lg of ["en","zh"]){ for(const g of PRON_GROUPS[lg]) this.orig.g.set(g, {title:g.title, sub:g.sub, mistake:g.mistake});
        for(const p of PRON[lg]) this.orig.s.set(p, {groupTitle:p.groupTitle, sub:p.sub, mistake:p.mistake, vn:p.sounds[0].vn, tip:p.sounds[0].tip}); } }
    const T = PRON_L10N[L];
    for(const [g, o] of this.orig.g){ const t = T && T.g[g.id]; g.title = t ? t.title : o.title; g.sub = t && t.sub ? t.sub : o.sub; g.mistake = t ? t.mistake : o.mistake; }
    for(const [p, o] of this.orig.s){ const g = T && T.g[p.group], s = T && T.s[p.id];
      p.groupTitle = g ? g.title : o.groupTitle; p.mistake = g ? g.mistake : o.mistake;
      p.sub = s ? s[0] : o.sub; p.sounds[0].vn = s ? s[0] : o.vn; p.sounds[0].tip = s ? s[1] : o.tip; }
    if(!this.origV){ this.origV = new Map();
      for(const lg of ["en","zh"]) for(const p of PRON[lg]) for(const x of [...p.sounds[0].ex, ...p.speak, ...p.pairs.flat(), p.hz].filter(Boolean)) if(!this.origV.has(x)) this.origV.set(x, [lg, x.v]); }
    for(const [x, [lg, v]] of this.origV){
      if(L === "vi" || !v){ x.v = v; continue; }
      if(L === lg){ x.v = ""; continue; }
      const g = PRON_GL[lg][lg === "zh" ? x.t + " " + x.p : x.t]; x.v = g || v; }
    this.cur = L;
  }
};
"""
open(os.path.join(os.path.dirname(__file__), "..", "i18n", "pron-l10n.js"), "w", encoding="utf-8").write(js)
print("ok", len(SOUNDS), "sounds,", len(GROUPS), "groups")

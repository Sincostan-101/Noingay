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
js = """/* SFY · Phần Phát âm viết lại cho người học dùng giao diện English / 中文 (sinh bởi tools/pron_l10n_build.py, đừng sửa tay;
   sửa nguồn ở tools/pron_l10n_src.py rồi chạy lại). Không dịch từng chữ: so sánh với âm trong ngôn ngữ của người học.
   PronL10n.apply() (gọi đầu render) đổi tên nhóm, lỗi hay gặp, mô tả và cách phát âm của từng âm theo store.prefs.ui;
   giao diện tiếng Việt dùng lại bản gốc trong data/pron.js. */
const PRON_L10N = """ + json.dumps(out, ensure_ascii=False, indent=0) + """;
const PronL10n = {
  cur: "vi", orig: null,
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
    this.cur = L;
  }
};
"""
open(os.path.join(os.path.dirname(__file__), "..", "i18n", "pron-l10n.js"), "w", encoding="utf-8").write(js)
print("ok", len(SOUNDS), "sounds,", len(GROUPS), "groups")

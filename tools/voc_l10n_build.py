"""Sinh i18n/vocab-l10n.js: nghĩa từ vựng (Từ vựng theo chủ đề + từ vựng từng bài) viết tay cho giao diện English / 中文.
Nguồn: tools/voc_gloss_en_zh.txt (từ tiếng Anh → nghĩa tiếng Trung), tools/voc_gloss_zh_en.txt ("chữ bính_âm" → nghĩa tiếng Anh)."""
import json, os
here = os.path.dirname(__file__)
def gl(f):
    d = {}
    for ln in open(os.path.join(here, f), encoding="utf-8"):
        ln = ln.rstrip("\n")
        if "=" in ln: k, v = ln.split("=", 1); d[k] = v
    return d
GL = {"en": gl("voc_gloss_en_zh.txt"), "zh": gl("voc_gloss_zh_en.txt")}
js = """/* SFY · Nghĩa từ vựng viết tay cho giao diện English / 中文 (sinh bởi tools/voc_l10n_build.py, đừng sửa tay).
   VOC_GL.en: từ tiếng Anh → nghĩa tiếng Trung (người học dùng giao diện 中文); VOC_GL.zh: "chữ bính_âm" → nghĩa tiếng Anh (giao diện English).
   VocL10n.apply() (gọi đầu render) đổi nghĩa (v) của từ trong VT_TOPICS và vocabOf(); cùng ngôn ngữ thì giữ nghĩa gốc. */
const VOC_GL = """ + json.dumps(GL, ensure_ascii=False, separators=(",", ":")) + """;
const VocL10n = {
  cur: "vi", orig: new Map(),
  key(lg, it){ return lg === "zh" ? it.t + " " + it.p : it.t; },
  items(){ const out = [];
    for(const T of VT_TOPICS) for(const lg of ["en","zh"]) for(const p of ["b","a"]) for(const it of T[lg][p]) out.push([lg, it]);
    for(const id in VOCAB_RAW) for(const it of vocabOf(id)) out.push([id.slice(0, 2), it]);
    return out; },
  apply(){
    const L = (store.prefs && store.prefs.ui) || "vi"; if(L === this.cur) return;
    for(const [lg, it] of this.items()){
      if(!this.orig.has(it)) this.orig.set(it, it.v);
      const o = this.orig.get(it), g = L !== "vi" && L !== lg ? VOC_GL[lg][this.key(lg, it)] : null;
      it.v = g || o;
    }
    this.cur = L;
  }
};
"""
open(os.path.join(here, "..", "i18n", "vocab-l10n.js"), "w", encoding="utf-8").write(js)
print("ok", len(GL["en"]), len(GL["zh"]))

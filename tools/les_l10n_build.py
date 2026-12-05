"""Sinh i18n/lessons-l10n.js từ tools/les_src/*.json (bản viết tay bài Giao tiếp cho giao diện English / 中文).
Mỗi bài: {"en": {ti, sc, pa?, no:[[h,b]], li?, ph?}, "zh": {...}}. li/ph chỉ cần ở chiều chéo
(bài tiếng Anh xem bằng 中文, bài tiếng Trung xem bằng English); cùng ngôn ngữ thì nghĩa = chính câu gốc."""
import json, glob, os, subprocess, sys
root = os.path.join(os.path.dirname(__file__), "..")
data = {}
for f in sorted(glob.glob(os.path.join(root, "tools/les_src/*.json"))):
    data.update(json.load(open(f, encoding="utf-8")))
# kiểm tra số câu khớp với data/lessons.js
info = json.loads(subprocess.check_output(["node", "-e", """
const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
for(const f of ['lessons','pron','vocab-work'])vm.runInContext(fs.readFileSync('data/'+f+'.js','utf8').replace(/(^|\\*\\/)const /gm,'$1var '),c);
const o={};for(const L in c.LESSONS)for(const l of c.LESSONS[L])o[l.id]={L,n:l.lines.length,p:l.phrases.length,k:l.notes.length};
console.log(JSON.stringify(o))"""], cwd=root))
bad = []
for i, d in data.items():
    if i not in info: bad.append((i, "không có bài")); continue
    m = info[i]; cross = "zh" if m["L"] == "en" else "en"
    for L in ("en", "zh"):
        if len(d[L]["no"]) != m["k"]: bad.append((i, L, "notes", len(d[L]["no"]), m["k"]))
    if len(d[cross].get("li", [])) != m["n"]: bad.append((i, cross, "lines", len(d[cross].get("li", [])), m["n"]))
    if len(d[cross].get("ph", [])) != m["p"]: bad.append((i, cross, "phrases", len(d[cross].get("ph", [])), m["p"]))
NAMES = {"小王":"Xiao Wang","小张":"Xiao Zhang","小美":"Xiao Mei","小李":"Xiao Li","小林":"Xiao Lin","小陈":"Xiao Chen","小黄":"Xiao Huang","张姐":"Zhang jie","王阿姨":"Auntie Wang"}
PART = json.loads(subprocess.check_output(["node", "-e", """
const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);
for(const f of ['lessons','pron','vocab-work'])vm.runInContext(fs.readFileSync('data/'+f+'.js','utf8').replace(/(^|\\*\\/)const /gm,'$1var '),c);
const o={};for(const l of c.LESSONS.zh)o[l.id]=l.partner;console.log(JSON.stringify(o))"""], cwd=root))
for i, pt in PART.items():
    if i in data and "pa" not in data[i]["en"] and pt in NAMES: data[i]["en"]["pa"] = NAMES[pt]
if bad:
    print("LỖI:", *bad, sep="\n"); sys.exit(1)
js = """/* SFY · Bài Giao tiếp viết lại cho giao diện English / 中文 (sinh bởi tools/les_l10n_build.py từ tools/les_src/*.json, đừng sửa tay).
   LesL10n.apply() (gọi đầu render) đổi tên bài, tình huống, người đối thoại, ghi chú và nghĩa từng câu theo store.prefs.ui.
   Cùng ngôn ngữ (bài tiếng Anh xem bằng English) thì nghĩa = chính câu gốc. Bài chưa có bản viết tay thì giữ tiếng Việt (AutoTr dịch máy). */
const LES_L10N = """ + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace('},"', '},\n"') + """;
const LesL10n = {
  cur: "vi", orig: null,
  apply(){
    const L = (store.prefs && store.prefs.ui) || "vi"; if(L === this.cur) return;
    if(!this.orig){ this.orig = new Map();
      for(const lg in LESSONS) for(const l of LESSONS[lg]) this.orig.set(l, {lg, title:l.title, scene:l.scene, partner:l.partner,
        notes:l.notes.map(n => [n.h, n.b]), lines:l.lines.map(x => x.v), phrases:l.phrases.map(x => x.v)}); }
    for(const [l, o] of this.orig){
      const T = L !== "vi" && LES_L10N[l.id] && LES_L10N[l.id][L], same = L === o.lg;
      l.title = T ? T.ti : o.title; l.scene = T ? T.sc : o.scene; l.partner = T && T.pa ? T.pa : o.partner;
      l.notes.forEach((n, i) => { n.h = T ? T.no[i][0] : o.notes[i][0]; n.b = T ? T.no[i][1] : o.notes[i][1]; });
      l.lines.forEach((x, i) => { x.v = T ? (same ? x.t : T.li[i]) : o.lines[i]; });
      l.phrases.forEach((x, i) => { x.v = T ? (same ? x.t : T.ph[i]) : o.phrases[i]; });
    }
    this.cur = L;
  }
};
"""
open(os.path.join(root, "i18n/lessons-l10n.js"), "w", encoding="utf-8").write(js)
print("ok", len(data), "bài")

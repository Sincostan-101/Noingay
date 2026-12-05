/* SFY · Phần Phát âm viết lại cho người học dùng giao diện English / 中文 (sinh bởi tools/pron_l10n_build.py, đừng sửa tay;
   sửa nguồn ở tools/pron_l10n_src.py rồi chạy lại). Không dịch từng chữ: so sánh với âm trong ngôn ngữ của người học.
   PronL10n.apply() (gọi đầu render) đổi tên nhóm, lỗi hay gặp, mô tả và cách phát âm của từng âm theo store.prefs.ui;
   giao diện tiếng Việt dùng lại bản gốc trong data/pron.js. */
const PRON_L10N = {
"en": {
"g": {
"pen-iu": {
"title": "i and u: short or long",
"mistake": "Saying “ship” and “sheep” the same way. The two words differ only in the length and tension of the i sound; mix them up and the listener hears a different word."
},
"pen-ea": {
"title": "e, a and the short “uh”",
"mistake": "Turning /æ/ into a plain “e” or “a”, so “bad” and “bed” sound the same."
},
"pen-o": {
"title": "o sounds and the weak schwa ə",
"mistake": "Pronouncing every vowel fully. Unstressed syllables usually reduce to /ə/: “banana” is buh-NA-nuh, not ba-na-na."
},
"pen-diph1": {
"title": "Diphthongs: ay, eye, oy",
"mistake": "Saying “name” as “nem” or “late” as “let”. Without the glide towards “i”, it becomes a different word."
},
"pen-diph2": {
"title": "Diphthongs: ow, oh, ear, air, oor",
"mistake": "Saying “go” as a flat “goh” or “home” as “hom”. The end of the sound must glide towards a rounded “u”."
},
"pen-pbtdkg": {
"title": "p b, t d, k g",
"mistake": "Swallowing final consonants: “bad” becomes “ba”, “cat” becomes “ca”. The final sound decides the meaning, so say it clearly."
},
"pen-fvth": {
"title": "f v and the two th sounds",
"mistake": "Saying “think” as “sink” or “tink”, and “this” as “dis”. Check in a mirror: the tip of the tongue must show between the teeth."
},
"pen-szsh": {
"title": "s z, sh and zh",
"mistake": "Dropping a final /s/ or /z/: “cats” becomes “cat”, “is” becomes “i”. Lose the final sound and you lose the plural."
},
"pen-chjh": {
"title": "ch, j and h",
"mistake": "Saying /tʃ/ and /ʃ/ the same, so “chip” and “ship” sound alike. /tʃ/ has a small burst; /ʃ/ is only a hiss."
},
"pen-mnng": {
"title": "m, n and ng",
"mistake": "Mixing up final /n/ and /ŋ/, so “thin” and “thing” sound the same. For /n/ the tongue tip touches the ridge; for /ŋ/ it stays down."
},
"pen-lrwy": {
"title": "l, r, w and y",
"mistake": "Saying “light” and “right” the same, or turning /w/ into “v” (“west” becomes “vest”)."
},
"pzh-tones": {
"title": "The four tones",
"mistake": "Letting tone 4 drift low and slow. Tone 4 starts high and drops quickly and firmly.",
"sub": "Tones 1, 2, 3, 4 and the neutral tone"
},
"pzh-vowels": {
"title": "Simple finals: a o e i u ü",
"mistake": "Saying ü as “oo” or “ee”. Keep the tongue where it is for “i” and only round the lips, without gliding.",
"sub": "The 6 basic vowels"
},
"pzh-bpmf": {
"title": "Initials b p m f",
"mistake": "Treating b and p as voiced vs voiceless like in English. In Mandarin both are voiceless; the difference is the puff of air: p has it, b does not.",
"sub": "Lip sounds"
},
"pzh-dtnl": {
"title": "Initials d t n l",
"mistake": "Pronouncing d as a voiced English “d”. Mandarin d is unaspirated and voiceless, close to the “t” in “stop”; t has a strong puff of air.",
"sub": "Tongue-tip sounds"
},
"pzh-gkh": {
"title": "Initials g k h",
"mistake": "Saying h as a soft English “h”. Mandarin h is rougher, with friction at the back of the mouth, like the “ch” in Scottish “loch”.",
"sub": "Back-of-tongue sounds"
},
"pzh-jqx": {
"title": "Initials j q x",
"mistake": "Forgetting that after j q x the letter u is really ü: 去 qù is said with rounded lips like ü, not like “oo”.",
"sub": "Front-of-tongue sounds"
},
"pzh-zhchshr": {
"title": "Initials zh ch sh r",
"mistake": "Not curling the tongue, so zh ch sh sound like z c s. Curl the tongue tip up towards the roof of the mouth just behind the gum ridge.",
"sub": "Retroflex sounds"
},
"pzh-zcs": {
"title": "Initials z c s",
"mistake": "Reading the i in zi ci si as “ee”. Here i is a buzzing continuation of the consonant: 四 sì sounds like “sz”.",
"sub": "Flat-tongue sounds"
},
"pzh-diph": {
"title": "Compound finals: ai ei ao ou",
"mistake": "Saying ou as a flat “o” or “oo”. Both parts must be there, gliding from the first to the second.",
"sub": "4 finals made of two vowels"
},
"pzh-nasal": {
"title": "Nasal finals: an en ang eng ong",
"mistake": "Mixing up -n and -ng: 山 shān (mountain) becomes 伤 shāng (injured). For -n the tongue tip touches the gum ridge; for -ng it drops and the back of the tongue rises.",
"sub": "Telling -n and -ng apart"
},
"pzh-i": {
"title": "Finals starting with i",
"mistake": "Saying ian like “ee-an”. In this final the a sounds close to “e”: 钱 qián sounds like “chyen”."
},
"pzh-uv": {
"title": "Finals starting with u and ü",
"mistake": "Saying 学 xué with unrounded lips. Remember that u after x is ü: round the lips from the start."
}
},
"s": {
"pen-iu-0": [
"short i, as in “sit”",
"Mouth slightly open, tongue relaxed, very short and clipped. Don't stretch it into the long “ee” of “see”."
],
"pen-iu-1": [
"long ee, as in “see”",
"Spread the lips as if smiling, tongue high, and hold the sound about twice as long as /ɪ/."
],
"pen-iu-2": [
"short oo, as in “book”",
"Lips slightly rounded but relaxed; say it short and quick."
],
"pen-iu-3": [
"long oo, as in “food”",
"Push the rounded lips forward, pull the tongue back, and hold the sound."
],
"pen-ea-0": [
"e, as in “bed”",
"Mouth half open, tongue in the middle, short sound."
],
"pen-ea-1": [
"a, as in “cat”",
"Open the mouth wide as for “a” while spreading the lips as for “e”. Many languages don't have this sound."
],
"pen-ea-2": [
"short u, as in “cup”",
"Mouth half open, tongue relaxed in the middle; short and firm."
],
"pen-ea-3": [
"long ah, as in “car”",
"Drop the jaw and tongue low, open the mouth wide and hold the sound. American English adds a curled r in words spelled with r."
],
"pen-o-0": [
"short o, as in “hot” (British)",
"Round the mouth and keep it short. American English often says this sound like the long “ah” /ɑː/."
],
"pen-o-1": [
"long aw, as in “saw”",
"Round the lips, pull the tongue back and hold the sound."
],
"pen-o-2": [
"long er, as in “bird”",
"Mouth slightly open, lips not rounded, tongue in the middle; hold it. American English curls the tongue tip up as if adding an r."
],
"pen-o-3": [
"weak schwa, as in “about”",
"A quick, fully relaxed sound that only appears in unstressed syllables. It is the most common sound in English."
],
"pen-diph1-0": [
"ay, as in “day”",
"Start at /e/ and glide up to /ɪ/. Finish the glide; don't stop at “e”."
],
"pen-diph1-1": [
"eye, as in “my”",
"Open the mouth for “a” and glide up to “i”."
],
"pen-diph1-2": [
"oy, as in “boy”",
"Round the lips for “o” and glide to “i”."
],
"pen-diph2-0": [
"ow, as in “now”",
"Open the mouth for “a”, then round the lips and glide to “u”."
],
"pen-diph2-1": [
"oh, as in “go”",
"Start at “uh” (British) or “o” (American), then round the lips and glide to “u”. Don't say a flat single “o”."
],
"pen-diph2-2": [
"ear, as in “near”",
"Glide from “i” to a weak “uh”. American English says “i” plus a curled r."
],
"pen-diph2-3": [
"air, as in “hair”",
"Glide from “e” to a weak “uh”. American English says “e” plus a curled r."
],
"pen-diph2-4": [
"oor, as in “tour”",
"Glide from “u” to a weak “uh”. This sound is getting rarer; many speakers say /ɔː/ instead."
],
"pen-pbtdkg-0": [
"p, with a puff of air",
"At the start of a word, close the lips and release a strong puff of air. Hold a hand in front of your mouth to feel it."
],
"pen-pbtdkg-1": [
"b, voiced",
"Close the lips and release with the vocal cords vibrating. No strong puff of air like /p/."
],
"pen-pbtdkg-2": [
"t, with a puff of air",
"Tongue tip on the ridge behind the upper teeth (not on the teeth), release with a puff of air. At the end of a word, still stop the tongue clearly."
],
"pen-pbtdkg-3": [
"d, voiced",
"Tongue tip on the ridge behind the upper teeth, release with the vocal cords vibrating."
],
"pen-pbtdkg-4": [
"k, with a puff of air",
"Back of the tongue against the soft palate, release with a strong puff of air."
],
"pen-pbtdkg-5": [
"g, voiced",
"Back of the tongue against the soft palate, release with the vocal cords vibrating."
],
"pen-fvth-0": [
"f, as in “fan”",
"Upper teeth lightly on the lower lip; blow air through the gap."
],
"pen-fvth-1": [
"v, as in “van”",
"Like /f/ but with the vocal cords vibrating. Say it clearly at the end of words too."
],
"pen-fvth-2": [
"voiceless th, as in “think”",
"Put the tongue tip between the teeth and blow air out, without voice. Don't replace it with “s”, “t” or “f”."
],
"pen-fvth-3": [
"voiced th, as in “this”",
"Like /θ/ (tongue between the teeth) but with the vocal cords vibrating. Don't replace it with “d” or “z”."
],
"pen-szsh-0": [
"s, as in “see”",
"Tongue tip near the upper gum ridge; air hisses through a narrow gap."
],
"pen-szsh-1": [
"z, a buzzing s",
"Same position as /s/ but with the vocal cords vibrating, like a bee: “zzz”."
],
"pen-szsh-2": [
"sh, as in “she”",
"Push the lips forward, pull the tongue back slightly and blow as if saying “shh”."
],
"pen-szsh-3": [
"zh, as in “vision”",
"Like /ʃ/ but with the vocal cords vibrating."
],
"pen-chjh-0": [
"ch, as in “chip”",
"Round the lips, tongue tip on the upper gum ridge, then release with a strong burst of air."
],
"pen-chjh-1": [
"j, as in “jam”",
"Like /tʃ/ but with the vocal cords vibrating."
],
"pen-chjh-2": [
"h, a light breath",
"Just breathe out lightly, with no scraping in the throat."
],
"pen-mnng-0": [
"m, as in “man”",
"Close the lips and let the air out through the nose. At the end of a word, keep the lips closed."
],
"pen-mnng-1": [
"n, as in “no”",
"Tongue tip on the upper gum ridge, air out through the nose."
],
"pen-mnng-2": [
"ng, as in “sing”",
"Back of the tongue against the soft palate. At the end of words like “sing”, don't add a “g”."
],
"pen-lrwy-0": [
"l, as in “light”",
"Tongue tip on the upper gum ridge. At the end of a word (as in “feel”) the tongue pulls back and it sounds darker, almost like a soft “o”."
],
"pen-lrwy-1": [
"r, as in “right”",
"Curl the tongue tip back without touching the roof of the mouth and without trilling. Lips slightly rounded."
],
"pen-lrwy-2": [
"w, as in “we”",
"Round the lips tightly, then open them quickly. Don't turn it into “v”."
],
"pen-lrwy-3": [
"y, as in “yes”",
"Raise the middle of the tongue close to the hard palate, then glide into the next vowel."
],
"pzh-tones-0": [
"Tone 1: high and level",
"Keep the voice high, flat and slightly long, like singing one high note. It is higher than your normal speaking voice."
],
"pzh-tones-1": [
"Tone 2: rising",
"Start in the middle of your range and rise to high, like asking “huh?” in surprise."
],
"pzh-tones-2": [
"Tone 3: low dip",
"Drop the voice very low, then lift it. In fast speech it usually just stays low without rising."
],
"pzh-tones-3": [
"Tone 4: sharp fall",
"Start high and fall quickly to low, short and firm, like giving an order."
],
"pzh-tones-4": [
"Neutral tone: short and light",
"Say it very short and light, with no tone mark. Often the second syllable of a repeated word or a particle."
],
"pzh-vowels-0": [
"a, as in “father”",
"Open the mouth wide, tongue low."
],
"pzh-vowels-1": [
"o, like “aw” with rounded lips",
"Round the lips, tongue back. After b p m f there is a slight “w” glide at the start (bo sounds like “bwo”)."
],
"pzh-vowels-2": [
"e, like “uh” at the back",
"Mouth slightly open, lips not rounded, tongue pulled back. It is not the “e” of “bed”."
],
"pzh-vowels-3": [
"i, as in “see”",
"Spread the corners of the mouth, tongue high."
],
"pzh-vowels-4": [
"u, as in “food”",
"Push the rounded lips forward, tongue back."
],
"pzh-vowels-5": [
"ü, like “ee” with rounded lips",
"Put the tongue where it is for “ee”, then round the lips as for “oo” (like German ü or French u). After j q x y it is written u but still said ü."
],
"pzh-bpmf-0": [
"b, like the “p” in “spin”",
"Close the lips and release gently, with no puff of air. It is not a voiced English “b”."
],
"pzh-bpmf-1": [
"p, like the “p” in “pin”",
"Close the lips and release a strong puff of air. Hold a sheet of paper in front of your mouth and it will move."
],
"pzh-bpmf-2": [
"m, as in “man”",
"Close the lips and let the air out through the nose."
],
"pzh-bpmf-3": [
"f, as in “fan”",
"Upper teeth lightly on the lower lip; blow air through the gap."
],
"pzh-dtnl-0": [
"d, like the “t” in “stop”",
"Tongue tip on the upper gum ridge, release gently with no puff of air. Not a voiced English “d”."
],
"pzh-dtnl-1": [
"t, like the “t” in “top”",
"Like d but with a strong puff of air."
],
"pzh-dtnl-2": [
"n, as in “no”",
"Tongue tip on the upper gum ridge, air out through the nose."
],
"pzh-dtnl-3": [
"l, as in “light”",
"Tongue tip on the upper gum ridge; air flows out along both sides of the tongue."
],
"pzh-gkh-0": [
"g, like the “k” in “skate”",
"Back of the tongue against the soft palate, release gently with no puff of air."
],
"pzh-gkh-1": [
"k, like the “k” in “kite”",
"Like g but with a strong puff of air."
],
"pzh-gkh-2": [
"h, like the “ch” in “loch”",
"Raise the back of the tongue near the soft palate and push air through with friction. Rougher than English “h”."
],
"pzh-jqx-0": [
"j, like a soft “j” in “jeep”",
"Press the front of the tongue to the hard palate, tongue tip behind the lower teeth, and release gently without a puff of air."
],
"pzh-jqx-1": [
"q, like “ch” in “cheese” with a puff of air",
"Same position as j, then release a strong puff of air."
],
"pzh-jqx-2": [
"x, like a soft “sh” with spread lips",
"Front of the tongue close to the hard palate, spread the lips as if smiling, and blow air."
],
"pzh-zhchshr-0": [
"zh, like “j” in “jump” with a curled tongue",
"Curl the tongue tip up to the front of the hard palate, release gently with no puff of air."
],
"pzh-zhchshr-1": [
"ch, like “ch” in “church” with a curled tongue",
"Curl the tongue like zh, then release a strong puff of air."
],
"pzh-zhchshr-2": [
"sh, like “sh” in “shirt” with a curled tongue",
"Curl the tongue tip close to the hard palate without touching it, and blow air through the gap."
],
"pzh-zhchshr-3": [
"r, like the “s” in “pleasure”, tongue curled",
"Curl the tongue as for sh but let the vocal cords vibrate; the tongue does not trill."
],
"pzh-zcs-0": [
"z, like “ds” in “kids”",
"Tongue tip behind the upper front teeth, release gently with no puff of air."
],
"pzh-zcs-1": [
"c, like “ts” in “cats” with a puff of air",
"Same position as z, then release a strong puff of air."
],
"pzh-zcs-2": [
"s, as in “see”",
"Tongue tip near the back of the upper teeth; blow air through the gap."
],
"pzh-diph-0": [
"ai, as in “eye”",
"Open the mouth for “a”, then glide to “i”."
],
"pzh-diph-1": [
"ei, as in “day”",
"Start at “e” and glide to “i”."
],
"pzh-diph-2": [
"ao, as in “now”",
"Open the mouth for “a”, then round the lips and glide to “o”."
],
"pzh-diph-3": [
"ou, as in “go”",
"Start at “o”, then round the lips more and glide to “u”."
],
"pzh-nasal-0": [
"an, like “an” in “ban” (with a)",
"Say “a”, then put the tongue tip on the upper gum ridge to finish with “n”."
],
"pzh-nasal-1": [
"en, like “un” in “fun”",
"Say a short “uh”, then finish with “n”."
],
"pzh-nasal-2": [
"ang, like “ahng”",
"Open wide for “a”, raise the back of the tongue to finish with “ng”."
],
"pzh-nasal-3": [
"eng, like “ung” in “lung”",
"Say “uh”, then finish with “ng”, tongue tip down."
],
"pzh-nasal-4": [
"ong, like “ong” in “song” with rounded lips",
"Round the lips, raise the back of the tongue and finish with “ng”."
],
"pzh-i-0": [
"ia, like “ya”",
"Glide quickly from “i” to “a”."
],
"pzh-i-1": [
"ie, like “ye” in “yes”",
"Glide from “i” to “e”."
],
"pzh-i-2": [
"iao, like “yow”",
"Glide from “i” to “ao”."
],
"pzh-i-3": [
"iu, like “yo” in “yoga”",
"Short for iou: glide from “i” through “o” to “u”."
],
"pzh-i-4": [
"ian, like “yen”",
"Not “ee-an”: here the a sounds close to “e”."
],
"pzh-i-5": [
"in, like “een”",
"Say “i”, then finish with “n”."
],
"pzh-i-6": [
"iang, like “yahng”",
"Glide from “i” to “ang”."
],
"pzh-i-7": [
"ing, as in “sing”",
"Say “i”, then finish with “ng”."
],
"pzh-i-8": [
"iong, like “yong”",
"Glide from “i” to “ong”."
],
"pzh-uv-0": [
"ua, like “wa”",
"Round the lips for “u”, then open to “a”."
],
"pzh-uv-1": [
"uo, like “wo” in “war”",
"Round the lips for “u”, then move to “o”."
],
"pzh-uv-2": [
"uai, like “why”",
"Glide from “u” through “a” to “i”."
],
"pzh-uv-3": [
"ui, like “way”",
"Short for uei: glide from “u” through “e” to “i”."
],
"pzh-uv-4": [
"uan, like “wan”",
"Round the lips for “u”, then open to “an”."
],
"pzh-uv-5": [
"un, like “wun”",
"Short for uen."
],
"pzh-uv-6": [
"uang, like “wahng”",
"Round the lips for “u”, then open to “ang”."
],
"pzh-uv-7": [
"üe, like “ü” + “eh”",
"Start with ü, then move to “e”. After j q x y it is written ue."
],
"pzh-uv-8": [
"üan, like “ü” + “en”",
"Start with ü, then move to “an” said close to “en”."
],
"pzh-uv-9": [
"ün, like “ü” + “n”",
"Start with ü, then finish with “n”."
]
}
},
"zh": {
"g": {
"pen-iu": {
"title": "i 和 u：短音还是长音",
"mistake": "把 ship 和 sheep 读得一样。这两个词只差在 i 音的长短和松紧，读错了对方就会听成另一个词。"
},
"pen-ea": {
"title": "e、a 和短促的 ʌ",
"mistake": "把 /æ/ 读成普通的 e 或 a，结果 bad 和 bed 听起来一样。"
},
"pen-o": {
"title": "o 类音和弱读 ə",
"mistake": "把每个元音都读得很饱满。不重读的音节通常弱化成 /ə/：banana 读作 buh-NA-nuh，而不是 ba-na-na。"
},
"pen-diph1": {
"title": "双元音：ei、ai、oi",
"mistake": "把 name 读成 nem，把 late 读成 let。少了滑向 i 的部分就变成了别的词。"
},
"pen-diph2": {
"title": "双元音：au、ou、iə、eə、uə",
"mistake": "把 go 读成平的 go，把 home 读成 hom。音的结尾要圆唇滑向 u。"
},
"pen-pbtdkg": {
"title": "p b、t d、k g",
"mistake": "吞掉词尾辅音：bad 读成 ba，cat 读成 ca。词尾音决定词义，一定要读清楚。"
},
"pen-fvth": {
"title": "f v 和两个 th",
"mistake": "把 think 读成 sink，把 this 读成 dis。照镜子看看：舌尖一定要伸到上下齿之间。"
},
"pen-szsh": {
"title": "s z、sh 和 zh",
"mistake": "丢掉词尾的 /s/ /z/：cats 读成 cat，is 读成 i。少了词尾音，复数也就没了。"
},
"pen-chjh": {
"title": "ch、j 和 h",
"mistake": "把 /tʃ/ 和 /ʃ/ 读成一样，chip 和 ship 就分不清了。/tʃ/ 有爆破，/ʃ/ 只有摩擦的嘶声。"
},
"pen-mnng": {
"title": "m、n 和 ng",
"mistake": "词尾 /n/ 和 /ŋ/ 不分，thin 和 thing 听起来一样。/n/ 舌尖顶上齿龈，/ŋ/ 舌尖放下、舌根抬起。"
},
"pen-lrwy": {
"title": "l、r、w 和 y",
"mistake": "把 light 和 right 读成一样，或把 /w/ 读成 v（west 变成 vest）。"
},
"pzh-tones": {
"title": "四个声调",
"mistake": "第四声读得又低又拖。第四声要从高处开始，又快又干脆地降下来。",
"sub": "一、二、三、四声和轻声"
},
"pzh-vowels": {
"title": "单韵母：a o e i u ü",
"mistake": "把 ü 读成 u 或 i。舌头保持发 i 的位置，只把嘴唇撮圆，中间不要滑动。",
"sub": "6 个基本元音"
},
"pzh-bpmf": {
"title": "声母 b p m f",
"mistake": "b 和 p 的区别不在声带振动，而在送气：p 送气，b 不送气。",
"sub": "双唇音和唇齿音"
},
"pzh-dtnl": {
"title": "声母 d t n l",
"mistake": "d 不送气，t 送气，两者的区别在于气流，而不是声带振动。",
"sub": "舌尖中音"
},
"pzh-gkh": {
"title": "声母 g k h",
"mistake": "h 发得太轻。普通话的 h 在舌根处有明显的摩擦。",
"sub": "舌根音"
},
"pzh-jqx": {
"title": "声母 j q x",
"mistake": "忘了 j q x 后面的 u 其实是 ü：去 qù 要撮唇读 ü，而不是 u。",
"sub": "舌面音"
},
"pzh-zhchshr": {
"title": "声母 zh ch sh r",
"mistake": "不卷舌，zh ch sh 听起来像 z c s。舌尖要翘起，靠近上齿龈后面的硬腭。",
"sub": "翘舌音"
},
"pzh-zcs": {
"title": "声母 z c s",
"mistake": "把 zi ci si 里的 i 读成 i。这里的 i 只是声母的延长，舌尖不动：四 sì。",
"sub": "平舌音"
},
"pzh-diph": {
"title": "复韵母：ai ei ao ou",
"mistake": "把 ou 读成单个的 o 或 u。两个部分都要有，从前一个滑到后一个。",
"sub": "由两个元音组成的韵母"
},
"pzh-nasal": {
"title": "鼻韵母：an en ang eng ong",
"mistake": "前后鼻音不分：山 shān 读成伤 shāng。-n 舌尖顶住上齿龈，-ng 舌尖放下、舌根抬起。",
"sub": "分清前鼻音 -n 和后鼻音 -ng"
},
"pzh-i": {
"title": "以 i 开头的韵母",
"mistake": "把 ian 读成 i-an。在这个韵母里 a 接近 ê：钱 qián。"
},
"pzh-uv": {
"title": "以 u 和 ü 开头的韵母",
"mistake": "读 学 xué 时嘴唇没有撮圆。x 后面的 u 是 ü，一开始就要撮唇。"
}
},
"s": {
"pen-iu-0": [
"短 i，如 sit",
"嘴微张，舌头放松，发得又短又干脆。比拼音 i 更短、更松，不要拖长。"
],
"pen-iu-1": [
"长 i，如 see",
"嘴角向两边拉开像在微笑，舌位高，时长约为 /ɪ/ 的两倍，接近拼音 i 拉长。"
],
"pen-iu-2": [
"短 u，如 book",
"嘴唇微圆但放松，发音短促。比拼音 u 更短、更松。"
],
"pen-iu-3": [
"长 u，如 food",
"双唇撮圆前突，舌头后缩，拉长发音，接近拼音 u 拉长。"
],
"pen-ea-0": [
"e，如 bed",
"嘴半开，舌位居中，发音短。接近拼音 ei 的前半部分，不要滑向 i。"
],
"pen-ea-1": [
"介于 e 和 a 之间，如 cat",
"嘴张大像发 a，同时嘴角向两边拉开像发 e。汉语里没有这个音。"
],
"pen-ea-2": [
"短促的 ʌ，如 cup",
"嘴半开，舌头放松居中，发音短而有力，有点像“啊”但更短。"
],
"pen-ea-3": [
"长 a，如 car",
"下巴和舌头放低，嘴张大并拉长。美式英语在有 r 的词里会加卷舌。"
],
"pen-o-0": [
"短 o，如 hot（英式）",
"嘴唇张圆，发音短。美式英语常把它读得接近长 a /ɑː/。"
],
"pen-o-1": [
"长 o，如 saw",
"双唇圆，舌头后缩，拉长发音，接近拼音 o 拉长。"
],
"pen-o-2": [
"长 ɜː，如 bird",
"嘴微张，唇不圆，舌头居中，拉长发音，接近拼音 e 但更靠前。美式英语还要卷舌。"
],
"pen-o-3": [
"弱读 ə，如 about",
"一个快速、完全放松的音，只出现在非重读音节。它是英语里最常见的音。"
],
"pen-diph1-0": [
"ei，如 day",
"从 /e/ 滑向 /ɪ/，接近拼音 ei。一定要滑完，不要停在 e 上。"
],
"pen-diph1-1": [
"ai，如 my",
"嘴张开发 a，再滑向 i，接近拼音 ai。"
],
"pen-diph1-2": [
"oi，如 boy",
"唇圆发 o，再滑向 i。"
],
"pen-diph2-0": [
"au，如 now",
"嘴张开发 a，再圆唇滑向 u，接近拼音 ao。"
],
"pen-diph2-1": [
"ou，如 go",
"英式从 ə、美式从 o 开始，再圆唇滑向 u，接近拼音 ou。不要读成单个的 o。"
],
"pen-diph2-2": [
"iə，如 near",
"从 i 滑向弱读的 ə。美式英语读成 i 加卷舌 r。"
],
"pen-diph2-3": [
"eə，如 hair",
"从 e 滑向弱读的 ə。美式英语读成 e 加卷舌 r。"
],
"pen-diph2-4": [
"ʊə，如 tour",
"从 u 滑向弱读的 ə。这个音越来越少用，很多人读成 /ɔː/。"
],
"pen-pbtdkg-0": [
"p，送气",
"在词首双唇闭合后用力送出一股气，用手放在嘴前能感到气流，接近拼音 p。"
],
"pen-pbtdkg-1": [
"b，浊音",
"双唇闭合后放开，同时声带振动。不像 /p/ 那样送气。比拼音 b 多了声带振动。"
],
"pen-pbtdkg-2": [
"t，送气",
"舌尖抵住上齿龈（不碰牙齿），放开时送气，接近拼音 t。在词尾也要清楚地用舌头阻住气流。"
],
"pen-pbtdkg-3": [
"d，浊音",
"舌尖抵住上齿龈后放开，同时声带振动。比拼音 d 多了声带振动。"
],
"pen-pbtdkg-4": [
"k，送气",
"舌根抵住软腭，放开时用力送气，接近拼音 k。"
],
"pen-pbtdkg-5": [
"g，浊音",
"舌根抵住软腭后放开，同时声带振动。比拼音 g 多了声带振动。"
],
"pen-fvth-0": [
"f，如 fan",
"上齿轻触下唇，气流从缝隙中吹出，和拼音 f 一样。"
],
"pen-fvth-1": [
"v，如 van",
"和 /f/ 一样，但声带振动。汉语里没有这个音，在词尾也要读清楚。"
],
"pen-fvth-2": [
"清 th，如 think",
"舌尖放在上下齿之间，向外吹气，声带不振动。不要读成 s、t 或 f。汉语里没有这个音。"
],
"pen-fvth-3": [
"浊 th，如 this",
"和 /θ/ 一样舌尖在齿间，但声带振动。不要读成 d 或 z。"
],
"pen-szsh-0": [
"s，如 see",
"舌尖靠近上齿龈，气流从窄缝中嘶嘶而出，和拼音 s 一样。"
],
"pen-szsh-1": [
"z，振动的 s",
"位置和 /s/ 一样，但声带振动，像蜜蜂的“嗡嗡”声。不是拼音 z（拼音 z 是 dz 音）。"
],
"pen-szsh-2": [
"sh，如 she",
"嘴唇前突，舌头稍后缩，像让人安静时的“嘘”。比拼音 sh 舌头更平、嘴唇更圆。"
],
"pen-szsh-3": [
"ʒ，如 vision",
"和 /ʃ/ 一样，但声带振动，有点像拼音 r 但舌头不卷。"
],
"pen-chjh-0": [
"ch，如 chip",
"嘴唇前突，舌尖抵住上齿龈，然后带着强气流放开。比拼音 ch 舌头更平、嘴唇更圆。"
],
"pen-chjh-1": [
"j，如 jam",
"和 /tʃ/ 一样，但声带振动。不是拼音 j。"
],
"pen-chjh-2": [
"h，轻轻呼气",
"只是轻轻呼气，喉咙不摩擦。比拼音 h 轻得多。"
],
"pen-mnng-0": [
"m，如 man",
"双唇闭合，气流从鼻腔出来，和拼音 m 一样。在词尾要保持双唇闭合。"
],
"pen-mnng-1": [
"n，如 no",
"舌尖抵住上齿龈，气流从鼻腔出来，和拼音 n 一样。"
],
"pen-mnng-2": [
"ng，如 sing",
"舌根抵住软腭，和拼音 -ng 一样。sing 这类词的结尾不要再加 g。"
],
"pen-lrwy-0": [
"l，如 light",
"舌尖抵住上齿龈，词首和拼音 l 一样。在词尾（如 feel）舌头后缩，听起来像轻轻的“噢”。"
],
"pen-lrwy-1": [
"r，如 right",
"舌尖向后卷，但不碰上腭、不颤动，嘴唇微圆。和拼音 r 不同，没有摩擦。"
],
"pen-lrwy-2": [
"w，如 we",
"双唇撮圆，然后迅速张开，接近拼音 u 开头的音。不要读成 v。"
],
"pen-lrwy-3": [
"y，如 yes",
"舌面抬起靠近硬腭，再滑向后面的元音，接近拼音 y。"
],
"pzh-tones-0": [
"第一声：高平",
"声音保持在高处，平稳略长，像唱一个高音。调值 55。"
],
"pzh-tones-1": [
"第二声：上扬",
"从中音开始升到高音，像惊讶地问“啊？”。调值 35。"
],
"pzh-tones-2": [
"第三声：降升",
"先降到最低再升起来。在句中说得快时通常只读低的部分，不再升起。调值 214。"
],
"pzh-tones-3": [
"第四声：全降",
"从高处快速降到低处，短而干脆，像在下命令。调值 51。"
],
"pzh-tones-4": [
"轻声：又短又轻",
"读得又短又轻，不标调。常见于叠词的第二个音节或助词。"
],
"pzh-vowels-0": [
"a",
"嘴张大，舌位低。"
],
"pzh-vowels-1": [
"o",
"圆唇，舌头后缩。在 b p m f 后面开头带一点 u 的滑音。"
],
"pzh-vowels-2": [
"e",
"嘴微张，唇不圆，舌头后缩。"
],
"pzh-vowels-3": [
"i",
"嘴角向两边展开，舌位高。"
],
"pzh-vowels-4": [
"u",
"双唇撮圆前突，舌头后缩。"
],
"pzh-vowels-5": [
"ü",
"舌位和 i 一样，再把嘴唇撮圆。在 j q x y 后面写作 u，但仍读 ü。"
],
"pzh-bpmf-0": [
"b，不送气",
"双唇闭合后轻轻放开，没有气流。"
],
"pzh-bpmf-1": [
"p，送气",
"双唇闭合后用力送出一股气，嘴前放一张纸，纸会动。"
],
"pzh-bpmf-2": [
"m",
"双唇闭合，气流从鼻腔出来。"
],
"pzh-bpmf-3": [
"f",
"上齿轻触下唇，气流从缝隙中吹出。"
],
"pzh-dtnl-0": [
"d，不送气",
"舌尖抵住上齿龈，轻轻放开，没有气流。"
],
"pzh-dtnl-1": [
"t，送气",
"和 d 位置一样，但用力送气。"
],
"pzh-dtnl-2": [
"n",
"舌尖抵住上齿龈，气流从鼻腔出来。"
],
"pzh-dtnl-3": [
"l",
"舌尖抵住上齿龈，气流从舌头两边出来。"
],
"pzh-gkh-0": [
"g，不送气",
"舌根抵住软腭，轻轻放开，没有气流。"
],
"pzh-gkh-1": [
"k，送气",
"和 g 位置一样，但用力送气。"
],
"pzh-gkh-2": [
"h",
"舌根靠近软腭，气流摩擦而出，有明显的摩擦声。"
],
"pzh-jqx-0": [
"j，不送气",
"舌面贴住硬腭，舌尖抵住下齿背，轻轻放开，不送气。"
],
"pzh-jqx-1": [
"q，送气",
"和 j 位置一样，但用力送气。"
],
"pzh-jqx-2": [
"x",
"舌面靠近硬腭，嘴角向两边展开像微笑，气流摩擦而出。"
],
"pzh-zhchshr-0": [
"zh，不送气",
"舌尖翘起抵住硬腭前部，轻轻放开，不送气。"
],
"pzh-zhchshr-1": [
"ch，送气",
"舌尖像 zh 一样翘起，放开时用力送气。"
],
"pzh-zhchshr-2": [
"sh",
"舌尖翘起靠近硬腭但不接触，气流从缝隙中摩擦而出。"
],
"pzh-zhchshr-3": [
"r",
"舌位和 sh 一样，但声带振动，舌尖不颤动。"
],
"pzh-zcs-0": [
"z，不送气",
"舌尖抵住上齿背，轻轻放开，不送气。"
],
"pzh-zcs-1": [
"c，送气",
"和 z 位置一样，但用力送气。"
],
"pzh-zcs-2": [
"s",
"舌尖靠近上齿背，气流从缝隙中摩擦而出。"
],
"pzh-diph-0": [
"ai",
"嘴张开发 a，再滑向 i。"
],
"pzh-diph-1": [
"ei",
"从 e 开始，滑向 i。"
],
"pzh-diph-2": [
"ao",
"嘴张开发 a，再圆唇滑向 o。"
],
"pzh-diph-3": [
"ou",
"从 o 开始，嘴唇更圆，滑向 u。"
],
"pzh-nasal-0": [
"an",
"先发 a，再用舌尖抵住上齿龈收成 n。"
],
"pzh-nasal-1": [
"en",
"先发短的 e，再收成 n。"
],
"pzh-nasal-2": [
"ang",
"嘴张大发 a，舌根抬起收成 ng。"
],
"pzh-nasal-3": [
"eng",
"先发 e，再收成 ng，舌尖放下。"
],
"pzh-nasal-4": [
"ong",
"圆唇，舌根抬起，收成 ng。"
],
"pzh-i-0": [
"ia",
"从 i 快速滑向 a。"
],
"pzh-i-1": [
"ie",
"从 i 滑向 ê。"
],
"pzh-i-2": [
"iao",
"从 i 滑向 ao。"
],
"pzh-i-3": [
"iu",
"是 iou 的简写：从 i 经过 o 滑向 u。"
],
"pzh-i-4": [
"ian",
"a 在这里读得接近 ê。"
],
"pzh-i-5": [
"in",
"先发 i，再收成 n。"
],
"pzh-i-6": [
"iang",
"从 i 滑向 ang。"
],
"pzh-i-7": [
"ing",
"先发 i，再收成 ng。"
],
"pzh-i-8": [
"iong",
"从 i 滑向 ong。"
],
"pzh-uv-0": [
"ua",
"圆唇发 u，再张开到 a。"
],
"pzh-uv-1": [
"uo",
"圆唇发 u，再转到 o。"
],
"pzh-uv-2": [
"uai",
"从 u 经过 a 滑向 i。"
],
"pzh-uv-3": [
"ui",
"是 uei 的简写：从 u 经过 e 滑向 i。"
],
"pzh-uv-4": [
"uan",
"圆唇发 u，再张开到 an。"
],
"pzh-uv-5": [
"un",
"是 uen 的简写。"
],
"pzh-uv-6": [
"uang",
"圆唇发 u，再张开到 ang。"
],
"pzh-uv-7": [
"üe",
"从 ü 开始，再转到 ê。在 j q x y 后面写作 ue。"
],
"pzh-uv-8": [
"üan",
"从 ü 开始，再转到读得接近 en 的 an。"
],
"pzh-uv-9": [
"ün",
"从 ü 开始，再收成 n。"
]
}
}
};
/* Nghĩa từ ví dụ: PRON_GL.en = từ tiếng Anh → nghĩa tiếng Trung (giao diện 中文), PRON_GL.zh = "chữ bính_âm" → nghĩa tiếng Anh (giao diện English).
   Cùng ngôn ngữ (từ tiếng Anh, giao diện English) thì bỏ trống nghĩa. */
const PRON_GL = {"en":{"ship":"船","sit":"坐","big":"大的","fish":"鱼","six":"六","milk":"牛奶","kid":"小孩","film":"电影","live":"住；生活","win":"赢","Sit in this seat.":"坐这个座位吧。","sheep":"羊","see":"看见","eat":"吃","tea":"茶","sea":"大海","free":"免费的；有空的","green":"绿色","meet":"见面","beach":"海滩","key":"钥匙","book":"书","good":"好的","put":"放","look":"看","foot":"脚","cook":"做饭","full":"满的","woman":"女人","pull":"拉","sugar":"糖","food":"食物","blue":"蓝色","two":"二","new":"新的","move":"移动","cool":"凉爽的","school":"学校","moon":"月亮","shoe":"鞋","fruit":"水果","bed":"床","red":"红色","pen":"笔","egg":"鸡蛋","ten":"十","yes":"是的","friend":"朋友","head":"头","many":"许多","desk":"书桌","My cat is black.":"我的猫是黑色的。","cat":"猫","bad":"坏的","man":"男人","bag":"包","hat":"帽子","map":"地图","apple":"苹果","black":"黑色","hand":"手","back":"后面","cup":"杯子","bus":"公交车","love":"爱","sun":"太阳","run":"跑","fun":"有趣的","mother":"妈妈","money":"钱","much":"很多","but":"但是","car":"汽车","father":"爸爸","start":"开始","arm":"手臂","park":"公园","dark":"黑暗的","heart":"心","farm":"农场","glass":"玻璃杯","bath":"浴缸","hot":"热的","stop":"停","job":"工作","box":"盒子","shop":"商店","clock":"钟","dog":"狗","lot":"很多","not":"不","coffee":"咖啡","Learn a new word.":"学一个新单词。","law":"法律","walk":"走路","door":"门","ball":"球","call":"打电话","four":"四","talk":"说话","small":"小的","morning":"早上","water":"水","bird":"鸟","work":"工作","learn":"学习","girl":"女孩","first":"第一","shirt":"衬衫","nurse":"护士","word":"单词","turn":"转弯","early":"早的","about":"关于","banana":"香蕉","teacher":"老师","ago":"以前","away":"离开","sofa":"沙发","police":"警察","today":"今天","problem":"问题","doctor":"医生","day":"天","name":"名字","rain":"雨","cake":"蛋糕","game":"游戏","pay":"付钱","train":"火车","table":"桌子","wait":"等","eight":"八","My boy likes to play.":"我儿子喜欢玩。","my":"我的","time":"时间","light":"光","five":"五","fly":"飞","ice":"冰","night":"夜晚","rice":"米饭","buy":"买","nice":"好的；漂亮的","boy":"男孩","coin":"硬币","enjoy":"享受","toy":"玩具","voice":"声音","noise":"噪音","oil":"油","point":"点","join":"加入","choice":"选择","now":"现在","house":"房子","down":"向下","how":"怎样","mouth":"嘴","town":"小镇","cloud":"云","flower":"花","out":"出去","brown":"棕色","Go down to the house.":"下去到那栋房子。","go":"去","home":"家","phone":"电话","know":"知道","cold":"冷的","boat":"小船","road":"路","show":"节目","slow":"慢的","open":"打开","near":"近的","here":"这里","idea":"主意","ear":"耳朵","year":"年","beer":"啤酒","clear":"清楚的","dear":"亲爱的","cheer":"欢呼","hear":"听见","hair":"头发","where":"哪里","care":"关心","air":"空气","chair":"椅子","there":"那里","bear":"熊","fair":"公平的","share":"分享","pair":"一双","tour":"旅游","poor":"贫穷的","cure":"治愈","sure":"确定的","tourist":"游客","jury":"陪审团","pure":"纯的","mature":"成熟的","euro":"欧元","during":"在……期间","pink":"粉色","help":"帮助","happy":"开心的","Put the bag on the bed.":"把包放在床上。","baby":"婴儿","bike":"自行车","club":"俱乐部","top":"顶部","ticket":"票","do":"做","kitchen":"厨房","leg":"腿","life":"生活","face":"脸","off":"关；离开","laugh":"笑","family":"家庭","I think this is fine.":"我觉得这样挺好。","very":"非常","movie":"电影","have":"有","visit":"拜访","river":"河","give":"给","video":"视频","think":"想","three":"三","thank":"感谢","month":"月","thing":"东西","both":"两个都","birthday":"生日","tooth":"牙齿","this":"这个","they":"他们","weather":"天气","with":"和","that":"那个","brother":"兄弟","smooth":"光滑的","city":"城市","class":"班级；课","say":"说","kiss":"亲吻","sister":"姐妹","She sells fish.":"她卖鱼。","zoo":"动物园","easy":"容易的","is":"是","music":"音乐","nose":"鼻子","busy":"忙的","rose":"玫瑰","zero":"零","has":"有","size":"尺寸","she":"她","nation":"国家","wash":"洗","push":"推","ocean":"海洋","short":"短的","measure":"测量","usually":"通常","television":"电视","usual":"平常的","decision":"决定","garage":"车库","vision":"视力","leisure":"闲暇","treasure":"宝藏","Asia":"亚洲","watch":"手表；观看","lunch":"午饭","cheap":"便宜的","church":"教堂","match":"比赛","cheese":"奶酪","picture":"图片","Change the cheap chair.":"换掉那把便宜的椅子。","jam":"果酱","orange":"橙子","juice":"果汁","June":"六月","bridge":"桥","jacket":"夹克","page":"页","large":"大的","gym":"健身房","behind":"在……后面","hello":"你好","who":"谁","summer":"夏天","room":"房间","swim":"游泳","Sing a song in the morning.":"早上唱一首歌。","no":"不","dinner":"晚饭","nine":"九","sing":"唱歌","long":"长的","king":"国王","young":"年轻的","song":"歌","ring":"戒指","English":"英语","finger":"手指","feel":"感觉","little":"小的","Read the red letter.":"读那封红色的信。","right":"右边；对的","sorry":"对不起","write":"写","tomorrow":"明天","we":"我们","window":"窗户","week":"星期","wine":"葡萄酒","quick":"快的","one":"一","sweet":"甜的","you":"你","yellow":"黄色","yogurt":"酸奶","use":"使用","few":"很少","yard":"院子"},"zh":{"妈 mā":"mum","书 shū":"book","飞 fēi":"to fly","天 tiān":"sky; day","喝 hē":"to drink","开 kāi":"to open","吃 chī":"to eat","说 shuō":"to speak","花 huā":"flower","鸡 jī":"chicken","你好 nǐ hǎo":"hello","谢谢 xièxie":"thank you","妈妈 māma":"mum","再见 zàijiàn":"goodbye","我是越南人 wǒ shì Yuènán rén":"I'm Vietnamese","麻 má":"numb","茶 chá":"tea","来 lái":"to come","人 rén":"person","学 xué":"to study","钱 qián":"money","鱼 yú":"fish","白 bái":"white","房 fáng":"house","玩 wán":"to play","马 mǎ":"horse","好 hǎo":"good","我 wǒ":"I, me","你 nǐ":"you","买 mǎi":"to buy","水 shuǐ":"water","小 xiǎo":"small","走 zǒu":"to walk","老 lǎo":"old","想 xiǎng":"to miss; to think","骂 mà":"to scold","是 shì":"to be","去 qù":"to go","不 bù":"not","大 dà":"big","看 kàn":"to look","四 sì":"four","饭 fàn":"rice; meal","叫 jiào":"to call","坐 zuò":"to sit","哥哥 gēge":"older brother","爸爸 bàba":"dad","妹妹 mèimei":"younger sister","东西 dōngxi":"thing, stuff","桌子 zhuōzi":"table","朋友 péngyou":"friend","喜欢 xǐhuan":"to like","衣服 yīfu":"clothes","八 bā":"eight","他 tā":"he","发 fā":"to send","拿 ná":"to hold","打 dǎ":"to hit","爬 pá":"to climb","沙发 shāfā":"sofa","喝水 hē shuǐ":"drink water","女儿 nǚ'ér":"daughter","绿色 lǜsè":"green","我饿了 wǒ è le":"I'm hungry","他是我哥哥 tā shì wǒ gēge":"he's my older brother","波 bō":"wave","佛 fó":"Buddha","破 pò":"torn","摸 mō":"to touch","婆婆 pópo":"grandma; mother-in-law","伯伯 bóbo":"uncle","泼 pō":"to splash","魔 mó":"magic","磨 mó":"to grind","饿 è":"hungry","哥 gē":"older brother","车 chē":"vehicle","热 rè":"hot","课 kè":"lesson","河 hé":"river","渴 kě":"thirsty","歌 gē":"song","乐 lè":"happy","一 yī":"one","米 mǐ":"rice (uncooked)","七 qī":"seven","西 xī":"west","鼻 bí":"nose","习 xí":"to practise","笔 bǐ":"pen","地 dì":"ground","五 wǔ":"five","路 lù":"road","猪 zhū":"pig","哭 kū":"to cry","读 dú":"to read","苦 kǔ":"bitter","树 shù":"tree","母 mǔ":"mother","女 nǚ":"female","雨 yǔ":"rain","绿 lǜ":"green","句 jù":"sentence","剧 jù":"drama","区 qū":"district","许 xǔ":"to allow","居 jū":"to reside","爸 bà":"dad","包 bāo":"bag","北 běi":"north","半 bàn":"half","杯 bēi":"cup","病 bìng":"illness","冰 bīng":"ice","吃饭 chīfàn":"to eat a meal","我不怕 wǒ bú pà":"I'm not afraid","怕 pà":"to fear","跑 pǎo":"to run","皮 pí":"skin","盘 pán":"plate","票 piào":"ticket","胖 pàng":"fat","平 píng":"flat","苹果 píngguǒ":"apple","没 méi":"not have","门 mén":"door","面 miàn":"noodles","猫 māo":"cat","美 měi":"beautiful","名 míng":"name","慢 màn":"slow","风 fēng":"wind","放 fàng":"to put","分 fēn":"minute","父 fù":"father","非常 fēicháng":"very","方 fāng":"square","多 duō":"many","弟 dì":"younger brother","点 diǎn":"o'clock","电 diàn":"electricity","东 dōng":"east","等 děng":"to wait","对 duì":"correct","弟弟 dìdi":"younger brother","太好了 tài hǎo le":"great!","你来了 nǐ lái le":"you're here","老师 lǎoshī":"teacher","南方 nánfāng":"the south","听 tīng":"to listen","太 tài":"too","疼 téng":"painful","头 tóu":"head","糖 táng":"sugar","跳 tiào":"to jump","图 tú":"picture","同 tóng":"same","男 nán":"male","牛 niú":"cow","那 nà":"that","年 nián":"year","难 nán":"difficult","能 néng":"can","你们 nǐmen":"you (plural)","南 nán":"south","六 liù":"six","冷 lěng":"cold","蓝 lán":"blue","两 liǎng":"two","楼 lóu":"building","累 lèi":"tired","高 gāo":"tall","狗 gǒu":"dog","给 gěi":"to give","贵 guì":"expensive","国 guó":"country","工 gōng":"work","关 guān":"to close","刚 gāng":"just now","跟 gēn":"with","可以 kěyǐ":"can, may","很好 hěn hǎo":"very good","喝咖啡 hē kāfēi":"drink coffee","好看 hǎokàn":"good-looking","可 kě":"can","口 kǒu":"mouth","快 kuài":"fast","客 kè":"guest","空 kōng":"empty","火 huǒ":"fire","红 hóng":"red","黑 hēi":"black","后 hòu":"after","还 hái":"still","画 huà":"painting","家 jiā":"home","九 jiǔ":"nine","几 jǐ":"how many","今天 jīntiān":"today","见 jiàn":"to see","姐 jiě":"older sister","近 jìn":"near","酒 jiǔ":"alcohol","机 jī":"machine","去哪儿 qù nǎr":"where are you going?","加油 jiāyóu":"come on!","多少钱 duōshao qián":"how much?","请 qǐng":"please","去年 qùnián":"last year","骑 qí":"to ride","起 qǐ":"to get up","千 qiān":"thousand","汽车 qìchē":"car","球 qiú":"ball","谢 xiè":"to thank","写 xiě":"to write","休息 xiūxi":"to rest","新 xīn":"new","洗 xǐ":"to wash","笑 xiào":"to laugh","中 zhōng":"middle","这 zhè":"this","找 zhǎo":"to look for","中国 Zhōngguó":"China","住 zhù":"to live","知道 zhīdào":"to know","站 zhàn":"station","纸 zhǐ":"paper","日本人 Rìběn rén":"Japanese person","这是什么 zhè shì shénme":"what is this?","出 chū":"to go out","穿 chuān":"to wear","长 cháng":"long","唱 chàng":"to sing","床 chuáng":"bed","城 chéng":"city","超市 chāoshì":"supermarket","手 shǒu":"hand","山 shān":"mountain","时 shí":"time","上 shàng":"up","少 shǎo":"few","身体 shēntǐ":"body","日 rì":"day; sun","肉 ròu":"meat","认识 rènshi":"to know (a person)","让 ràng":"to let","容易 róngyì":"easy","如果 rúguǒ":"if","然后 ránhòu":"then","入 rù":"to enter","在 zài":"at","字 zì":"character","做 zuò":"to do","最 zuì":"most","早 zǎo":"early","再 zài":"again","嘴 zuǐ":"mouth","昨天 zuótiān":"yesterday","早上好 zǎoshang hǎo":"good morning","菜单 càidān":"menu","名字 míngzi":"name","四川 Sìchuān":"Sichuan","菜 cài":"dish","次 cì":"time (occurrence)","草 cǎo":"grass","错 cuò":"wrong","从 cóng":"from","才 cái":"only then","擦 cā":"to wipe","层 céng":"floor, storey","存 cún":"to deposit","词 cí":"word","三 sān":"three","岁 suì":"years old","送 sòng":"to give (a gift)","酸 suān":"sour","色 sè":"colour","伞 sǎn":"umbrella","散步 sànbù":"to take a walk","算 suàn":"to calculate","思 sī":"to think","爱 ài":"love","海 hǎi":"sea","带 dài":"to bring","我爱你 wǒ ài nǐ":"I love you","给我 gěi wǒ":"give me","小猫 xiǎomāo":"kitten","走路 zǒulù":"to walk","很高兴 hěn gāoxìng":"very happy","内 nèi":"inside","被 bèi":"by (passive)","到 dào":"to arrive","周 zhōu":"week","收 shōu":"to receive","安 ān":"peaceful","晚上 wǎnshang":"evening","门口 ménkǒu":"doorway","很忙 hěn máng":"very busy","很 hěn":"very","本 běn":"measure word for books","真 zhēn":"really","认 rèn":"to recognise","身 shēn":"body","笨 bèn":"stupid","忙 máng":"busy","汤 tāng":"soup","旁边 pángbiān":"next to","帮 bāng":"to help","灯 dēng":"lamp","生 shēng":"to be born","梦 mèng":"dream","空 kòng":"free time","懂 dǒng":"to understand","龙 lóng":"dragon","冬 dōng":"winter","下 xià":"down","假 jià":"holiday","夏 xià":"summer","牙 yá":"tooth","鸭 yā":"duck","加 jiā":"to add","虾 xiā":"shrimp","价 jià":"price","俩 liǎ":"the two of","姐姐 jiějie":"older sister","想你 xiǎng nǐ":"miss you","听音乐 tīng yīnyuè":"listen to music","有名 yǒumíng":"famous","前面 qiánmiàn":"in front","也 yě":"also","爷爷 yéye":"grandpa","鞋 xié":"shoe","街 jiē":"street","节 jié":"festival","别 bié":"don't","铁 tiě":"iron","桥 qiáo":"bridge","要 yào":"to want","鸟 niǎo":"bird","条 tiáo":"measure word for long things","教 jiāo":"to teach","表 biǎo":"watch","有 yǒu":"to have","留 liú":"to stay","秋 qiū":"autumn","修 xiū":"to repair","牛奶 niúnǎi":"milk","边 biān":"side","先 xiān":"first","便宜 piányi":"cheap","电视 diànshì":"TV","您 nín":"you (polite)","心 xīn":"heart","今 jīn":"now, today","音乐 yīnyuè":"music","金 jīn":"gold","林 lín":"forest","信 xìn":"letter","进 jìn":"to enter","讲 jiǎng":"to explain","样 yàng":"kind, way","墙 qiáng":"wall","香 xiāng":"fragrant","江 jiāng":"river","量 liàng":"amount","亮 liàng":"bright","箱 xiāng":"box","英语 Yīngyǔ":"English","姓 xìng":"surname","星 xīng":"star","停 tíng":"to stop","明天 míngtiān":"tomorrow","零 líng":"zero","用 yòng":"to use","熊 xióng":"bear","穷 qióng":"poor","兄弟 xiōngdì":"brothers","运动 yùndòng":"sport","游泳 yóuyǒng":"to swim","胸 xiōng":"chest","雄 xióng":"male; mighty","拥抱 yōngbào":"to hug","永远 yǒngyuǎn":"forever","话 huà":"words","瓜 guā":"melon","夸 kuā":"to praise","刷 shuā":"to brush","挂 guà":"to hang","抓 zhuā":"to grab","耍 shuǎ":"to play around","娃娃 wáwa":"doll","说话 shuōhuà":"to talk","快乐 kuàilè":"happy","学习 xuéxí":"to study","很远 hěn yuǎn":"very far","过 guò":"to pass","果 guǒ":"fruit","外 wài":"outside","块 kuài":"yuan (spoken)","帅 shuài":"handsome","怪 guài":"strange","筷子 kuàizi":"chopsticks","坏 huài":"broken","摔 shuāi":"to fall","歪 wāi":"crooked","乖 guāi":"well-behaved","会 huì":"can (know how)","对不起 duìbuqǐ":"sorry","回 huí":"to return","腿 tuǐ":"leg","位 wèi":"measure word for people","晚 wǎn":"late","换 huàn":"to change","短 duǎn":"short","饭馆 fànguǎn":"restaurant","船 chuán":"boat","软 ruǎn":"soft","春 chūn":"spring","问 wèn":"to ask","文 wén":"writing","困 kùn":"sleepy","准 zhǔn":"accurate","顺 shùn":"smooth","村 cūn":"village","孙子 sūnzi":"grandson","轮 lún":"wheel","论 lùn":"to discuss","黄 huáng":"yellow","光 guāng":"light","王 wáng":"king","网 wǎng":"net; internet","双 shuāng":"pair","窗 chuāng":"window","广 guǎng":"wide","忘 wàng":"to forget","黄瓜 huángguā":"cucumber","月 yuè":"month; moon","雪 xuě":"snow","觉得 juéde":"to feel, think","缺 quē":"to lack","约 yuē":"to arrange to meet","越 yuè":"the more","确 què":"certain","略 lüè":"brief","远 yuǎn":"far","选 xuǎn":"to choose","元 yuán":"yuan","圆 yuán":"round","全 quán":"whole","愿意 yuànyì":"willing","劝 quàn":"to persuade","院 yuàn":"courtyard","卷 juǎn":"to roll","原因 yuányīn":"reason","云 yún":"cloud","裙 qún":"skirt","军 jūn":"army","裙子 qúnzi":"skirt","晕 yūn":"dizzy","群 qún":"group","训练 xùnliàn":"training","均 jūn":"equal","寻 xún":"to search"}};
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

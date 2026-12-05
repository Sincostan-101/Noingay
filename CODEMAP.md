# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 351 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/avatar.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (83), `esc` (62), `ui` (54), `saveStore` (24), `render` (23), `ICON_PLAY` (16), `vtState` (15), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :990, `vocabOf` :991, `lvTag` :998, `LANG_INFO` :1005, `STEP_NAMES` :1009

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1012, `loadStore` :1013, `saveStore` :1014, `store` :1015, `applyTheme` :1018, `ICON_PLAY` :2159, `ICON_STOP` :2160, `ICON_MOON` :2161, `ICON_SUN` :2162, `ICON_CHEV` :2163, `ICON_TOMATO` :2164, `ICON_MUSIC` :2165, `ICON_MIC` :2166

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1027, `Chime` :1032, `POMO_MODES` :1078, `POMO_PRESETS` :1080, `POMO_LIMITS` :1086, `pomoMin` :1087, `todayStr` :1088, `Pomo` :1093, `pomoTip` :3155, `pomoSndHtml` :3165, `pomoHtml` :3180

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1155, `ALBUMS` :1156, `TRACKS` :1162, `RATES` :1182, `SOUNDS` :1184, `Sound` :1196, `Player` :1267, `fmtTime` :1337, `Viz` :1339, `vizHtml` :3082, `musicHtml` :3111

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1362, `muteForMic` :1363, `prog` :1364, `pprog` :1366, `TTS` :1369, `IPA_DICT` :1408, `REC_BASE` :1413, `REC` :1415, `REC_SEQ` :1416, `recUrl` :1417, `PH_STOP` :1420, `PH_VOW` :1421, `PhonAudio` :1422, `PY_INIT` :1487, `PY_FIN` :1488, `pyBase` :1489, `pyIsSyl` :1490, `pySplitWord` :1495, `PY_CACHE` :1510, `pyAlign` :1511, `ipaOf` :1535, `phonOn` :1543, `phonText` :1545, `phonPick` :1567, `phonWord` :1583

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1594, `Rec` :1595

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1744, `tokensEn` :1752, `isHan` :1753, `tokensZh` :1754, `stripTones` :1755, `lettersPy` :1756, `lcsInfo` :1757, `scoreOne` :1770, `evaluate` :1776, `PA_EN` :1813, `PA_EN_PAIR` :1853, `PA_ZH_INIT` :1874, `PA_ZH_FIN` :1886, `PA_TONE` :1894, `paLesson` :1898, `paAlign` :1900, `paG2P` :1914, `paPh` :1924, `paWordSim` :1925, `analyzeEn` :1932, `paPy` :1959, `PA_ZHMAP` :1967, `paZhMap` :1968, `analyzeZh` :1977, `paHtml` :2000, `missWords` :2009, `speakTip` :2017, `diffHtml` :2035, `grade` :2055, `gradeText` :2056

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2059, `lessonsOf` :2070, `groupOf` :2071, `curLesson` :2072, `curPron` :2073, `curLang` :2074, `pStepDone` :2078, `esc` :2086, `PASS` :2090, `lesReady` :2092, `pronReady` :2093, `lesDone` :2094, `pronDone` :2095, `LES_STEPS` :2099, `PRON_STEPS` :2099, `stepReady` :2100, `stepConf` :2105, `lesPct` :2106, `progBar` :2112, `confStepBtns` :2117, `finishBtn` :2123, `lesList` :2130, `pronList` :2131, `lesStarted` :2132, `pronStarted` :2133, `lesOpen` :2135, `pronOpen` :2136, `stepOpen` :2137, `pStepOpen` :2138, `findLes` :2139, `findPron` :2140, `toast` :2141, `lockStepBtns` :2147, `stepDone` :2150

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2173, `I18N_SECS` :2179, `I18N` :2180

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Giọng đọc & phiên âm IPA/pinyin (3), Từ vựng theo chủ đề (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2228, `NB` :2299, `saveMenu` :2313, `nbSaveTo` :2322, `dictCard` :2327, `WordPop` :2347, `NBT` :2441, `nbState` :2449, `nbWords` :2450, `nbPron` :2454, `renderNotebook` :2455, `nbStart` :2517, `renderNbStudy` :2537, `nbLookup` :2569, `nbAct` :2580

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2666, `newsUi` :2667, `newsAll` :2668, `newsTokens` :2669, `renderNews` :2677, `renderNewsArticle` :2702, `renderNewsPaste` :2724, `newsAct` :2736

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2773, `Hist` :2778, `histLabelDay` :2789, `renderHistory` :2793, `histAct` :2823

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2844, `routeVal` :2877, `routeUnitLessons` :2878, `routeNews` :2883, `routeStep` :2885, `routeHtml` :2895, `routeAct` :2917

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Đọc báo song ngữ (3), Lịch sử học (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Giao diện điện thoại & cài ứng dụng (2), Phát âm & khẩu hình (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2933, `menuClear` :2936, `placeBack` :2947, `gateFix` :2971, `histTrack` :2977, `render` :2990, `SECTIONS` :3029, `secName` :3043, `header` :3044, `LANGS` :3061, `ICON_SEARCH` :3068, `searchChip` :3069, `homePlanChip` :3076, `REPEAT_NAMES` :3087, `ICON_GEAR` :3089, `SETG_ITEMS` :3090, `setgHtml` :3097, `fitMenu` :3214, `sidebar` :3216, `Route` :5181

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Dữ liệu bài học (5), Lưu trữ & tiện ích chung (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Gợi ý lộ trình (1), Hiệu ứng lá rơi (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3224, `renderHome` :3230, `WORK_SOON` :3255, `renderWorkHome` :3256, `HOME_QUOTES` :4663, `greeting` :4672, `renderLanding` :4673, `SECTION_DESC` :4703, `_I` :4704, `SECTION_ICONS` :4705

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3279, `renderPronHome` :3285, `renderPron` :3312, `exBtn` :3338, `renderPronListen` :3345, `MV_REST` :3360, `MV_SHAPES` :3361, `mvSeq` :3426, `mvTimeline` :3455, `mvEase` :3461, `mvAt` :3462, `lnTongue` :3475, `lnFocus` :3477, `mvSideLine` :3487, `lnMark` :3530, `mvSideLens` :3536, `mvLipsReal` :3544, `mvLipsInk` :3588, `MV_TONES` :3619, `mvTone` :3620, `MV` :3627, `mvKeyFrame` :3628, `mvLesson` :3629, `mvRenderCard` :3630, `mvDraw` :3649, `mvPlay` :3661, `renderPronTips` :3682, `shuffle` :3692, `pqStart` :3693, `renderPronQuiz` :3698, `renderPronSpeak` :3738, `micStatus` :3758

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3764, `lineHtml` :3795, `renderListen` :3807, `speakBlock` :3816, `renderPhrases` :3844, `renderRole` :3863, `renderNotes` :3913, `renderVocab` :3919, `playVocabFrom` :3929, `renderMicStates` :4323, `voicePicker` :4324, `itemByKey` :4333, `sayKey` :4358, `playAllFrom` :4371, `handleResult` :4379, `rpAdvance` :4410

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3941, `VT_PART` :3956, `vtState` :3957, `vtToday` :3963, `vtWeek` :3964, `vtKey` :3965, `vtStreak` :3966, `vtLevel` :3972, `vtAddXP` :3973, `vtLearned` :3977, `vtTopicDone` :3978, `VT_BADGES` :3979, `vtBadges` :3989, `vtItems` :3990, `vtStats` :3991, `renderVT` :4000, `renderVTTopic` :4021, `vtOrder` :4070, `vtQuizMake` :4071, `renderVTRank` :4080, `BOARD_CFG` :4100, `Board` :4101, `vtAct` :4130, `renderVocabSection` :4313

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (13), Từ vựng theo chủ đề (9), Lưu trữ & tiện ích chung (8), Trang chủ (5), Khung trang & điều hướng (3), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `Avatar` features/avatar.js:8, `ACH_SECS` :4161, `ACH_LANG` :4171, `ACH_LIST` :4172, `achProg` :4189, `achState` :4190, `ACH` :4191, `achCheck` :4193, `achShowNext` :4207, `achSmallIcon` :4233, `achBigIcon` :4244, `profInitial` :4270, `renderProfile` :4271, `renderAchieve` :4292

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4619, `SEARCH_IDX` :4620, `buildSearch` :4621, `searchLessons` :4641, `searchHtml` :4654

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4721, `WD` :4722, `WD_S` :4723, `pad2` :4725, `ymd` :4726, `hhmm` :4727, `pd` :4728, `addDays` :4729, `wdIdx` :4730, `planItems` :4731, `planColor` :4732, `niceDate` :4733, `dayItems` :4734, `chip` :4738, `WEEK_HH` :4742, `renderPlan` :4743, `PRI` :4797, `priOf` :4798, `taskColor` :4799, `taskBadge` :4800, `dayTasks` :4805, `planDayPanel` :4813, `planForm` :4849, `planReadForm` :4867, `Plan` :4873, `pd2m` :4960, `m2hh` :4961, `showToast` :4963, `DRAG_ID` :4968, `PK_CAL` :4976, `PK_CLOCK` :4977, `pkLabel` :4978, `pickerHtml` :4982, `Picker` :4986, `enhanceSelects` :5110

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5123, `LEAF_COLORS` :5124, `Leaves` :5125, `leafBurst` :5157

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

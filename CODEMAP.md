# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 358 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/prof-edit.js, features/privacy.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (86), `esc` (63), `ui` (57), `saveStore` (26), `render` (26), `vtState` (16), `ICON_PLAY` (16), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :1000, `vocabOf` :1001, `lvTag` :1008, `LANG_INFO` :1015, `STEP_NAMES` :1019

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1022, `loadStore` :1023, `saveStore` :1024, `store` :1025, `applyTheme` :1028, `ICON_PLAY` :2169, `ICON_STOP` :2170, `ICON_MOON` :2171, `ICON_SUN` :2172, `ICON_CHEV` :2173, `ICON_TOMATO` :2174, `ICON_MUSIC` :2175, `ICON_MIC` :2176

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1037, `Chime` :1042, `POMO_MODES` :1088, `POMO_PRESETS` :1090, `POMO_LIMITS` :1096, `pomoMin` :1097, `todayStr` :1098, `Pomo` :1103, `pomoTip` :3167, `pomoSndHtml` :3177, `pomoHtml` :3192

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1165, `ALBUMS` :1166, `TRACKS` :1172, `RATES` :1192, `SOUNDS` :1194, `Sound` :1206, `Player` :1277, `fmtTime` :1347, `Viz` :1349, `vizHtml` :3094, `musicHtml` :3123

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1372, `muteForMic` :1373, `prog` :1374, `pprog` :1376, `TTS` :1379, `IPA_DICT` :1418, `REC_BASE` :1423, `REC` :1425, `REC_SEQ` :1426, `recUrl` :1427, `PH_STOP` :1430, `PH_VOW` :1431, `PhonAudio` :1432, `PY_INIT` :1497, `PY_FIN` :1498, `pyBase` :1499, `pyIsSyl` :1500, `pySplitWord` :1505, `PY_CACHE` :1520, `pyAlign` :1521, `ipaOf` :1545, `phonOn` :1553, `phonText` :1555, `phonPick` :1577, `phonWord` :1593

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1604, `Rec` :1605

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1754, `tokensEn` :1762, `isHan` :1763, `tokensZh` :1764, `stripTones` :1765, `lettersPy` :1766, `lcsInfo` :1767, `scoreOne` :1780, `evaluate` :1786, `PA_EN` :1823, `PA_EN_PAIR` :1863, `PA_ZH_INIT` :1884, `PA_ZH_FIN` :1896, `PA_TONE` :1904, `paLesson` :1908, `paAlign` :1910, `paG2P` :1924, `paPh` :1934, `paWordSim` :1935, `analyzeEn` :1942, `paPy` :1969, `PA_ZHMAP` :1977, `paZhMap` :1978, `analyzeZh` :1987, `paHtml` :2010, `missWords` :2019, `speakTip` :2027, `diffHtml` :2045, `grade` :2065, `gradeText` :2066

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2069, `lessonsOf` :2080, `groupOf` :2081, `curLesson` :2082, `curPron` :2083, `curLang` :2084, `pStepDone` :2088, `esc` :2096, `PASS` :2100, `lesReady` :2102, `pronReady` :2103, `lesDone` :2104, `pronDone` :2105, `LES_STEPS` :2109, `PRON_STEPS` :2109, `stepReady` :2110, `stepConf` :2115, `lesPct` :2116, `progBar` :2122, `confStepBtns` :2127, `finishBtn` :2133, `lesList` :2140, `pronList` :2141, `lesStarted` :2142, `pronStarted` :2143, `lesOpen` :2145, `pronOpen` :2146, `stepOpen` :2147, `pStepOpen` :2148, `findLes` :2149, `findPron` :2150, `toast` :2151, `lockStepBtns` :2157, `stepDone` :2160

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2183, `I18N_SECS` :2189, `I18N` :2190

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Giọng đọc & phiên âm IPA/pinyin (3), Từ vựng theo chủ đề (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2238, `NB` :2309, `saveMenu` :2323, `nbSaveTo` :2332, `dictCard` :2337, `WordPop` :2357, `NBT` :2451, `nbState` :2459, `nbWords` :2460, `nbPron` :2464, `renderNotebook` :2465, `nbStart` :2527, `renderNbStudy` :2547, `nbLookup` :2579, `nbAct` :2590

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Lịch & kế hoạch (2), Tra từ & sổ từ vựng (2), Phát âm & khẩu hình (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2676, `newsUi` :2677, `newsAll` :2678, `newsTokens` :2679, `renderNews` :2687, `renderNewsArticle` :2712, `renderNewsPaste` :2734, `newsAct` :2746

## Lịch sử học  `[hist]`
- Ở: features/privacy.js, index.html · Nếu tách: `features/history.js`
- Gọi sang: Lưu trữ & tiện ích chung (7), Tiến độ bài học (5), Khung trang & điều hướng (5), Lịch & kế hoạch (5)
- Khai báo: `Privacy` features/privacy.js:8, `HIST_KINDS` :2783, `Hist` :2788, `histLabelDay` :2799, `renderHistory` :2803, `histAct` :2833

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2854, `routeVal` :2887, `routeUnitLessons` :2888, `routeNews` :2893, `routeStep` :2895, `routeHtml` :2905, `routeAct` :2927

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch sử học (5), Lịch & kế hoạch (5), Dữ liệu bài học (4), Đọc báo song ngữ (3), Từ vựng theo chủ đề (3), Nhạc lofi & âm thanh (3), Thành tựu & hồ sơ (3), Phát âm & khẩu hình (2), Giao diện điện thoại & cài ứng dụng (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2943, `menuClear` :2946, `placeBack` :2957, `gateFix` :2981, `histTrack` :2987, `render` :3000, `SECTIONS` :3040, `secName` :3055, `header` :3056, `LANGS` :3073, `ICON_SEARCH` :3080, `searchChip` :3081, `homePlanChip` :3088, `REPEAT_NAMES` :3099, `ICON_GEAR` :3101, `SETG_ITEMS` :3102, `setgHtml` :3109, `fitMenu` :3226, `sidebar` :3228, `Route` :5198

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Lịch sử học (1), Từ vựng theo chủ đề (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3236, `renderHome` :3242, `WORK_SOON` :3267, `renderWorkHome` :3268, `HOME_QUOTES` :4679, `greeting` :4688, `renderLanding` :4689, `SECTION_DESC` :4719, `_I` :4720, `SECTION_ICONS` :4721

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3291, `renderPronHome` :3297, `renderPron` :3324, `exBtn` :3350, `renderPronListen` :3357, `MV_REST` :3372, `MV_SHAPES` :3373, `mvSeq` :3438, `mvTimeline` :3467, `mvEase` :3473, `mvAt` :3474, `lnTongue` :3487, `lnFocus` :3489, `mvSideLine` :3499, `lnMark` :3542, `mvSideLens` :3548, `mvLipsReal` :3556, `mvLipsInk` :3600, `MV_TONES` :3631, `mvTone` :3632, `MV` :3639, `mvKeyFrame` :3640, `mvLesson` :3641, `mvRenderCard` :3642, `mvDraw` :3661, `mvPlay` :3673, `renderPronTips` :3694, `shuffle` :3704, `pqStart` :3705, `renderPronQuiz` :3710, `renderPronSpeak` :3750, `micStatus` :3770

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3776, `lineHtml` :3807, `renderListen` :3819, `speakBlock` :3828, `renderPhrases` :3856, `renderRole` :3875, `renderNotes` :3925, `renderVocab` :3931, `playVocabFrom` :3941, `renderMicStates` :4339, `voicePicker` :4340, `itemByKey` :4349, `sayKey` :4374, `playAllFrom` :4387, `handleResult` :4395, `rpAdvance` :4426

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Giọng đọc & phiên âm IPA/pinyin (2), Bài hội thoại (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3953, `VT_PART` :3968, `vtState` :3969, `vtToday` :3975, `vtWeek` :3976, `vtKey` :3977, `vtStreak` :3978, `vtLevel` :3984, `vtAddXP` :3985, `vtLearned` :3989, `vtTopicDone` :3990, `VT_BADGES` :3991, `vtBadges` :4001, `vtItems` :4002, `vtStats` :4003, `renderVT` :4012, `renderVTTopic` :4033, `vtOrder` :4082, `vtQuizMake` :4083, `renderVTRank` :4092, `BOARD_CFG` :4112, `Board` :4113, `vtAct` :4142, `renderVocabSection` :4329

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, features/prof-edit.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (18), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (10), Trang chủ (5), Khung trang & điều hướng (5), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ProfEdit` features/prof-edit.js:5, `ACH_SECS` :4173, `ACH_LANG` :4183, `ACH_LIST` :4184, `achProg` :4201, `achState` :4202, `ACH` :4203, `achCheck` :4205, `achShowNext` :4219, `achSmallIcon` :4245, `achBigIcon` :4256, `profInitial` :4282, `renderProfile` :4283, `renderAchieve` :4308

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4635, `SEARCH_IDX` :4636, `buildSearch` :4637, `searchLessons` :4657, `searchHtml` :4670

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4738, `WD` :4739, `WD_S` :4740, `pad2` :4742, `ymd` :4743, `hhmm` :4744, `pd` :4745, `addDays` :4746, `wdIdx` :4747, `planItems` :4748, `planColor` :4749, `niceDate` :4750, `dayItems` :4751, `chip` :4755, `WEEK_HH` :4759, `renderPlan` :4760, `PRI` :4814, `priOf` :4815, `taskColor` :4816, `taskBadge` :4817, `dayTasks` :4822, `planDayPanel` :4830, `planForm` :4866, `planReadForm` :4884, `Plan` :4890, `pd2m` :4977, `m2hh` :4978, `showToast` :4980, `DRAG_ID` :4985, `PK_CAL` :4993, `PK_CLOCK` :4994, `pkLabel` :4995, `pickerHtml` :4999, `Picker` :5003, `enhanceSelects` :5127

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5140, `LEAF_COLORS` :5141, `Leaves` :5142, `leafBurst` :5174

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

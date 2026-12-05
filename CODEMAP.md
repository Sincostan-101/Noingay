# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 356 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (85), `esc` (62), `ui` (55), `saveStore` (25), `render` (24), `ICON_PLAY` (16), `vtState` (15), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :997, `vocabOf` :998, `lvTag` :1005, `LANG_INFO` :1012, `STEP_NAMES` :1016

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1019, `loadStore` :1020, `saveStore` :1021, `store` :1022, `applyTheme` :1025, `ICON_PLAY` :2166, `ICON_STOP` :2167, `ICON_MOON` :2168, `ICON_SUN` :2169, `ICON_CHEV` :2170, `ICON_TOMATO` :2171, `ICON_MUSIC` :2172, `ICON_MIC` :2173

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1034, `Chime` :1039, `POMO_MODES` :1085, `POMO_PRESETS` :1087, `POMO_LIMITS` :1093, `pomoMin` :1094, `todayStr` :1095, `Pomo` :1100, `pomoTip` :3162, `pomoSndHtml` :3172, `pomoHtml` :3187

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1162, `ALBUMS` :1163, `TRACKS` :1169, `RATES` :1189, `SOUNDS` :1191, `Sound` :1203, `Player` :1274, `fmtTime` :1344, `Viz` :1346, `vizHtml` :3089, `musicHtml` :3118

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1369, `muteForMic` :1370, `prog` :1371, `pprog` :1373, `TTS` :1376, `IPA_DICT` :1415, `REC_BASE` :1420, `REC` :1422, `REC_SEQ` :1423, `recUrl` :1424, `PH_STOP` :1427, `PH_VOW` :1428, `PhonAudio` :1429, `PY_INIT` :1494, `PY_FIN` :1495, `pyBase` :1496, `pyIsSyl` :1497, `pySplitWord` :1502, `PY_CACHE` :1517, `pyAlign` :1518, `ipaOf` :1542, `phonOn` :1550, `phonText` :1552, `phonPick` :1574, `phonWord` :1590

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1601, `Rec` :1602

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1751, `tokensEn` :1759, `isHan` :1760, `tokensZh` :1761, `stripTones` :1762, `lettersPy` :1763, `lcsInfo` :1764, `scoreOne` :1777, `evaluate` :1783, `PA_EN` :1820, `PA_EN_PAIR` :1860, `PA_ZH_INIT` :1881, `PA_ZH_FIN` :1893, `PA_TONE` :1901, `paLesson` :1905, `paAlign` :1907, `paG2P` :1921, `paPh` :1931, `paWordSim` :1932, `analyzeEn` :1939, `paPy` :1966, `PA_ZHMAP` :1974, `paZhMap` :1975, `analyzeZh` :1984, `paHtml` :2007, `missWords` :2016, `speakTip` :2024, `diffHtml` :2042, `grade` :2062, `gradeText` :2063

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2066, `lessonsOf` :2077, `groupOf` :2078, `curLesson` :2079, `curPron` :2080, `curLang` :2081, `pStepDone` :2085, `esc` :2093, `PASS` :2097, `lesReady` :2099, `pronReady` :2100, `lesDone` :2101, `pronDone` :2102, `LES_STEPS` :2106, `PRON_STEPS` :2106, `stepReady` :2107, `stepConf` :2112, `lesPct` :2113, `progBar` :2119, `confStepBtns` :2124, `finishBtn` :2130, `lesList` :2137, `pronList` :2138, `lesStarted` :2139, `pronStarted` :2140, `lesOpen` :2142, `pronOpen` :2143, `stepOpen` :2144, `pStepOpen` :2145, `findLes` :2146, `findPron` :2147, `toast` :2148, `lockStepBtns` :2154, `stepDone` :2157

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2180, `I18N_SECS` :2186, `I18N` :2187

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Giọng đọc & phiên âm IPA/pinyin (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2235, `NB` :2306, `saveMenu` :2320, `nbSaveTo` :2329, `dictCard` :2334, `WordPop` :2354, `NBT` :2448, `nbState` :2456, `nbWords` :2457, `nbPron` :2461, `renderNotebook` :2462, `nbStart` :2524, `renderNbStudy` :2544, `nbLookup` :2576, `nbAct` :2587

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Lịch & kế hoạch (2), Tra từ & sổ từ vựng (2), Phát âm & khẩu hình (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1), Lịch sử học (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2673, `newsUi` :2674, `newsAll` :2675, `newsTokens` :2676, `renderNews` :2684, `renderNewsArticle` :2709, `renderNewsPaste` :2731, `newsAct` :2743

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2780, `Hist` :2785, `histLabelDay` :2796, `renderHistory` :2800, `histAct` :2830

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2851, `routeVal` :2884, `routeUnitLessons` :2885, `routeNews` :2890, `routeStep` :2892, `routeHtml` :2902, `routeAct` :2924

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Lịch sử học (3), Đọc báo song ngữ (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Phát âm & khẩu hình (2), Giao diện điện thoại & cài ứng dụng (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2940, `menuClear` :2943, `placeBack` :2954, `gateFix` :2978, `histTrack` :2984, `render` :2997, `SECTIONS` :3036, `secName` :3050, `header` :3051, `LANGS` :3068, `ICON_SEARCH` :3075, `searchChip` :3076, `homePlanChip` :3083, `REPEAT_NAMES` :3094, `ICON_GEAR` :3096, `SETG_ITEMS` :3097, `setgHtml` :3104, `fitMenu` :3221, `sidebar` :3223, `Route` :5197

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Gợi ý lộ trình (1), Hiệu ứng lá rơi (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3231, `renderHome` :3237, `WORK_SOON` :3262, `renderWorkHome` :3263, `HOME_QUOTES` :4679, `greeting` :4688, `renderLanding` :4689, `SECTION_DESC` :4719, `_I` :4720, `SECTION_ICONS` :4721

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3286, `renderPronHome` :3292, `renderPron` :3319, `exBtn` :3345, `renderPronListen` :3352, `MV_REST` :3367, `MV_SHAPES` :3368, `mvSeq` :3433, `mvTimeline` :3462, `mvEase` :3468, `mvAt` :3469, `lnTongue` :3482, `lnFocus` :3484, `mvSideLine` :3494, `lnMark` :3537, `mvSideLens` :3543, `mvLipsReal` :3551, `mvLipsInk` :3595, `MV_TONES` :3626, `mvTone` :3627, `MV` :3634, `mvKeyFrame` :3635, `mvLesson` :3636, `mvRenderCard` :3637, `mvDraw` :3656, `mvPlay` :3668, `renderPronTips` :3689, `shuffle` :3699, `pqStart` :3700, `renderPronQuiz` :3705, `renderPronSpeak` :3745, `micStatus` :3765

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3771, `lineHtml` :3802, `renderListen` :3814, `speakBlock` :3823, `renderPhrases` :3851, `renderRole` :3870, `renderNotes` :3920, `renderVocab` :3926, `playVocabFrom` :3936, `renderMicStates` :4339, `voicePicker` :4340, `itemByKey` :4349, `sayKey` :4374, `playAllFrom` :4387, `handleResult` :4395, `rpAdvance` :4426

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3948, `VT_PART` :3963, `vtState` :3964, `vtToday` :3970, `vtWeek` :3971, `vtKey` :3972, `vtStreak` :3973, `vtLevel` :3979, `vtAddXP` :3980, `vtLearned` :3984, `vtTopicDone` :3985, `VT_BADGES` :3986, `vtBadges` :3996, `vtItems` :3997, `vtStats` :3998, `renderVT` :4007, `renderVTTopic` :4028, `vtOrder` :4077, `vtQuizMake` :4078, `renderVTRank` :4087, `BOARD_CFG` :4107, `Board` :4108, `vtAct` :4137, `renderVocabSection` :4329

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (16), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (9), Trang chủ (5), Khung trang & điều hướng (4), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ACH_SECS` :4168, `ACH_LANG` :4178, `ACH_LIST` :4179, `achProg` :4196, `achState` :4197, `ACH` :4198, `achCheck` :4200, `achShowNext` :4214, `achSmallIcon` :4240, `achBigIcon` :4251, `profInitial` :4277, `renderProfile` :4278, `renderAchieve` :4308

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4635, `SEARCH_IDX` :4636, `buildSearch` :4637, `searchLessons` :4657, `searchHtml` :4670

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4737, `WD` :4738, `WD_S` :4739, `pad2` :4741, `ymd` :4742, `hhmm` :4743, `pd` :4744, `addDays` :4745, `wdIdx` :4746, `planItems` :4747, `planColor` :4748, `niceDate` :4749, `dayItems` :4750, `chip` :4754, `WEEK_HH` :4758, `renderPlan` :4759, `PRI` :4813, `priOf` :4814, `taskColor` :4815, `taskBadge` :4816, `dayTasks` :4821, `planDayPanel` :4829, `planForm` :4865, `planReadForm` :4883, `Plan` :4889, `pd2m` :4976, `m2hh` :4977, `showToast` :4979, `DRAG_ID` :4984, `PK_CAL` :4992, `PK_CLOCK` :4993, `pkLabel` :4994, `pickerHtml` :4998, `Picker` :5002, `enhanceSelects` :5126

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5139, `LEAF_COLORS` :5140, `Leaves` :5141, `leafBurst` :5173

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Dữ liệu bài học (2), Lưu trữ & tiện ích chung (2)
- Khai báo: `Mobile` mobile/mobile.js:9

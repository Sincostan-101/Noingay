# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 354 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (84), `esc` (62), `ui` (55), `saveStore` (25), `render` (24), `ICON_PLAY` (16), `vtState` (15), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :994, `vocabOf` :995, `lvTag` :1002, `LANG_INFO` :1009, `STEP_NAMES` :1013

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1016, `loadStore` :1017, `saveStore` :1018, `store` :1019, `applyTheme` :1022, `ICON_PLAY` :2163, `ICON_STOP` :2164, `ICON_MOON` :2165, `ICON_SUN` :2166, `ICON_CHEV` :2167, `ICON_TOMATO` :2168, `ICON_MUSIC` :2169, `ICON_MIC` :2170

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1031, `Chime` :1036, `POMO_MODES` :1082, `POMO_PRESETS` :1084, `POMO_LIMITS` :1090, `pomoMin` :1091, `todayStr` :1092, `Pomo` :1097, `pomoTip` :3159, `pomoSndHtml` :3169, `pomoHtml` :3184

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1159, `ALBUMS` :1160, `TRACKS` :1166, `RATES` :1186, `SOUNDS` :1188, `Sound` :1200, `Player` :1271, `fmtTime` :1341, `Viz` :1343, `vizHtml` :3086, `musicHtml` :3115

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1366, `muteForMic` :1367, `prog` :1368, `pprog` :1370, `TTS` :1373, `IPA_DICT` :1412, `REC_BASE` :1417, `REC` :1419, `REC_SEQ` :1420, `recUrl` :1421, `PH_STOP` :1424, `PH_VOW` :1425, `PhonAudio` :1426, `PY_INIT` :1491, `PY_FIN` :1492, `pyBase` :1493, `pyIsSyl` :1494, `pySplitWord` :1499, `PY_CACHE` :1514, `pyAlign` :1515, `ipaOf` :1539, `phonOn` :1547, `phonText` :1549, `phonPick` :1571, `phonWord` :1587

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Bài hội thoại (1), Dữ liệu bài học (1)
- Khai báo: `SR` :1598, `Rec` :1599

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1748, `tokensEn` :1756, `isHan` :1757, `tokensZh` :1758, `stripTones` :1759, `lettersPy` :1760, `lcsInfo` :1761, `scoreOne` :1774, `evaluate` :1780, `PA_EN` :1817, `PA_EN_PAIR` :1857, `PA_ZH_INIT` :1878, `PA_ZH_FIN` :1890, `PA_TONE` :1898, `paLesson` :1902, `paAlign` :1904, `paG2P` :1918, `paPh` :1928, `paWordSim` :1929, `analyzeEn` :1936, `paPy` :1963, `PA_ZHMAP` :1971, `paZhMap` :1972, `analyzeZh` :1981, `paHtml` :2004, `missWords` :2013, `speakTip` :2021, `diffHtml` :2039, `grade` :2059, `gradeText` :2060

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2063, `lessonsOf` :2074, `groupOf` :2075, `curLesson` :2076, `curPron` :2077, `curLang` :2078, `pStepDone` :2082, `esc` :2090, `PASS` :2094, `lesReady` :2096, `pronReady` :2097, `lesDone` :2098, `pronDone` :2099, `LES_STEPS` :2103, `PRON_STEPS` :2103, `stepReady` :2104, `stepConf` :2109, `lesPct` :2110, `progBar` :2116, `confStepBtns` :2121, `finishBtn` :2127, `lesList` :2134, `pronList` :2135, `lesStarted` :2136, `pronStarted` :2137, `lesOpen` :2139, `pronOpen` :2140, `stepOpen` :2141, `pStepOpen` :2142, `findLes` :2143, `findPron` :2144, `toast` :2145, `lockStepBtns` :2151, `stepDone` :2154

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2177, `I18N_SECS` :2183, `I18N` :2184

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Giọng đọc & phiên âm IPA/pinyin (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2232, `NB` :2303, `saveMenu` :2317, `nbSaveTo` :2326, `dictCard` :2331, `WordPop` :2351, `NBT` :2445, `nbState` :2453, `nbWords` :2454, `nbPron` :2458, `renderNotebook` :2459, `nbStart` :2521, `renderNbStudy` :2541, `nbLookup` :2573, `nbAct` :2584

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Khung trang & điều hướng (1), Giọng đọc & phiên âm IPA/pinyin (1), Lịch sử học (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2670, `newsUi` :2671, `newsAll` :2672, `newsTokens` :2673, `renderNews` :2681, `renderNewsArticle` :2706, `renderNewsPaste` :2728, `newsAct` :2740

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2777, `Hist` :2782, `histLabelDay` :2793, `renderHistory` :2797, `histAct` :2827

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2848, `routeVal` :2881, `routeUnitLessons` :2882, `routeNews` :2887, `routeStep` :2889, `routeHtml` :2899, `routeAct` :2921

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Lịch sử học (3), Từ vựng theo chủ đề (3), Đọc báo song ngữ (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Giao diện điện thoại & cài ứng dụng (2), Phát âm & khẩu hình (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2937, `menuClear` :2940, `placeBack` :2951, `gateFix` :2975, `histTrack` :2981, `render` :2994, `SECTIONS` :3033, `secName` :3047, `header` :3048, `LANGS` :3065, `ICON_SEARCH` :3072, `searchChip` :3073, `homePlanChip` :3080, `REPEAT_NAMES` :3091, `ICON_GEAR` :3093, `SETG_ITEMS` :3094, `setgHtml` :3101, `fitMenu` :3218, `sidebar` :3220, `Route` :5193

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3228, `renderHome` :3234, `WORK_SOON` :3259, `renderWorkHome` :3260, `HOME_QUOTES` :4675, `greeting` :4684, `renderLanding` :4685, `SECTION_DESC` :4715, `_I` :4716, `SECTION_ICONS` :4717

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3283, `renderPronHome` :3289, `renderPron` :3316, `exBtn` :3342, `renderPronListen` :3349, `MV_REST` :3364, `MV_SHAPES` :3365, `mvSeq` :3430, `mvTimeline` :3459, `mvEase` :3465, `mvAt` :3466, `lnTongue` :3479, `lnFocus` :3481, `mvSideLine` :3491, `lnMark` :3534, `mvSideLens` :3540, `mvLipsReal` :3548, `mvLipsInk` :3592, `MV_TONES` :3623, `mvTone` :3624, `MV` :3631, `mvKeyFrame` :3632, `mvLesson` :3633, `mvRenderCard` :3634, `mvDraw` :3653, `mvPlay` :3665, `renderPronTips` :3686, `shuffle` :3696, `pqStart` :3697, `renderPronQuiz` :3702, `renderPronSpeak` :3742, `micStatus` :3762

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3768, `lineHtml` :3799, `renderListen` :3811, `speakBlock` :3820, `renderPhrases` :3848, `renderRole` :3867, `renderNotes` :3917, `renderVocab` :3923, `playVocabFrom` :3933, `renderMicStates` :4335, `voicePicker` :4336, `itemByKey` :4345, `sayKey` :4370, `playAllFrom` :4383, `handleResult` :4391, `rpAdvance` :4422

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3945, `VT_PART` :3960, `vtState` :3961, `vtToday` :3967, `vtWeek` :3968, `vtKey` :3969, `vtStreak` :3970, `vtLevel` :3976, `vtAddXP` :3977, `vtLearned` :3981, `vtTopicDone` :3982, `VT_BADGES` :3983, `vtBadges` :3993, `vtItems` :3994, `vtStats` :3995, `renderVT` :4004, `renderVTTopic` :4025, `vtOrder` :4074, `vtQuizMake` :4075, `renderVTRank` :4084, `BOARD_CFG` :4104, `Board` :4105, `vtAct` :4134, `renderVocabSection` :4325

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (15), Lưu trữ & tiện ích chung (10), Từ vựng theo chủ đề (9), Trang chủ (5), Khung trang & điều hướng (4), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `ACH_SECS` :4165, `ACH_LANG` :4175, `ACH_LIST` :4176, `achProg` :4193, `achState` :4194, `ACH` :4195, `achCheck` :4197, `achShowNext` :4211, `achSmallIcon` :4237, `achBigIcon` :4248, `profInitial` :4274, `renderProfile` :4275, `renderAchieve` :4304

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4631, `SEARCH_IDX` :4632, `buildSearch` :4633, `searchLessons` :4653, `searchHtml` :4666

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4733, `WD` :4734, `WD_S` :4735, `pad2` :4737, `ymd` :4738, `hhmm` :4739, `pd` :4740, `addDays` :4741, `wdIdx` :4742, `planItems` :4743, `planColor` :4744, `niceDate` :4745, `dayItems` :4746, `chip` :4750, `WEEK_HH` :4754, `renderPlan` :4755, `PRI` :4809, `priOf` :4810, `taskColor` :4811, `taskBadge` :4812, `dayTasks` :4817, `planDayPanel` :4825, `planForm` :4861, `planReadForm` :4879, `Plan` :4885, `pd2m` :4972, `m2hh` :4973, `showToast` :4975, `DRAG_ID` :4980, `PK_CAL` :4988, `PK_CLOCK` :4989, `pkLabel` :4990, `pickerHtml` :4994, `Picker` :4998, `enhanceSelects` :5122

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5135, `LEAF_COLORS` :5136, `Leaves` :5137, `leafBurst` :5169

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

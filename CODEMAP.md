# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 350 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (82), `esc` (61), `ui` (53), `saveStore` (23), `render` (22), `ICON_PLAY` (16), `PRON` (14), `ymd` (14), `vtState` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :980, `vocabOf` :981, `lvTag` :988, `LANG_INFO` :995, `STEP_NAMES` :999

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1002, `loadStore` :1003, `saveStore` :1004, `store` :1005, `applyTheme` :1008, `ICON_PLAY` :2145, `ICON_STOP` :2146, `ICON_MOON` :2147, `ICON_SUN` :2148, `ICON_CHEV` :2149, `ICON_TOMATO` :2150, `ICON_MUSIC` :2151, `ICON_MIC` :2152

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1017, `Chime` :1022, `POMO_MODES` :1068, `POMO_PRESETS` :1070, `POMO_LIMITS` :1076, `pomoMin` :1077, `todayStr` :1078, `Pomo` :1083, `pomoTip` :3140, `pomoSndHtml` :3150, `pomoHtml` :3165

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1145, `ALBUMS` :1146, `TRACKS` :1152, `RATES` :1172, `SOUNDS` :1174, `Sound` :1184, `Player` :1253, `fmtTime` :1323, `Viz` :1325, `vizHtml` :3068, `musicHtml` :3097

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1348, `muteForMic` :1349, `prog` :1350, `pprog` :1352, `TTS` :1355, `IPA_DICT` :1394, `REC_BASE` :1399, `REC` :1401, `REC_SEQ` :1402, `recUrl` :1403, `PH_STOP` :1406, `PH_VOW` :1407, `PhonAudio` :1408, `PY_INIT` :1473, `PY_FIN` :1474, `pyBase` :1475, `pyIsSyl` :1476, `pySplitWord` :1481, `PY_CACHE` :1496, `pyAlign` :1497, `ipaOf` :1521, `phonOn` :1529, `phonText` :1531, `phonPick` :1553, `phonWord` :1569

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1580, `Rec` :1581

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1730, `tokensEn` :1738, `isHan` :1739, `tokensZh` :1740, `stripTones` :1741, `lettersPy` :1742, `lcsInfo` :1743, `scoreOne` :1756, `evaluate` :1762, `PA_EN` :1799, `PA_EN_PAIR` :1839, `PA_ZH_INIT` :1860, `PA_ZH_FIN` :1872, `PA_TONE` :1880, `paLesson` :1884, `paAlign` :1886, `paG2P` :1900, `paPh` :1910, `paWordSim` :1911, `analyzeEn` :1918, `paPy` :1945, `PA_ZHMAP` :1953, `paZhMap` :1954, `analyzeZh` :1963, `paHtml` :1986, `missWords` :1995, `speakTip` :2003, `diffHtml` :2021, `grade` :2041, `gradeText` :2042

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2045, `lessonsOf` :2056, `groupOf` :2057, `curLesson` :2058, `curPron` :2059, `curLang` :2060, `pStepDone` :2064, `esc` :2072, `PASS` :2076, `lesReady` :2078, `pronReady` :2079, `lesDone` :2080, `pronDone` :2081, `LES_STEPS` :2085, `PRON_STEPS` :2085, `stepReady` :2086, `stepConf` :2091, `lesPct` :2092, `progBar` :2098, `confStepBtns` :2103, `finishBtn` :2109, `lesList` :2116, `pronList` :2117, `lesStarted` :2118, `pronStarted` :2119, `lesOpen` :2121, `pronOpen` :2122, `stepOpen` :2123, `pStepOpen` :2124, `findLes` :2125, `findPron` :2126, `toast` :2127, `lockStepBtns` :2133, `stepDone` :2136

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2159, `I18N_SECS` :2165, `I18N` :2166

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Giọng đọc & phiên âm IPA/pinyin (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2214, `NB` :2285, `saveMenu` :2299, `nbSaveTo` :2308, `dictCard` :2313, `WordPop` :2333, `NBT` :2427, `nbState` :2435, `nbWords` :2436, `nbPron` :2440, `renderNotebook` :2441, `nbStart` :2503, `renderNbStudy` :2523, `nbLookup` :2555, `nbAct` :2566

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2652, `newsUi` :2653, `newsAll` :2654, `newsTokens` :2655, `renderNews` :2663, `renderNewsArticle` :2688, `renderNewsPaste` :2710, `newsAct` :2722

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2759, `Hist` :2764, `histLabelDay` :2775, `renderHistory` :2779, `histAct` :2809

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2830, `routeVal` :2863, `routeUnitLessons` :2864, `routeNews` :2869, `routeStep` :2871, `routeHtml` :2881, `routeAct` :2903

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Đọc báo song ngữ (3), Lịch sử học (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Giao diện điện thoại & cài ứng dụng (2), Phát âm & khẩu hình (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2919, `menuClear` :2922, `placeBack` :2933, `gateFix` :2957, `histTrack` :2963, `render` :2976, `SECTIONS` :3015, `secName` :3029, `header` :3030, `LANGS` :3047, `ICON_SEARCH` :3054, `searchChip` :3055, `homePlanChip` :3062, `REPEAT_NAMES` :3073, `ICON_GEAR` :3075, `SETG_ITEMS` :3076, `setgHtml` :3083, `fitMenu` :3199, `sidebar` :3201, `Route` :5165

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Lịch sử học (1), Từ vựng theo chủ đề (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3209, `renderHome` :3215, `WORK_SOON` :3240, `renderWorkHome` :3241, `HOME_QUOTES` :4647, `greeting` :4656, `renderLanding` :4657, `SECTION_DESC` :4687, `_I` :4688, `SECTION_ICONS` :4689

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3264, `renderPronHome` :3270, `renderPron` :3297, `exBtn` :3323, `renderPronListen` :3330, `MV_REST` :3345, `MV_SHAPES` :3346, `mvSeq` :3411, `mvTimeline` :3440, `mvEase` :3446, `mvAt` :3447, `lnTongue` :3460, `lnFocus` :3462, `mvSideLine` :3472, `lnMark` :3515, `mvSideLens` :3521, `mvLipsReal` :3529, `mvLipsInk` :3573, `MV_TONES` :3604, `mvTone` :3605, `MV` :3612, `mvKeyFrame` :3613, `mvLesson` :3614, `mvRenderCard` :3615, `mvDraw` :3634, `mvPlay` :3646, `renderPronTips` :3667, `shuffle` :3677, `pqStart` :3678, `renderPronQuiz` :3683, `renderPronSpeak` :3723, `micStatus` :3743

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3749, `lineHtml` :3780, `renderListen` :3792, `speakBlock` :3801, `renderPhrases` :3829, `renderRole` :3848, `renderNotes` :3898, `renderVocab` :3904, `playVocabFrom` :3914, `renderMicStates` :4307, `voicePicker` :4308, `itemByKey` :4317, `sayKey` :4342, `playAllFrom` :4355, `handleResult` :4363, `rpAdvance` :4394

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3926, `VT_PART` :3941, `vtState` :3942, `vtToday` :3948, `vtWeek` :3949, `vtKey` :3950, `vtStreak` :3951, `vtLevel` :3957, `vtAddXP` :3958, `vtLearned` :3962, `vtTopicDone` :3963, `VT_BADGES` :3964, `vtBadges` :3974, `vtItems` :3975, `vtStats` :3976, `renderVT` :3985, `renderVTTopic` :4006, `vtOrder` :4055, `vtQuizMake` :4056, `renderVTRank` :4065, `BOARD_CFG` :4085, `Board` :4086, `vtAct` :4115, `renderVocabSection` :4297

## Thành tựu & hồ sơ  `[ach]`
- Ở: index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (10), Từ vựng theo chủ đề (7), Lưu trữ & tiện ích chung (6), Dữ liệu bài học (2), Khung trang & điều hướng (2), Trang chủ (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `ACH_SECS` :4146, `ACH_LANG` :4156, `ACH_LIST` :4157, `achProg` :4174, `achState` :4175, `ACH` :4176, `achCheck` :4178, `achShowNext` :4192, `achSmallIcon` :4218, `achBigIcon` :4229, `profInitial` :4255, `renderProfile` :4256, `renderAchieve` :4276

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4603, `SEARCH_IDX` :4604, `buildSearch` :4605, `searchLessons` :4625, `searchHtml` :4638

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4705, `WD` :4706, `WD_S` :4707, `pad2` :4709, `ymd` :4710, `hhmm` :4711, `pd` :4712, `addDays` :4713, `wdIdx` :4714, `planItems` :4715, `planColor` :4716, `niceDate` :4717, `dayItems` :4718, `chip` :4722, `WEEK_HH` :4726, `renderPlan` :4727, `PRI` :4781, `priOf` :4782, `taskColor` :4783, `taskBadge` :4784, `dayTasks` :4789, `planDayPanel` :4797, `planForm` :4833, `planReadForm` :4851, `Plan` :4857, `pd2m` :4944, `m2hh` :4945, `showToast` :4947, `DRAG_ID` :4952, `PK_CAL` :4960, `PK_CLOCK` :4961, `pkLabel` :4962, `pickerHtml` :4966, `Picker` :4970, `enhanceSelects` :5094

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5107, `LEAF_COLORS` :5108, `Leaves` :5109, `leafBurst` :5141

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

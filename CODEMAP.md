# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 352 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/avatar-frames.js, features/avatar.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (83), `esc` (62), `ui` (54), `saveStore` (24), `render` (23), `ICON_PLAY` (16), `vtState` (15), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :991, `vocabOf` :992, `lvTag` :999, `LANG_INFO` :1006, `STEP_NAMES` :1010

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1013, `loadStore` :1014, `saveStore` :1015, `store` :1016, `applyTheme` :1019, `ICON_PLAY` :2160, `ICON_STOP` :2161, `ICON_MOON` :2162, `ICON_SUN` :2163, `ICON_CHEV` :2164, `ICON_TOMATO` :2165, `ICON_MUSIC` :2166, `ICON_MIC` :2167

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1028, `Chime` :1033, `POMO_MODES` :1079, `POMO_PRESETS` :1081, `POMO_LIMITS` :1087, `pomoMin` :1088, `todayStr` :1089, `Pomo` :1094, `pomoTip` :3156, `pomoSndHtml` :3166, `pomoHtml` :3181

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1156, `ALBUMS` :1157, `TRACKS` :1163, `RATES` :1183, `SOUNDS` :1185, `Sound` :1197, `Player` :1268, `fmtTime` :1338, `Viz` :1340, `vizHtml` :3083, `musicHtml` :3112

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1363, `muteForMic` :1364, `prog` :1365, `pprog` :1367, `TTS` :1370, `IPA_DICT` :1409, `REC_BASE` :1414, `REC` :1416, `REC_SEQ` :1417, `recUrl` :1418, `PH_STOP` :1421, `PH_VOW` :1422, `PhonAudio` :1423, `PY_INIT` :1488, `PY_FIN` :1489, `pyBase` :1490, `pyIsSyl` :1491, `pySplitWord` :1496, `PY_CACHE` :1511, `pyAlign` :1512, `ipaOf` :1536, `phonOn` :1544, `phonText` :1546, `phonPick` :1568, `phonWord` :1584

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1595, `Rec` :1596

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1745, `tokensEn` :1753, `isHan` :1754, `tokensZh` :1755, `stripTones` :1756, `lettersPy` :1757, `lcsInfo` :1758, `scoreOne` :1771, `evaluate` :1777, `PA_EN` :1814, `PA_EN_PAIR` :1854, `PA_ZH_INIT` :1875, `PA_ZH_FIN` :1887, `PA_TONE` :1895, `paLesson` :1899, `paAlign` :1901, `paG2P` :1915, `paPh` :1925, `paWordSim` :1926, `analyzeEn` :1933, `paPy` :1960, `PA_ZHMAP` :1968, `paZhMap` :1969, `analyzeZh` :1978, `paHtml` :2001, `missWords` :2010, `speakTip` :2018, `diffHtml` :2036, `grade` :2056, `gradeText` :2057

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2060, `lessonsOf` :2071, `groupOf` :2072, `curLesson` :2073, `curPron` :2074, `curLang` :2075, `pStepDone` :2079, `esc` :2087, `PASS` :2091, `lesReady` :2093, `pronReady` :2094, `lesDone` :2095, `pronDone` :2096, `LES_STEPS` :2100, `PRON_STEPS` :2100, `stepReady` :2101, `stepConf` :2106, `lesPct` :2107, `progBar` :2113, `confStepBtns` :2118, `finishBtn` :2124, `lesList` :2131, `pronList` :2132, `lesStarted` :2133, `pronStarted` :2134, `lesOpen` :2136, `pronOpen` :2137, `stepOpen` :2138, `pStepOpen` :2139, `findLes` :2140, `findPron` :2141, `toast` :2142, `lockStepBtns` :2148, `stepDone` :2151

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2174, `I18N_SECS` :2180, `I18N` :2181

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Giọng đọc & phiên âm IPA/pinyin (3), Từ vựng theo chủ đề (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2229, `NB` :2300, `saveMenu` :2314, `nbSaveTo` :2323, `dictCard` :2328, `WordPop` :2348, `NBT` :2442, `nbState` :2450, `nbWords` :2451, `nbPron` :2455, `renderNotebook` :2456, `nbStart` :2518, `renderNbStudy` :2538, `nbLookup` :2570, `nbAct` :2581

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Lịch & kế hoạch (2), Tra từ & sổ từ vựng (2), Phát âm & khẩu hình (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1), Lịch sử học (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2667, `newsUi` :2668, `newsAll` :2669, `newsTokens` :2670, `renderNews` :2678, `renderNewsArticle` :2703, `renderNewsPaste` :2725, `newsAct` :2737

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2774, `Hist` :2779, `histLabelDay` :2790, `renderHistory` :2794, `histAct` :2824

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2845, `routeVal` :2878, `routeUnitLessons` :2879, `routeNews` :2884, `routeStep` :2886, `routeHtml` :2896, `routeAct` :2918

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Đọc báo song ngữ (3), Lịch sử học (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Giao diện điện thoại & cài ứng dụng (2), Phát âm & khẩu hình (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2934, `menuClear` :2937, `placeBack` :2948, `gateFix` :2972, `histTrack` :2978, `render` :2991, `SECTIONS` :3030, `secName` :3044, `header` :3045, `LANGS` :3062, `ICON_SEARCH` :3069, `searchChip` :3070, `homePlanChip` :3077, `REPEAT_NAMES` :3088, `ICON_GEAR` :3090, `SETG_ITEMS` :3091, `setgHtml` :3098, `fitMenu` :3215, `sidebar` :3217, `Route` :5182

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Lịch sử học (1), Từ vựng theo chủ đề (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3225, `renderHome` :3231, `WORK_SOON` :3256, `renderWorkHome` :3257, `HOME_QUOTES` :4664, `greeting` :4673, `renderLanding` :4674, `SECTION_DESC` :4704, `_I` :4705, `SECTION_ICONS` :4706

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3280, `renderPronHome` :3286, `renderPron` :3313, `exBtn` :3339, `renderPronListen` :3346, `MV_REST` :3361, `MV_SHAPES` :3362, `mvSeq` :3427, `mvTimeline` :3456, `mvEase` :3462, `mvAt` :3463, `lnTongue` :3476, `lnFocus` :3478, `mvSideLine` :3488, `lnMark` :3531, `mvSideLens` :3537, `mvLipsReal` :3545, `mvLipsInk` :3589, `MV_TONES` :3620, `mvTone` :3621, `MV` :3628, `mvKeyFrame` :3629, `mvLesson` :3630, `mvRenderCard` :3631, `mvDraw` :3650, `mvPlay` :3662, `renderPronTips` :3683, `shuffle` :3693, `pqStart` :3694, `renderPronQuiz` :3699, `renderPronSpeak` :3739, `micStatus` :3759

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3765, `lineHtml` :3796, `renderListen` :3808, `speakBlock` :3817, `renderPhrases` :3845, `renderRole` :3864, `renderNotes` :3914, `renderVocab` :3920, `playVocabFrom` :3930, `renderMicStates` :4324, `voicePicker` :4325, `itemByKey` :4334, `sayKey` :4359, `playAllFrom` :4372, `handleResult` :4380, `rpAdvance` :4411

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Giọng đọc & phiên âm IPA/pinyin (2), Bài hội thoại (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3942, `VT_PART` :3957, `vtState` :3958, `vtToday` :3964, `vtWeek` :3965, `vtKey` :3966, `vtStreak` :3967, `vtLevel` :3973, `vtAddXP` :3974, `vtLearned` :3978, `vtTopicDone` :3979, `VT_BADGES` :3980, `vtBadges` :3990, `vtItems` :3991, `vtStats` :3992, `renderVT` :4001, `renderVTTopic` :4022, `vtOrder` :4071, `vtQuizMake` :4072, `renderVTRank` :4081, `BOARD_CFG` :4101, `Board` :4102, `vtAct` :4131, `renderVocabSection` :4314

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-frames.js, features/avatar.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (13), Từ vựng theo chủ đề (9), Lưu trữ & tiện ích chung (8), Trang chủ (5), Khung trang & điều hướng (3), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `ACH_SECS` :4162, `ACH_LANG` :4172, `ACH_LIST` :4173, `achProg` :4190, `achState` :4191, `ACH` :4192, `achCheck` :4194, `achShowNext` :4208, `achSmallIcon` :4234, `achBigIcon` :4245, `profInitial` :4271, `renderProfile` :4272, `renderAchieve` :4293

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4620, `SEARCH_IDX` :4621, `buildSearch` :4622, `searchLessons` :4642, `searchHtml` :4655

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4722, `WD` :4723, `WD_S` :4724, `pad2` :4726, `ymd` :4727, `hhmm` :4728, `pd` :4729, `addDays` :4730, `wdIdx` :4731, `planItems` :4732, `planColor` :4733, `niceDate` :4734, `dayItems` :4735, `chip` :4739, `WEEK_HH` :4743, `renderPlan` :4744, `PRI` :4798, `priOf` :4799, `taskColor` :4800, `taskBadge` :4801, `dayTasks` :4806, `planDayPanel` :4814, `planForm` :4850, `planReadForm` :4868, `Plan` :4874, `pd2m` :4961, `m2hh` :4962, `showToast` :4964, `DRAG_ID` :4969, `PK_CAL` :4977, `PK_CLOCK` :4978, `pkLabel` :4979, `pickerHtml` :4983, `Picker` :4987, `enhanceSelects` :5111

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5124, `LEAF_COLORS` :5125, `Leaves` :5126, `leafBurst` :5158

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

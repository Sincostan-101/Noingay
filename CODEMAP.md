# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 366 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/prof-edit.js, features/pron-ex.js, features/auto-tr.js, i18n/vocab-l10n.js, i18n/lessons-l10n.js, i18n/pron-l10n.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (88), `esc` (63), `ui` (57), `render` (26), `saveStore` (25), `vtState` (16), `ICON_PLAY` (16), `PRON` (15), `VT_TOPICS` (14), `ymd` (14), `LESSONS` (13), `TTS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, i18n/lessons-l10n.js, i18n/pron-l10n.js, i18n/vocab-l10n.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Gọi sang: Lưu trữ & tiện ích chung (3), Từ vựng theo chủ đề (1)
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `LES_L10N` i18n/lessons-l10n.js:4, `LesL10n` i18n/lessons-l10n.js:452, `PRON_L10N` i18n/pron-l10n.js:5, `PRON_GL` i18n/pron-l10n.js:1057, `PronL10n` i18n/pron-l10n.js:1058, `VOC_GL` i18n/vocab-l10n.js:4, `VocL10n` i18n/vocab-l10n.js:5, `VOCAB` :1004, `vocabOf` :1005, `lvTag` :1012, `LANG_INFO` :1019, `STEP_NAMES` :1023

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1026, `loadStore` :1027, `saveStore` :1028, `store` :1029, `applyTheme` :1032, `ICON_PLAY` :2173, `ICON_STOP` :2174, `ICON_MOON` :2175, `ICON_SUN` :2176, `ICON_CHEV` :2177, `ICON_TOMATO` :2178, `ICON_MUSIC` :2179, `ICON_MIC` :2180

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1041, `Chime` :1046, `POMO_MODES` :1092, `POMO_PRESETS` :1094, `POMO_LIMITS` :1100, `pomoMin` :1101, `todayStr` :1102, `Pomo` :1107, `pomoTip` :3177, `pomoSndHtml` :3187, `pomoHtml` :3202

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1169, `ALBUMS` :1170, `TRACKS` :1176, `RATES` :1196, `SOUNDS` :1198, `Sound` :1210, `Player` :1281, `fmtTime` :1351, `Viz` :1353, `vizHtml` :3104, `musicHtml` :3133

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1376, `muteForMic` :1377, `prog` :1378, `pprog` :1380, `TTS` :1383, `IPA_DICT` :1422, `REC_BASE` :1427, `REC` :1429, `REC_SEQ` :1430, `recUrl` :1431, `PH_STOP` :1434, `PH_VOW` :1435, `PhonAudio` :1436, `PY_INIT` :1501, `PY_FIN` :1502, `pyBase` :1503, `pyIsSyl` :1504, `pySplitWord` :1509, `PY_CACHE` :1524, `pyAlign` :1525, `ipaOf` :1549, `phonOn` :1557, `phonText` :1559, `phonPick` :1581, `phonWord` :1597

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Bài hội thoại (1), Dữ liệu bài học (1)
- Khai báo: `SR` :1608, `Rec` :1609

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1758, `tokensEn` :1766, `isHan` :1767, `tokensZh` :1768, `stripTones` :1769, `lettersPy` :1770, `lcsInfo` :1771, `scoreOne` :1784, `evaluate` :1790, `PA_EN` :1827, `PA_EN_PAIR` :1867, `PA_ZH_INIT` :1888, `PA_ZH_FIN` :1900, `PA_TONE` :1908, `paLesson` :1912, `paAlign` :1914, `paG2P` :1928, `paPh` :1938, `paWordSim` :1939, `analyzeEn` :1946, `paPy` :1973, `PA_ZHMAP` :1981, `paZhMap` :1982, `analyzeZh` :1991, `paHtml` :2014, `missWords` :2023, `speakTip` :2031, `diffHtml` :2049, `grade` :2069, `gradeText` :2070

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2073, `lessonsOf` :2084, `groupOf` :2085, `curLesson` :2086, `curPron` :2087, `curLang` :2088, `pStepDone` :2092, `esc` :2100, `PASS` :2104, `lesReady` :2106, `pronReady` :2107, `lesDone` :2108, `pronDone` :2109, `LES_STEPS` :2113, `PRON_STEPS` :2113, `stepReady` :2114, `stepConf` :2119, `lesPct` :2120, `progBar` :2126, `confStepBtns` :2131, `finishBtn` :2137, `lesList` :2144, `pronList` :2145, `lesStarted` :2146, `pronStarted` :2147, `lesOpen` :2149, `pronOpen` :2150, `stepOpen` :2151, `pStepOpen` :2152, `findLes` :2153, `findPron` :2154, `toast` :2155, `lockStepBtns` :2161, `stepDone` :2164

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: features/auto-tr.js, i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `AutoTr` features/auto-tr.js:8, `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:498, `UI_LANGS` :2187, `I18N_SECS` :2193, `I18N` :2194

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Giọng đọc & phiên âm IPA/pinyin (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2245, `NB` :2316, `saveMenu` :2330, `nbSaveTo` :2339, `dictCard` :2344, `WordPop` :2364, `NBT` :2460, `nbState` :2468, `nbWords` :2469, `nbPron` :2473, `renderNotebook` :2474, `nbStart` :2536, `renderNbStudy` :2556, `nbLookup` :2588, `nbAct` :2599

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Lịch sử học (1), Khung trang & điều hướng (1), Giọng đọc & phiên âm IPA/pinyin (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2685, `newsUi` :2686, `newsAll` :2687, `newsTokens` :2688, `renderNews` :2696, `renderNewsArticle` :2721, `renderNewsPaste` :2743, `newsAct` :2755

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2792, `Hist` :2797, `histLabelDay` :2808, `renderHistory` :2812, `histAct` :2842

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2863, `routeVal` :2896, `routeUnitLessons` :2897, `routeNews` :2902, `routeStep` :2904, `routeHtml` :2914, `routeAct` :2936

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Dữ liệu bài học (7), Trang chủ (7), Lịch & kế hoạch (5), Lịch sử học (3), Đọc báo song ngữ (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Phát âm & khẩu hình (2), Giao diện điện thoại & cài ứng dụng (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2952, `menuClear` :2955, `placeBack` :2966, `gateFix` :2990, `histTrack` :2996, `render` :3009, `SECTIONS` :3051, `secName` :3065, `header` :3066, `LANGS` :3083, `ICON_SEARCH` :3090, `searchChip` :3091, `homePlanChip` :3098, `REPEAT_NAMES` :3109, `ICON_GEAR` :3111, `SETG_ITEMS` :3112, `setgHtml` :3119, `fitMenu` :3236, `sidebar` :3238, `Route` :5208

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Lịch sử học (1), Từ vựng theo chủ đề (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3246, `renderHome` :3252, `WORK_SOON` :3277, `renderWorkHome` :3278, `HOME_QUOTES` :4689, `greeting` :4698, `renderLanding` :4699, `SECTION_DESC` :4729, `_I` :4730, `SECTION_ICONS` :4731

## Phát âm & khẩu hình  `[pron]`
- Ở: features/pron-ex.js, index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (23), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (13), Dữ liệu bài học (6), Khung trang & điều hướng (5), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Đa ngôn ngữ giao diện (1), Ghi âm micro (1)
- Khai báo: `PronEx` features/pron-ex.js:8, `voiceWarn` :3301, `renderPronHome` :3307, `renderPron` :3334, `exBtn` :3360, `renderPronListen` :3367, `MV_REST` :3382, `MV_SHAPES` :3383, `mvSeq` :3448, `mvTimeline` :3477, `mvEase` :3483, `mvAt` :3484, `lnTongue` :3497, `lnFocus` :3499, `mvSideLine` :3509, `lnMark` :3552, `mvSideLens` :3558, `mvLipsReal` :3566, `mvLipsInk` :3610, `MV_TONES` :3641, `mvTone` :3642, `MV` :3649, `mvKeyFrame` :3650, `mvLesson` :3651, `mvRenderCard` :3652, `mvDraw` :3671, `mvPlay` :3683, `renderPronTips` :3704, `shuffle` :3714, `pqStart` :3715, `renderPronQuiz` :3720, `renderPronSpeak` :3760, `micStatus` :3780

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3786, `lineHtml` :3817, `renderListen` :3829, `speakBlock` :3838, `renderPhrases` :3866, `renderRole` :3885, `renderNotes` :3935, `renderVocab` :3941, `playVocabFrom` :3951, `renderMicStates` :4349, `voicePicker` :4350, `itemByKey` :4359, `sayKey` :4384, `playAllFrom` :4397, `handleResult` :4405, `rpAdvance` :4436

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3963, `VT_PART` :3978, `vtState` :3979, `vtToday` :3985, `vtWeek` :3986, `vtKey` :3987, `vtStreak` :3988, `vtLevel` :3994, `vtAddXP` :3995, `vtLearned` :3999, `vtTopicDone` :4000, `VT_BADGES` :4001, `vtBadges` :4011, `vtItems` :4012, `vtStats` :4013, `renderVT` :4022, `renderVTTopic` :4043, `vtOrder` :4092, `vtQuizMake` :4093, `renderVTRank` :4102, `BOARD_CFG` :4122, `Board` :4123, `vtAct` :4152, `renderVocabSection` :4339

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, features/prof-edit.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (18), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (10), Khung trang & điều hướng (5), Trang chủ (5), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ProfEdit` features/prof-edit.js:5, `ACH_SECS` :4183, `ACH_LANG` :4193, `ACH_LIST` :4194, `achProg` :4211, `achState` :4212, `ACH` :4213, `achCheck` :4215, `achShowNext` :4229, `achSmallIcon` :4255, `achBigIcon` :4266, `profInitial` :4292, `renderProfile` :4293, `renderAchieve` :4318

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4645, `SEARCH_IDX` :4646, `buildSearch` :4647, `searchLessons` :4667, `searchHtml` :4680

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4748, `WD` :4749, `WD_S` :4750, `pad2` :4752, `ymd` :4753, `hhmm` :4754, `pd` :4755, `addDays` :4756, `wdIdx` :4757, `planItems` :4758, `planColor` :4759, `niceDate` :4760, `dayItems` :4761, `chip` :4765, `WEEK_HH` :4769, `renderPlan` :4770, `PRI` :4824, `priOf` :4825, `taskColor` :4826, `taskBadge` :4827, `dayTasks` :4832, `planDayPanel` :4840, `planForm` :4876, `planReadForm` :4894, `Plan` :4900, `pd2m` :4987, `m2hh` :4988, `showToast` :4990, `DRAG_ID` :4995, `PK_CAL` :5003, `PK_CLOCK` :5004, `pkLabel` :5005, `pickerHtml` :5009, `Picker` :5013, `enhanceSelects` :5137

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5150, `LEAF_COLORS` :5151, `Leaves` :5152, `leafBurst` :5184

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

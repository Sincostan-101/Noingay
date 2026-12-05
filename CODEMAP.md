# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 361 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/prof-edit.js, features/pron-ex.js, features/auto-tr.js, i18n/pron-l10n.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (86), `esc` (63), `ui` (57), `render` (26), `saveStore` (25), `vtState` (16), `ICON_PLAY` (16), `PRON` (15), `ymd` (14), `VT_TOPICS` (13), `TTS` (12), `LESSONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, i18n/pron-l10n.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `PRON_L10N` i18n/pron-l10n.js:5, `PronL10n` i18n/pron-l10n.js:1055, `VOCAB` :1002, `vocabOf` :1003, `lvTag` :1010, `LANG_INFO` :1017, `STEP_NAMES` :1021

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1024, `loadStore` :1025, `saveStore` :1026, `store` :1027, `applyTheme` :1030, `ICON_PLAY` :2171, `ICON_STOP` :2172, `ICON_MOON` :2173, `ICON_SUN` :2174, `ICON_CHEV` :2175, `ICON_TOMATO` :2176, `ICON_MUSIC` :2177, `ICON_MIC` :2178

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1039, `Chime` :1044, `POMO_MODES` :1090, `POMO_PRESETS` :1092, `POMO_LIMITS` :1098, `pomoMin` :1099, `todayStr` :1100, `Pomo` :1105, `pomoTip` :3173, `pomoSndHtml` :3183, `pomoHtml` :3198

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1167, `ALBUMS` :1168, `TRACKS` :1174, `RATES` :1194, `SOUNDS` :1196, `Sound` :1208, `Player` :1279, `fmtTime` :1349, `Viz` :1351, `vizHtml` :3100, `musicHtml` :3129

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1374, `muteForMic` :1375, `prog` :1376, `pprog` :1378, `TTS` :1381, `IPA_DICT` :1420, `REC_BASE` :1425, `REC` :1427, `REC_SEQ` :1428, `recUrl` :1429, `PH_STOP` :1432, `PH_VOW` :1433, `PhonAudio` :1434, `PY_INIT` :1499, `PY_FIN` :1500, `pyBase` :1501, `pyIsSyl` :1502, `pySplitWord` :1507, `PY_CACHE` :1522, `pyAlign` :1523, `ipaOf` :1547, `phonOn` :1555, `phonText` :1557, `phonPick` :1579, `phonWord` :1595

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Bài hội thoại (1), Dữ liệu bài học (1)
- Khai báo: `SR` :1606, `Rec` :1607

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1756, `tokensEn` :1764, `isHan` :1765, `tokensZh` :1766, `stripTones` :1767, `lettersPy` :1768, `lcsInfo` :1769, `scoreOne` :1782, `evaluate` :1788, `PA_EN` :1825, `PA_EN_PAIR` :1865, `PA_ZH_INIT` :1886, `PA_ZH_FIN` :1898, `PA_TONE` :1906, `paLesson` :1910, `paAlign` :1912, `paG2P` :1926, `paPh` :1936, `paWordSim` :1937, `analyzeEn` :1944, `paPy` :1971, `PA_ZHMAP` :1979, `paZhMap` :1980, `analyzeZh` :1989, `paHtml` :2012, `missWords` :2021, `speakTip` :2029, `diffHtml` :2047, `grade` :2067, `gradeText` :2068

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2071, `lessonsOf` :2082, `groupOf` :2083, `curLesson` :2084, `curPron` :2085, `curLang` :2086, `pStepDone` :2090, `esc` :2098, `PASS` :2102, `lesReady` :2104, `pronReady` :2105, `lesDone` :2106, `pronDone` :2107, `LES_STEPS` :2111, `PRON_STEPS` :2111, `stepReady` :2112, `stepConf` :2117, `lesPct` :2118, `progBar` :2124, `confStepBtns` :2129, `finishBtn` :2135, `lesList` :2142, `pronList` :2143, `lesStarted` :2144, `pronStarted` :2145, `lesOpen` :2147, `pronOpen` :2148, `stepOpen` :2149, `pStepOpen` :2150, `findLes` :2151, `findPron` :2152, `toast` :2153, `lockStepBtns` :2159, `stepDone` :2162

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: features/auto-tr.js, i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `AutoTr` features/auto-tr.js:8, `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2185, `I18N_SECS` :2191, `I18N` :2192

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Giọng đọc & phiên âm IPA/pinyin (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2243, `NB` :2314, `saveMenu` :2328, `nbSaveTo` :2337, `dictCard` :2342, `WordPop` :2362, `NBT` :2458, `nbState` :2466, `nbWords` :2467, `nbPron` :2471, `renderNotebook` :2472, `nbStart` :2534, `renderNbStudy` :2554, `nbLookup` :2586, `nbAct` :2597

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Khung trang & điều hướng (1), Giọng đọc & phiên âm IPA/pinyin (1), Lịch sử học (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2683, `newsUi` :2684, `newsAll` :2685, `newsTokens` :2686, `renderNews` :2694, `renderNewsArticle` :2719, `renderNewsPaste` :2741, `newsAct` :2753

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2790, `Hist` :2795, `histLabelDay` :2806, `renderHistory` :2810, `histAct` :2840

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2861, `routeVal` :2894, `routeUnitLessons` :2895, `routeNews` :2900, `routeStep` :2902, `routeHtml` :2912, `routeAct` :2934

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Dữ liệu bài học (5), Lịch & kế hoạch (5), Từ vựng theo chủ đề (3), Đọc báo song ngữ (3), Lịch sử học (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Giao diện điện thoại & cài ứng dụng (2), Phát âm & khẩu hình (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2950, `menuClear` :2953, `placeBack` :2964, `gateFix` :2988, `histTrack` :2994, `render` :3007, `SECTIONS` :3047, `secName` :3061, `header` :3062, `LANGS` :3079, `ICON_SEARCH` :3086, `searchChip` :3087, `homePlanChip` :3094, `REPEAT_NAMES` :3105, `ICON_GEAR` :3107, `SETG_ITEMS` :3108, `setgHtml` :3115, `fitMenu` :3232, `sidebar` :3234, `Route` :5204

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Gợi ý lộ trình (1), Hiệu ứng lá rơi (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3242, `renderHome` :3248, `WORK_SOON` :3273, `renderWorkHome` :3274, `HOME_QUOTES` :4685, `greeting` :4694, `renderLanding` :4695, `SECTION_DESC` :4725, `_I` :4726, `SECTION_ICONS` :4727

## Phát âm & khẩu hình  `[pron]`
- Ở: features/pron-ex.js, index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (23), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (13), Dữ liệu bài học (6), Khung trang & điều hướng (5), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Đa ngôn ngữ giao diện (1), Ghi âm micro (1)
- Khai báo: `PronEx` features/pron-ex.js:8, `voiceWarn` :3297, `renderPronHome` :3303, `renderPron` :3330, `exBtn` :3356, `renderPronListen` :3363, `MV_REST` :3378, `MV_SHAPES` :3379, `mvSeq` :3444, `mvTimeline` :3473, `mvEase` :3479, `mvAt` :3480, `lnTongue` :3493, `lnFocus` :3495, `mvSideLine` :3505, `lnMark` :3548, `mvSideLens` :3554, `mvLipsReal` :3562, `mvLipsInk` :3606, `MV_TONES` :3637, `mvTone` :3638, `MV` :3645, `mvKeyFrame` :3646, `mvLesson` :3647, `mvRenderCard` :3648, `mvDraw` :3667, `mvPlay` :3679, `renderPronTips` :3700, `shuffle` :3710, `pqStart` :3711, `renderPronQuiz` :3716, `renderPronSpeak` :3756, `micStatus` :3776

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3782, `lineHtml` :3813, `renderListen` :3825, `speakBlock` :3834, `renderPhrases` :3862, `renderRole` :3881, `renderNotes` :3931, `renderVocab` :3937, `playVocabFrom` :3947, `renderMicStates` :4345, `voicePicker` :4346, `itemByKey` :4355, `sayKey` :4380, `playAllFrom` :4393, `handleResult` :4401, `rpAdvance` :4432

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Giọng đọc & phiên âm IPA/pinyin (2), Bài hội thoại (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3959, `VT_PART` :3974, `vtState` :3975, `vtToday` :3981, `vtWeek` :3982, `vtKey` :3983, `vtStreak` :3984, `vtLevel` :3990, `vtAddXP` :3991, `vtLearned` :3995, `vtTopicDone` :3996, `VT_BADGES` :3997, `vtBadges` :4007, `vtItems` :4008, `vtStats` :4009, `renderVT` :4018, `renderVTTopic` :4039, `vtOrder` :4088, `vtQuizMake` :4089, `renderVTRank` :4098, `BOARD_CFG` :4118, `Board` :4119, `vtAct` :4148, `renderVocabSection` :4335

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, features/prof-edit.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (18), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (10), Khung trang & điều hướng (5), Trang chủ (5), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ProfEdit` features/prof-edit.js:5, `ACH_SECS` :4179, `ACH_LANG` :4189, `ACH_LIST` :4190, `achProg` :4207, `achState` :4208, `ACH` :4209, `achCheck` :4211, `achShowNext` :4225, `achSmallIcon` :4251, `achBigIcon` :4262, `profInitial` :4288, `renderProfile` :4289, `renderAchieve` :4314

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4641, `SEARCH_IDX` :4642, `buildSearch` :4643, `searchLessons` :4663, `searchHtml` :4676

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4744, `WD` :4745, `WD_S` :4746, `pad2` :4748, `ymd` :4749, `hhmm` :4750, `pd` :4751, `addDays` :4752, `wdIdx` :4753, `planItems` :4754, `planColor` :4755, `niceDate` :4756, `dayItems` :4757, `chip` :4761, `WEEK_HH` :4765, `renderPlan` :4766, `PRI` :4820, `priOf` :4821, `taskColor` :4822, `taskBadge` :4823, `dayTasks` :4828, `planDayPanel` :4836, `planForm` :4872, `planReadForm` :4890, `Plan` :4896, `pd2m` :4983, `m2hh` :4984, `showToast` :4986, `DRAG_ID` :4991, `PK_CAL` :4999, `PK_CLOCK` :5000, `pkLabel` :5001, `pickerHtml` :5005, `Picker` :5009, `enhanceSelects` :5133

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5146, `LEAF_COLORS` :5147, `Leaves` :5148, `leafBurst` :5180

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Dữ liệu bài học (2), Lưu trữ & tiện ích chung (2)
- Khai báo: `Mobile` mobile/mobile.js:9

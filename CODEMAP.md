# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 364 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/prof-edit.js, features/pron-ex.js, features/auto-tr.js, i18n/lessons-l10n.js, i18n/pron-l10n.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (87), `esc` (63), `ui` (57), `render` (26), `saveStore` (25), `vtState` (16), `ICON_PLAY` (16), `PRON` (15), `ymd` (14), `LESSONS` (13), `VT_TOPICS` (13), `TTS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, i18n/lessons-l10n.js, i18n/pron-l10n.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Gọi sang: Lưu trữ & tiện ích chung (2), Chưa phân nhóm (1)
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `LES_L10N` i18n/lessons-l10n.js:4, `LesL10n` i18n/lessons-l10n.js:164, `PRON_L10N` i18n/pron-l10n.js:5, `PronL10n` i18n/pron-l10n.js:1058, `VOCAB` :1003, `vocabOf` :1004, `lvTag` :1011, `LANG_INFO` :1018, `STEP_NAMES` :1022

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1025, `loadStore` :1026, `saveStore` :1027, `store` :1028, `applyTheme` :1031, `ICON_PLAY` :2172, `ICON_STOP` :2173, `ICON_MOON` :2174, `ICON_SUN` :2175, `ICON_CHEV` :2176, `ICON_TOMATO` :2177, `ICON_MUSIC` :2178, `ICON_MIC` :2179

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1040, `Chime` :1045, `POMO_MODES` :1091, `POMO_PRESETS` :1093, `POMO_LIMITS` :1099, `pomoMin` :1100, `todayStr` :1101, `Pomo` :1106, `pomoTip` :3175, `pomoSndHtml` :3185, `pomoHtml` :3200

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1168, `ALBUMS` :1169, `TRACKS` :1175, `RATES` :1195, `SOUNDS` :1197, `Sound` :1209, `Player` :1280, `fmtTime` :1350, `Viz` :1352, `vizHtml` :3102, `musicHtml` :3131

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1375, `muteForMic` :1376, `prog` :1377, `pprog` :1379, `TTS` :1382, `IPA_DICT` :1421, `REC_BASE` :1426, `REC` :1428, `REC_SEQ` :1429, `recUrl` :1430, `PH_STOP` :1433, `PH_VOW` :1434, `PhonAudio` :1435, `PY_INIT` :1500, `PY_FIN` :1501, `pyBase` :1502, `pyIsSyl` :1503, `pySplitWord` :1508, `PY_CACHE` :1523, `pyAlign` :1524, `ipaOf` :1548, `phonOn` :1556, `phonText` :1558, `phonPick` :1580, `phonWord` :1596

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Bài hội thoại (1), Dữ liệu bài học (1)
- Khai báo: `SR` :1607, `Rec` :1608

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1757, `tokensEn` :1765, `isHan` :1766, `tokensZh` :1767, `stripTones` :1768, `lettersPy` :1769, `lcsInfo` :1770, `scoreOne` :1783, `evaluate` :1789, `PA_EN` :1826, `PA_EN_PAIR` :1866, `PA_ZH_INIT` :1887, `PA_ZH_FIN` :1899, `PA_TONE` :1907, `paLesson` :1911, `paAlign` :1913, `paG2P` :1927, `paPh` :1937, `paWordSim` :1938, `analyzeEn` :1945, `paPy` :1972, `PA_ZHMAP` :1980, `paZhMap` :1981, `analyzeZh` :1990, `paHtml` :2013, `missWords` :2022, `speakTip` :2030, `diffHtml` :2048, `grade` :2068, `gradeText` :2069

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2072, `lessonsOf` :2083, `groupOf` :2084, `curLesson` :2085, `curPron` :2086, `curLang` :2087, `pStepDone` :2091, `esc` :2099, `PASS` :2103, `lesReady` :2105, `pronReady` :2106, `lesDone` :2107, `pronDone` :2108, `LES_STEPS` :2112, `PRON_STEPS` :2112, `stepReady` :2113, `stepConf` :2118, `lesPct` :2119, `progBar` :2125, `confStepBtns` :2130, `finishBtn` :2136, `lesList` :2143, `pronList` :2144, `lesStarted` :2145, `pronStarted` :2146, `lesOpen` :2148, `pronOpen` :2149, `stepOpen` :2150, `pStepOpen` :2151, `findLes` :2152, `findPron` :2153, `toast` :2154, `lockStepBtns` :2160, `stepDone` :2163

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: features/auto-tr.js, i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `AutoTr` features/auto-tr.js:8, `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:498, `UI_LANGS` :2186, `I18N_SECS` :2192, `I18N` :2193

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Giọng đọc & phiên âm IPA/pinyin (3), Từ vựng theo chủ đề (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2244, `NB` :2315, `saveMenu` :2329, `nbSaveTo` :2338, `dictCard` :2343, `WordPop` :2363, `NBT` :2459, `nbState` :2467, `nbWords` :2468, `nbPron` :2472, `renderNotebook` :2473, `nbStart` :2535, `renderNbStudy` :2555, `nbLookup` :2587, `nbAct` :2598

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Khung trang & điều hướng (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2684, `newsUi` :2685, `newsAll` :2686, `newsTokens` :2687, `renderNews` :2695, `renderNewsArticle` :2720, `renderNewsPaste` :2742, `newsAct` :2754

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2791, `Hist` :2796, `histLabelDay` :2807, `renderHistory` :2811, `histAct` :2841

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2862, `routeVal` :2895, `routeUnitLessons` :2896, `routeNews` :2901, `routeStep` :2903, `routeHtml` :2913, `routeAct` :2935

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Dữ liệu bài học (6), Lịch & kế hoạch (5), Lịch sử học (3), Đọc báo song ngữ (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Phát âm & khẩu hình (2), Giao diện điện thoại & cài ứng dụng (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2951, `menuClear` :2954, `placeBack` :2965, `gateFix` :2989, `histTrack` :2995, `render` :3008, `SECTIONS` :3049, `secName` :3063, `header` :3064, `LANGS` :3081, `ICON_SEARCH` :3088, `searchChip` :3089, `homePlanChip` :3096, `REPEAT_NAMES` :3107, `ICON_GEAR` :3109, `SETG_ITEMS` :3110, `setgHtml` :3117, `fitMenu` :3234, `sidebar` :3236, `Route` :5206

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Dữ liệu bài học (5), Lưu trữ & tiện ích chung (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Gợi ý lộ trình (1), Hiệu ứng lá rơi (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3244, `renderHome` :3250, `WORK_SOON` :3275, `renderWorkHome` :3276, `HOME_QUOTES` :4687, `greeting` :4696, `renderLanding` :4697, `SECTION_DESC` :4727, `_I` :4728, `SECTION_ICONS` :4729

## Phát âm & khẩu hình  `[pron]`
- Ở: features/pron-ex.js, index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (23), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (13), Dữ liệu bài học (6), Khung trang & điều hướng (5), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Đa ngôn ngữ giao diện (1), Ghi âm micro (1)
- Khai báo: `PronEx` features/pron-ex.js:8, `voiceWarn` :3299, `renderPronHome` :3305, `renderPron` :3332, `exBtn` :3358, `renderPronListen` :3365, `MV_REST` :3380, `MV_SHAPES` :3381, `mvSeq` :3446, `mvTimeline` :3475, `mvEase` :3481, `mvAt` :3482, `lnTongue` :3495, `lnFocus` :3497, `mvSideLine` :3507, `lnMark` :3550, `mvSideLens` :3556, `mvLipsReal` :3564, `mvLipsInk` :3608, `MV_TONES` :3639, `mvTone` :3640, `MV` :3647, `mvKeyFrame` :3648, `mvLesson` :3649, `mvRenderCard` :3650, `mvDraw` :3669, `mvPlay` :3681, `renderPronTips` :3702, `shuffle` :3712, `pqStart` :3713, `renderPronQuiz` :3718, `renderPronSpeak` :3758, `micStatus` :3778

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3784, `lineHtml` :3815, `renderListen` :3827, `speakBlock` :3836, `renderPhrases` :3864, `renderRole` :3883, `renderNotes` :3933, `renderVocab` :3939, `playVocabFrom` :3949, `renderMicStates` :4347, `voicePicker` :4348, `itemByKey` :4357, `sayKey` :4382, `playAllFrom` :4395, `handleResult` :4403, `rpAdvance` :4434

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Giọng đọc & phiên âm IPA/pinyin (2), Bài hội thoại (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3961, `VT_PART` :3976, `vtState` :3977, `vtToday` :3983, `vtWeek` :3984, `vtKey` :3985, `vtStreak` :3986, `vtLevel` :3992, `vtAddXP` :3993, `vtLearned` :3997, `vtTopicDone` :3998, `VT_BADGES` :3999, `vtBadges` :4009, `vtItems` :4010, `vtStats` :4011, `renderVT` :4020, `renderVTTopic` :4041, `vtOrder` :4090, `vtQuizMake` :4091, `renderVTRank` :4100, `BOARD_CFG` :4120, `Board` :4121, `vtAct` :4150, `renderVocabSection` :4337

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, features/prof-edit.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (18), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (10), Khung trang & điều hướng (5), Trang chủ (5), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ProfEdit` features/prof-edit.js:5, `ACH_SECS` :4181, `ACH_LANG` :4191, `ACH_LIST` :4192, `achProg` :4209, `achState` :4210, `ACH` :4211, `achCheck` :4213, `achShowNext` :4227, `achSmallIcon` :4253, `achBigIcon` :4264, `profInitial` :4290, `renderProfile` :4291, `renderAchieve` :4316

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4643, `SEARCH_IDX` :4644, `buildSearch` :4645, `searchLessons` :4665, `searchHtml` :4678

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4746, `WD` :4747, `WD_S` :4748, `pad2` :4750, `ymd` :4751, `hhmm` :4752, `pd` :4753, `addDays` :4754, `wdIdx` :4755, `planItems` :4756, `planColor` :4757, `niceDate` :4758, `dayItems` :4759, `chip` :4763, `WEEK_HH` :4767, `renderPlan` :4768, `PRI` :4822, `priOf` :4823, `taskColor` :4824, `taskBadge` :4825, `dayTasks` :4830, `planDayPanel` :4838, `planForm` :4874, `planReadForm` :4892, `Plan` :4898, `pd2m` :4985, `m2hh` :4986, `showToast` :4988, `DRAG_ID` :4993, `PK_CAL` :5001, `PK_CLOCK` :5002, `pkLabel` :5003, `pickerHtml` :5007, `Picker` :5011, `enhanceSelects` :5135

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5148, `LEAF_COLORS` :5149, `Leaves` :5150, `leafBurst` :5182

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

## Chưa phân nhóm  `[?]`
- Ở: i18n/pron-l10n.js · Nếu tách: `(gán nhóm trong tools/modules.json)`
- Không gọi nhóm khác
- Khai báo: `PRON_GL` i18n/pron-l10n.js:1057

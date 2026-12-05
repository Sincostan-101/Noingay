# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 359 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/prof-edit.js, features/pron-ex.js, features/auto-tr.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (85), `esc` (63), `ui` (57), `render` (26), `saveStore` (25), `vtState` (16), `ICON_PLAY` (16), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `TTS` (12), `LESSONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :1001, `vocabOf` :1002, `lvTag` :1009, `LANG_INFO` :1016, `STEP_NAMES` :1020

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1023, `loadStore` :1024, `saveStore` :1025, `store` :1026, `applyTheme` :1029, `ICON_PLAY` :2170, `ICON_STOP` :2171, `ICON_MOON` :2172, `ICON_SUN` :2173, `ICON_CHEV` :2174, `ICON_TOMATO` :2175, `ICON_MUSIC` :2176, `ICON_MIC` :2177

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1038, `Chime` :1043, `POMO_MODES` :1089, `POMO_PRESETS` :1091, `POMO_LIMITS` :1097, `pomoMin` :1098, `todayStr` :1099, `Pomo` :1104, `pomoTip` :3171, `pomoSndHtml` :3181, `pomoHtml` :3196

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1166, `ALBUMS` :1167, `TRACKS` :1173, `RATES` :1193, `SOUNDS` :1195, `Sound` :1207, `Player` :1278, `fmtTime` :1348, `Viz` :1350, `vizHtml` :3098, `musicHtml` :3127

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1373, `muteForMic` :1374, `prog` :1375, `pprog` :1377, `TTS` :1380, `IPA_DICT` :1419, `REC_BASE` :1424, `REC` :1426, `REC_SEQ` :1427, `recUrl` :1428, `PH_STOP` :1431, `PH_VOW` :1432, `PhonAudio` :1433, `PY_INIT` :1498, `PY_FIN` :1499, `pyBase` :1500, `pyIsSyl` :1501, `pySplitWord` :1506, `PY_CACHE` :1521, `pyAlign` :1522, `ipaOf` :1546, `phonOn` :1554, `phonText` :1556, `phonPick` :1578, `phonWord` :1594

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1605, `Rec` :1606

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1755, `tokensEn` :1763, `isHan` :1764, `tokensZh` :1765, `stripTones` :1766, `lettersPy` :1767, `lcsInfo` :1768, `scoreOne` :1781, `evaluate` :1787, `PA_EN` :1824, `PA_EN_PAIR` :1864, `PA_ZH_INIT` :1885, `PA_ZH_FIN` :1897, `PA_TONE` :1905, `paLesson` :1909, `paAlign` :1911, `paG2P` :1925, `paPh` :1935, `paWordSim` :1936, `analyzeEn` :1943, `paPy` :1970, `PA_ZHMAP` :1978, `paZhMap` :1979, `analyzeZh` :1988, `paHtml` :2011, `missWords` :2020, `speakTip` :2028, `diffHtml` :2046, `grade` :2066, `gradeText` :2067

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2070, `lessonsOf` :2081, `groupOf` :2082, `curLesson` :2083, `curPron` :2084, `curLang` :2085, `pStepDone` :2089, `esc` :2097, `PASS` :2101, `lesReady` :2103, `pronReady` :2104, `lesDone` :2105, `pronDone` :2106, `LES_STEPS` :2110, `PRON_STEPS` :2110, `stepReady` :2111, `stepConf` :2116, `lesPct` :2117, `progBar` :2123, `confStepBtns` :2128, `finishBtn` :2134, `lesList` :2141, `pronList` :2142, `lesStarted` :2143, `pronStarted` :2144, `lesOpen` :2146, `pronOpen` :2147, `stepOpen` :2148, `pStepOpen` :2149, `findLes` :2150, `findPron` :2151, `toast` :2152, `lockStepBtns` :2158, `stepDone` :2161

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: features/auto-tr.js, i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `AutoTr` features/auto-tr.js:8, `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2184, `I18N_SECS` :2190, `I18N` :2191

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Từ vựng theo chủ đề (3), Giọng đọc & phiên âm IPA/pinyin (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2242, `NB` :2313, `saveMenu` :2327, `nbSaveTo` :2336, `dictCard` :2341, `WordPop` :2361, `NBT` :2457, `nbState` :2465, `nbWords` :2466, `nbPron` :2470, `renderNotebook` :2471, `nbStart` :2533, `renderNbStudy` :2553, `nbLookup` :2585, `nbAct` :2596

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Lịch & kế hoạch (2), Tra từ & sổ từ vựng (2), Phát âm & khẩu hình (1), Khung trang & điều hướng (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2682, `newsUi` :2683, `newsAll` :2684, `newsTokens` :2685, `renderNews` :2693, `renderNewsArticle` :2718, `renderNewsPaste` :2740, `newsAct` :2752

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2789, `Hist` :2794, `histLabelDay` :2805, `renderHistory` :2809, `histAct` :2839

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2860, `routeVal` :2893, `routeUnitLessons` :2894, `routeNews` :2899, `routeStep` :2901, `routeHtml` :2911, `routeAct` :2933

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Lịch sử học (3), Từ vựng theo chủ đề (3), Đọc báo song ngữ (3), Nhạc lofi & âm thanh (3), Thành tựu & hồ sơ (3), Phát âm & khẩu hình (2), Giao diện điện thoại & cài ứng dụng (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2949, `menuClear` :2952, `placeBack` :2963, `gateFix` :2987, `histTrack` :2993, `render` :3006, `SECTIONS` :3045, `secName` :3059, `header` :3060, `LANGS` :3077, `ICON_SEARCH` :3084, `searchChip` :3085, `homePlanChip` :3092, `REPEAT_NAMES` :3103, `ICON_GEAR` :3105, `SETG_ITEMS` :3106, `setgHtml` :3113, `fitMenu` :3230, `sidebar` :3232, `Route` :5202

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Dữ liệu bài học (5), Lưu trữ & tiện ích chung (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Lịch sử học (1), Từ vựng theo chủ đề (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3240, `renderHome` :3246, `WORK_SOON` :3271, `renderWorkHome` :3272, `HOME_QUOTES` :4683, `greeting` :4692, `renderLanding` :4693, `SECTION_DESC` :4723, `_I` :4724, `SECTION_ICONS` :4725

## Phát âm & khẩu hình  `[pron]`
- Ở: features/pron-ex.js, index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (23), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (13), Dữ liệu bài học (6), Khung trang & điều hướng (5), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `PronEx` features/pron-ex.js:8, `voiceWarn` :3295, `renderPronHome` :3301, `renderPron` :3328, `exBtn` :3354, `renderPronListen` :3361, `MV_REST` :3376, `MV_SHAPES` :3377, `mvSeq` :3442, `mvTimeline` :3471, `mvEase` :3477, `mvAt` :3478, `lnTongue` :3491, `lnFocus` :3493, `mvSideLine` :3503, `lnMark` :3546, `mvSideLens` :3552, `mvLipsReal` :3560, `mvLipsInk` :3604, `MV_TONES` :3635, `mvTone` :3636, `MV` :3643, `mvKeyFrame` :3644, `mvLesson` :3645, `mvRenderCard` :3646, `mvDraw` :3665, `mvPlay` :3677, `renderPronTips` :3698, `shuffle` :3708, `pqStart` :3709, `renderPronQuiz` :3714, `renderPronSpeak` :3754, `micStatus` :3774

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3780, `lineHtml` :3811, `renderListen` :3823, `speakBlock` :3832, `renderPhrases` :3860, `renderRole` :3879, `renderNotes` :3929, `renderVocab` :3935, `playVocabFrom` :3945, `renderMicStates` :4343, `voicePicker` :4344, `itemByKey` :4353, `sayKey` :4378, `playAllFrom` :4391, `handleResult` :4399, `rpAdvance` :4430

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Giọng đọc & phiên âm IPA/pinyin (2), Bài hội thoại (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3957, `VT_PART` :3972, `vtState` :3973, `vtToday` :3979, `vtWeek` :3980, `vtKey` :3981, `vtStreak` :3982, `vtLevel` :3988, `vtAddXP` :3989, `vtLearned` :3993, `vtTopicDone` :3994, `VT_BADGES` :3995, `vtBadges` :4005, `vtItems` :4006, `vtStats` :4007, `renderVT` :4016, `renderVTTopic` :4037, `vtOrder` :4086, `vtQuizMake` :4087, `renderVTRank` :4096, `BOARD_CFG` :4116, `Board` :4117, `vtAct` :4146, `renderVocabSection` :4333

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, features/prof-edit.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (18), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (10), Khung trang & điều hướng (5), Trang chủ (5), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ProfEdit` features/prof-edit.js:5, `ACH_SECS` :4177, `ACH_LANG` :4187, `ACH_LIST` :4188, `achProg` :4205, `achState` :4206, `ACH` :4207, `achCheck` :4209, `achShowNext` :4223, `achSmallIcon` :4249, `achBigIcon` :4260, `profInitial` :4286, `renderProfile` :4287, `renderAchieve` :4312

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4639, `SEARCH_IDX` :4640, `buildSearch` :4641, `searchLessons` :4661, `searchHtml` :4674

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4742, `WD` :4743, `WD_S` :4744, `pad2` :4746, `ymd` :4747, `hhmm` :4748, `pd` :4749, `addDays` :4750, `wdIdx` :4751, `planItems` :4752, `planColor` :4753, `niceDate` :4754, `dayItems` :4755, `chip` :4759, `WEEK_HH` :4763, `renderPlan` :4764, `PRI` :4818, `priOf` :4819, `taskColor` :4820, `taskBadge` :4821, `dayTasks` :4826, `planDayPanel` :4834, `planForm` :4870, `planReadForm` :4888, `Plan` :4894, `pd2m` :4981, `m2hh` :4982, `showToast` :4984, `DRAG_ID` :4989, `PK_CAL` :4997, `PK_CLOCK` :4998, `pkLabel` :4999, `pickerHtml` :5003, `Picker` :5007, `enhanceSelects` :5131

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5144, `LEAF_COLORS` :5145, `Leaves` :5146, `leafBurst` :5178

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

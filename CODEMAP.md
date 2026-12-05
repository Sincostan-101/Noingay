# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 353 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (83), `esc` (62), `ui` (54), `saveStore` (24), `render` (23), `ICON_PLAY` (16), `vtState` (15), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :992, `vocabOf` :993, `lvTag` :1000, `LANG_INFO` :1007, `STEP_NAMES` :1011

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1014, `loadStore` :1015, `saveStore` :1016, `store` :1017, `applyTheme` :1020, `ICON_PLAY` :2161, `ICON_STOP` :2162, `ICON_MOON` :2163, `ICON_SUN` :2164, `ICON_CHEV` :2165, `ICON_TOMATO` :2166, `ICON_MUSIC` :2167, `ICON_MIC` :2168

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1029, `Chime` :1034, `POMO_MODES` :1080, `POMO_PRESETS` :1082, `POMO_LIMITS` :1088, `pomoMin` :1089, `todayStr` :1090, `Pomo` :1095, `pomoTip` :3157, `pomoSndHtml` :3167, `pomoHtml` :3182

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1157, `ALBUMS` :1158, `TRACKS` :1164, `RATES` :1184, `SOUNDS` :1186, `Sound` :1198, `Player` :1269, `fmtTime` :1339, `Viz` :1341, `vizHtml` :3084, `musicHtml` :3113

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1364, `muteForMic` :1365, `prog` :1366, `pprog` :1368, `TTS` :1371, `IPA_DICT` :1410, `REC_BASE` :1415, `REC` :1417, `REC_SEQ` :1418, `recUrl` :1419, `PH_STOP` :1422, `PH_VOW` :1423, `PhonAudio` :1424, `PY_INIT` :1489, `PY_FIN` :1490, `pyBase` :1491, `pyIsSyl` :1492, `pySplitWord` :1497, `PY_CACHE` :1512, `pyAlign` :1513, `ipaOf` :1537, `phonOn` :1545, `phonText` :1547, `phonPick` :1569, `phonWord` :1585

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Dữ liệu bài học (1), Bài hội thoại (1)
- Khai báo: `SR` :1596, `Rec` :1597

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1746, `tokensEn` :1754, `isHan` :1755, `tokensZh` :1756, `stripTones` :1757, `lettersPy` :1758, `lcsInfo` :1759, `scoreOne` :1772, `evaluate` :1778, `PA_EN` :1815, `PA_EN_PAIR` :1855, `PA_ZH_INIT` :1876, `PA_ZH_FIN` :1888, `PA_TONE` :1896, `paLesson` :1900, `paAlign` :1902, `paG2P` :1916, `paPh` :1926, `paWordSim` :1927, `analyzeEn` :1934, `paPy` :1961, `PA_ZHMAP` :1969, `paZhMap` :1970, `analyzeZh` :1979, `paHtml` :2002, `missWords` :2011, `speakTip` :2019, `diffHtml` :2037, `grade` :2057, `gradeText` :2058

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2061, `lessonsOf` :2072, `groupOf` :2073, `curLesson` :2074, `curPron` :2075, `curLang` :2076, `pStepDone` :2080, `esc` :2088, `PASS` :2092, `lesReady` :2094, `pronReady` :2095, `lesDone` :2096, `pronDone` :2097, `LES_STEPS` :2101, `PRON_STEPS` :2101, `stepReady` :2102, `stepConf` :2107, `lesPct` :2108, `progBar` :2114, `confStepBtns` :2119, `finishBtn` :2125, `lesList` :2132, `pronList` :2133, `lesStarted` :2134, `pronStarted` :2135, `lesOpen` :2137, `pronOpen` :2138, `stepOpen` :2139, `pStepOpen` :2140, `findLes` :2141, `findPron` :2142, `toast` :2143, `lockStepBtns` :2149, `stepDone` :2152

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2175, `I18N_SECS` :2181, `I18N` :2182

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Giọng đọc & phiên âm IPA/pinyin (3), Từ vựng theo chủ đề (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2230, `NB` :2301, `saveMenu` :2315, `nbSaveTo` :2324, `dictCard` :2329, `WordPop` :2349, `NBT` :2443, `nbState` :2451, `nbWords` :2452, `nbPron` :2456, `renderNotebook` :2457, `nbStart` :2519, `renderNbStudy` :2539, `nbLookup` :2571, `nbAct` :2582

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Tra từ & sổ từ vựng (2), Lịch & kế hoạch (2), Phát âm & khẩu hình (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2668, `newsUi` :2669, `newsAll` :2670, `newsTokens` :2671, `renderNews` :2679, `renderNewsArticle` :2704, `renderNewsPaste` :2726, `newsAct` :2738

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2775, `Hist` :2780, `histLabelDay` :2791, `renderHistory` :2795, `histAct` :2825

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2846, `routeVal` :2879, `routeUnitLessons` :2880, `routeNews` :2885, `routeStep` :2887, `routeHtml` :2897, `routeAct` :2919

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Đọc báo song ngữ (3), Lịch sử học (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Giao diện điện thoại & cài ứng dụng (2), Phát âm & khẩu hình (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2935, `menuClear` :2938, `placeBack` :2949, `gateFix` :2973, `histTrack` :2979, `render` :2992, `SECTIONS` :3031, `secName` :3045, `header` :3046, `LANGS` :3063, `ICON_SEARCH` :3070, `searchChip` :3071, `homePlanChip` :3078, `REPEAT_NAMES` :3089, `ICON_GEAR` :3091, `SETG_ITEMS` :3092, `setgHtml` :3099, `fitMenu` :3216, `sidebar` :3218, `Route` :5189

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Dữ liệu bài học (5), Lưu trữ & tiện ích chung (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Hiệu ứng lá rơi (1), Gợi ý lộ trình (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3226, `renderHome` :3232, `WORK_SOON` :3257, `renderWorkHome` :3258, `HOME_QUOTES` :4671, `greeting` :4680, `renderLanding` :4681, `SECTION_DESC` :4711, `_I` :4712, `SECTION_ICONS` :4713

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3281, `renderPronHome` :3287, `renderPron` :3314, `exBtn` :3340, `renderPronListen` :3347, `MV_REST` :3362, `MV_SHAPES` :3363, `mvSeq` :3428, `mvTimeline` :3457, `mvEase` :3463, `mvAt` :3464, `lnTongue` :3477, `lnFocus` :3479, `mvSideLine` :3489, `lnMark` :3532, `mvSideLens` :3538, `mvLipsReal` :3546, `mvLipsInk` :3590, `MV_TONES` :3621, `mvTone` :3622, `MV` :3629, `mvKeyFrame` :3630, `mvLesson` :3631, `mvRenderCard` :3632, `mvDraw` :3651, `mvPlay` :3663, `renderPronTips` :3684, `shuffle` :3694, `pqStart` :3695, `renderPronQuiz` :3700, `renderPronSpeak` :3740, `micStatus` :3760

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3766, `lineHtml` :3797, `renderListen` :3809, `speakBlock` :3818, `renderPhrases` :3846, `renderRole` :3865, `renderNotes` :3915, `renderVocab` :3921, `playVocabFrom` :3931, `renderMicStates` :4331, `voicePicker` :4332, `itemByKey` :4341, `sayKey` :4366, `playAllFrom` :4379, `handleResult` :4387, `rpAdvance` :4418

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3943, `VT_PART` :3958, `vtState` :3959, `vtToday` :3965, `vtWeek` :3966, `vtKey` :3967, `vtStreak` :3968, `vtLevel` :3974, `vtAddXP` :3975, `vtLearned` :3979, `vtTopicDone` :3980, `VT_BADGES` :3981, `vtBadges` :3991, `vtItems` :3992, `vtStats` :3993, `renderVT` :4002, `renderVTTopic` :4023, `vtOrder` :4072, `vtQuizMake` :4073, `renderVTRank` :4082, `BOARD_CFG` :4102, `Board` :4103, `vtAct` :4132, `renderVocabSection` :4321

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (13), Từ vựng theo chủ đề (9), Lưu trữ & tiện ích chung (8), Trang chủ (5), Khung trang & điều hướng (3), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `ACH_SECS` :4163, `ACH_LANG` :4173, `ACH_LIST` :4174, `achProg` :4191, `achState` :4192, `ACH` :4193, `achCheck` :4195, `achShowNext` :4209, `achSmallIcon` :4235, `achBigIcon` :4246, `profInitial` :4272, `renderProfile` :4273, `renderAchieve` :4300

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4627, `SEARCH_IDX` :4628, `buildSearch` :4629, `searchLessons` :4649, `searchHtml` :4662

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4729, `WD` :4730, `WD_S` :4731, `pad2` :4733, `ymd` :4734, `hhmm` :4735, `pd` :4736, `addDays` :4737, `wdIdx` :4738, `planItems` :4739, `planColor` :4740, `niceDate` :4741, `dayItems` :4742, `chip` :4746, `WEEK_HH` :4750, `renderPlan` :4751, `PRI` :4805, `priOf` :4806, `taskColor` :4807, `taskBadge` :4808, `dayTasks` :4813, `planDayPanel` :4821, `planForm` :4857, `planReadForm` :4875, `Plan` :4881, `pd2m` :4968, `m2hh` :4969, `showToast` :4971, `DRAG_ID` :4976, `PK_CAL` :4984, `PK_CLOCK` :4985, `pkLabel` :4986, `pickerHtml` :4990, `Picker` :4994, `enhanceSelects` :5118

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5131, `LEAF_COLORS` :5132, `Leaves` :5133, `leafBurst` :5165

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

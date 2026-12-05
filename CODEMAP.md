# Bản đồ code SFY

> Tự sinh bởi `python3 tools/codemap.py`. Chạy lại sau mỗi lần thêm hoặc đổi tên hàm.
> Sơ đồ tương tác: https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf

Tổng: 357 khai báo cấp cao, 23 nhóm. File: index.html (khung, CSS, logic) + data/lessons.js, data/pron.js, data/vocab-work.js, data/ipa.js, i18n/strings.js, data/news.js, data/vocab-topics.js, features/cropper.js, features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/name-color.js, features/prof-edit.js, features/today.js, mobile/mobile.js (dữ liệu, nạp trước).

## Nút trung tâm (sửa cẩn thận, nhiều chỗ phụ thuộc)
`store` (85), `esc` (63), `ui` (56), `saveStore` (25), `render` (25), `vtState` (16), `ICON_PLAY` (16), `PRON` (14), `ymd` (14), `VT_TOPICS` (13), `LESSONS` (12), `SECTIONS` (12)

## Dữ liệu bài học  `[data]`
- Ở: data/lessons.js, data/pron.js, data/vocab-work.js, index.html · Nếu tách: `đã tách: data/lessons.js, data/pron.js, data/vocab-work.js`
- Không gọi nhóm khác
- Khai báo: `LESSONS` data/lessons.js:4, `UNITS` data/lessons.js:1650, `LESSON_ORDER` data/lessons.js:1663, `snd` data/pron.js:4, `PRON_RAW` data/pron.js:5, `pItem` data/pron.js:252, `PRON_GROUPS` data/pron.js:259, `PRON` data/pron.js:259, `PSTEP_NAMES` data/pron.js:281, `VOCAB_RAW` data/vocab-work.js:4, `VOCAB_LV` data/vocab-work.js:48, `WORK_INDS` data/vocab-work.js:92, `WORK_EN` data/vocab-work.js:96, `WORK_ZH` data/vocab-work.js:170, `WORK_VOCAB` data/vocab-work.js:244, `VOCAB` :998, `vocabOf` :999, `lvTag` :1006, `LANG_INFO` :1013, `STEP_NAMES` :1017

## Lưu trữ & tiện ích chung  `[core]`
- Ở: index.html · Nếu tách: `core/store.js, core/utils.js`
- Không gọi nhóm khác
- Khai báo: `STORE_KEY` :1020, `loadStore` :1021, `saveStore` :1022, `store` :1023, `applyTheme` :1026, `ICON_PLAY` :2167, `ICON_STOP` :2168, `ICON_MOON` :2169, `ICON_SUN` :2170, `ICON_CHEV` :2171, `ICON_TOMATO` :2172, `ICON_MUSIC` :2173, `ICON_MIC` :2174

## Pomodoro & chuông  `[pomo]`
- Ở: index.html · Nếu tách: `features/pomodoro.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Tiến độ bài học (3), Nhạc lofi & âm thanh (1), Khung trang & điều hướng (1)
- Khai báo: `CHIMES` :1035, `Chime` :1040, `POMO_MODES` :1086, `POMO_PRESETS` :1088, `POMO_LIMITS` :1094, `pomoMin` :1095, `todayStr` :1096, `Pomo` :1101, `pomoTip` :3165, `pomoSndHtml` :3175, `pomoHtml` :3190

## Nhạc lofi & âm thanh  `[music]`
- Ở: index.html · Nếu tách: `features/music.js`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (3), Khung trang & điều hướng (2)
- Khai báo: `LOFI_ARTIST` :1163, `ALBUMS` :1164, `TRACKS` :1170, `RATES` :1190, `SOUNDS` :1192, `Sound` :1204, `Player` :1275, `fmtTime` :1345, `Viz` :1347, `vizHtml` :3092, `musicHtml` :3121

## Giọng đọc & phiên âm IPA/pinyin  `[tts]`
- Ở: data/ipa.js, index.html · Nếu tách: `speech/tts.js, speech/phonetics.js (IPA đã tách: data/ipa.js)`
- Gọi sang: Lưu trữ & tiện ích chung (5), Tiến độ bài học (5), Bài hội thoại (2), Nhạc lofi & âm thanh (1), Dữ liệu bài học (1), Chấm điểm & phân tích phát âm (1), Khung trang & điều hướng (1)
- Khai báo: `IPA_SRC` data/ipa.js:4, `IS_COCCOC` :1370, `muteForMic` :1371, `prog` :1372, `pprog` :1374, `TTS` :1377, `IPA_DICT` :1416, `REC_BASE` :1421, `REC` :1423, `REC_SEQ` :1424, `recUrl` :1425, `PH_STOP` :1428, `PH_VOW` :1429, `PhonAudio` :1430, `PY_INIT` :1495, `PY_FIN` :1496, `pyBase` :1497, `pyIsSyl` :1498, `pySplitWord` :1503, `PY_CACHE` :1518, `pyAlign` :1519, `ipaOf` :1543, `phonOn` :1551, `phonText` :1553, `phonPick` :1575, `phonWord` :1591

## Ghi âm micro  `[rec]`
- Ở: index.html · Nếu tách: `speech/recorder.js`
- Gọi sang: Bài hội thoại (1), Dữ liệu bài học (1)
- Khai báo: `SR` :1602, `Rec` :1603

## Chấm điểm & phân tích phát âm  `[score]`
- Ở: index.html · Nếu tách: `speech/scoring.js, speech/analysis.js`
- Gọi sang: Giọng đọc & phiên âm IPA/pinyin (7), Dữ liệu bài học (6), Tiến độ bài học (3), Từ vựng theo chủ đề (1)
- Khai báo: `expandEn` :1752, `tokensEn` :1760, `isHan` :1761, `tokensZh` :1762, `stripTones` :1763, `lettersPy` :1764, `lcsInfo` :1765, `scoreOne` :1778, `evaluate` :1784, `PA_EN` :1821, `PA_EN_PAIR` :1861, `PA_ZH_INIT` :1882, `PA_ZH_FIN` :1894, `PA_TONE` :1902, `paLesson` :1906, `paAlign` :1908, `paG2P` :1922, `paPh` :1932, `paWordSim` :1933, `analyzeEn` :1940, `paPy` :1967, `PA_ZHMAP` :1975, `paZhMap` :1976, `analyzeZh` :1985, `paHtml` :2008, `missWords` :2017, `speakTip` :2025, `diffHtml` :2043, `grade` :2063, `gradeText` :2064

## Tiến độ bài học  `[prog]`
- Ở: index.html · Nếu tách: `core/progress.js`
- Gọi sang: Lưu trữ & tiện ích chung (9), Dữ liệu bài học (8), Giọng đọc & phiên âm IPA/pinyin (2)
- Khai báo: `ui` :2067, `lessonsOf` :2078, `groupOf` :2079, `curLesson` :2080, `curPron` :2081, `curLang` :2082, `pStepDone` :2086, `esc` :2094, `PASS` :2098, `lesReady` :2100, `pronReady` :2101, `lesDone` :2102, `pronDone` :2103, `LES_STEPS` :2107, `PRON_STEPS` :2107, `stepReady` :2108, `stepConf` :2113, `lesPct` :2114, `progBar` :2120, `confStepBtns` :2125, `finishBtn` :2131, `lesList` :2138, `pronList` :2139, `lesStarted` :2140, `pronStarted` :2141, `lesOpen` :2143, `pronOpen` :2144, `stepOpen` :2145, `pStepOpen` :2146, `findLes` :2147, `findPron` :2148, `toast` :2149, `lockStepBtns` :2155, `stepDone` :2158

## Đa ngôn ngữ giao diện  `[i18n]`
- Ở: i18n/strings.js, index.html · Nếu tách: `bảng dịch đã tách: i18n/strings.js; logic còn lại → core/i18n.js`
- Gọi sang: Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1)
- Khai báo: `I18N_DICT` i18n/strings.js:4, `I18N_RX` i18n/strings.js:413, `UI_LANGS` :2181, `I18N_SECS` :2187, `I18N` :2188

## Tra từ & sổ từ vựng  `[nb]`
- Ở: index.html · Nếu tách: `features/notebook.js, features/dict.js`
- Gọi sang: Lưu trữ & tiện ích chung (17), Tiến độ bài học (8), Dữ liệu bài học (4), Giọng đọc & phiên âm IPA/pinyin (3), Từ vựng theo chủ đề (3), Khung trang & điều hướng (3), Lịch sử học (2), Đa ngôn ngữ giao diện (1), Lịch & kế hoạch (1), Phát âm & khẩu hình (1)
- Khai báo: `Dict` :2236, `NB` :2307, `saveMenu` :2321, `nbSaveTo` :2330, `dictCard` :2335, `WordPop` :2355, `NBT` :2451, `nbState` :2459, `nbWords` :2460, `nbPron` :2464, `renderNotebook` :2465, `nbStart` :2527, `renderNbStudy` :2547, `nbLookup` :2579, `nbAct` :2590

## Đọc báo song ngữ  `[news]`
- Ở: data/news.js, index.html · Nếu tách: `features/news.js (bài báo đã tách: data/news.js)`
- Gọi sang: Lưu trữ & tiện ích chung (6), Tiến độ bài học (4), Lịch & kế hoạch (2), Tra từ & sổ từ vựng (2), Phát âm & khẩu hình (1), Lịch sử học (1), Giọng đọc & phiên âm IPA/pinyin (1), Khung trang & điều hướng (1)
- Khai báo: `NEWS` data/news.js:4, `newsState` :2676, `newsUi` :2677, `newsAll` :2678, `newsTokens` :2679, `renderNews` :2687, `renderNewsArticle` :2712, `renderNewsPaste` :2734, `newsAct` :2746

## Lịch sử học  `[hist]`
- Ở: index.html · Nếu tách: `features/history.js`
- Gọi sang: Lịch & kế hoạch (5), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (4), Tiến độ bài học (3)
- Khai báo: `HIST_KINDS` :2783, `Hist` :2788, `histLabelDay` :2799, `renderHistory` :2803, `histAct` :2833

## Gợi ý lộ trình  `[route]`
- Ở: index.html · Nếu tách: `features/routes.js`
- Gọi sang: Tiến độ bài học (5), Dữ liệu bài học (4), Lưu trữ & tiện ích chung (3), Đọc báo song ngữ (2), Từ vựng theo chủ đề (2), Tra từ & sổ từ vựng (1), Khung trang & điều hướng (1)
- Khai báo: `ROUTES` :2854, `routeVal` :2887, `routeUnitLessons` :2888, `routeNews` :2893, `routeStep` :2895, `routeHtml` :2905, `routeAct` :2927

## Khung trang & điều hướng  `[shell]`
- Ở: index.html · Nếu tách: `app/render.js, app/router.js, app/header.js`
- Gọi sang: Tiến độ bài học (20), Lưu trữ & tiện ích chung (8), Trang chủ (7), Lịch & kế hoạch (5), Dữ liệu bài học (4), Lịch sử học (3), Đọc báo song ngữ (3), Từ vựng theo chủ đề (3), Thành tựu & hồ sơ (3), Nhạc lofi & âm thanh (3), Phát âm & khẩu hình (2), Giao diện điện thoại & cài ứng dụng (2), Đa ngôn ngữ giao diện (2), Giọng đọc & phiên âm IPA/pinyin (1), Bài hội thoại (1), Pomodoro & chuông (1), Tìm kiếm (1)
- Khai báo: `LOGO_INTRO` :2943, `menuClear` :2946, `placeBack` :2957, `gateFix` :2981, `histTrack` :2987, `render` :3000, `SECTIONS` :3039, `secName` :3053, `header` :3054, `LANGS` :3071, `ICON_SEARCH` :3078, `searchChip` :3079, `homePlanChip` :3086, `REPEAT_NAMES` :3097, `ICON_GEAR` :3099, `SETG_ITEMS` :3100, `setgHtml` :3107, `fitMenu` :3224, `sidebar` :3226, `Route` :5196

## Trang chủ  `[home]`
- Ở: features/today.js, index.html · Nếu tách: `pages/home.js`
- Gọi sang: Tiến độ bài học (19), Khung trang & điều hướng (7), Lưu trữ & tiện ích chung (5), Dữ liệu bài học (5), Lịch & kế hoạch (4), Phát âm & khẩu hình (2), Từ vựng theo chủ đề (1), Lịch sử học (1), Gợi ý lộ trình (1), Hiệu ứng lá rơi (1)
- Khai báo: `Today` features/today.js:9, `renderComing` :3234, `renderHome` :3240, `WORK_SOON` :3265, `renderWorkHome` :3266, `HOME_QUOTES` :4677, `greeting` :4686, `renderLanding` :4687, `SECTION_DESC` :4717, `_I` :4718, `SECTION_ICONS` :4719

## Phát âm & khẩu hình  `[pron]`
- Ở: index.html · Nếu tách: `pages/pron.js, pages/mouth-anim.js`
- Gọi sang: Tiến độ bài học (22), Lưu trữ & tiện ích chung (15), Giọng đọc & phiên âm IPA/pinyin (12), Dữ liệu bài học (6), Khung trang & điều hướng (4), Bài hội thoại (2), Chấm điểm & phân tích phát âm (2), Ghi âm micro (1)
- Khai báo: `voiceWarn` :3289, `renderPronHome` :3295, `renderPron` :3322, `exBtn` :3348, `renderPronListen` :3355, `MV_REST` :3370, `MV_SHAPES` :3371, `mvSeq` :3436, `mvTimeline` :3465, `mvEase` :3471, `mvAt` :3472, `lnTongue` :3485, `lnFocus` :3487, `mvSideLine` :3497, `lnMark` :3540, `mvSideLens` :3546, `mvLipsReal` :3554, `mvLipsInk` :3598, `MV_TONES` :3629, `mvTone` :3630, `MV` :3637, `mvKeyFrame` :3638, `mvLesson` :3639, `mvRenderCard` :3640, `mvDraw` :3659, `mvPlay` :3671, `renderPronTips` :3692, `shuffle` :3702, `pqStart` :3703, `renderPronQuiz` :3708, `renderPronSpeak` :3748, `micStatus` :3768

## Bài hội thoại  `[les]`
- Ở: index.html · Nếu tách: `pages/lesson.js`
- Gọi sang: Tiến độ bài học (36), Lưu trữ & tiện ích chung (20), Giọng đọc & phiên âm IPA/pinyin (19), Chấm điểm & phân tích phát âm (6), Khung trang & điều hướng (6), Dữ liệu bài học (4), Phát âm & khẩu hình (3), Ghi âm micro (1), Từ vựng theo chủ đề (1)
- Khai báo: `renderLesson` :3774, `lineHtml` :3805, `renderListen` :3817, `speakBlock` :3826, `renderPhrases` :3854, `renderRole` :3873, `renderNotes` :3923, `renderVocab` :3929, `playVocabFrom` :3939, `renderMicStates` :4337, `voicePicker` :4338, `itemByKey` :4347, `sayKey` :4372, `playAllFrom` :4385, `handleResult` :4393, `rpAdvance` :4424

## Từ vựng theo chủ đề  `[vt]`
- Ở: data/vocab-topics.js, index.html · Nếu tách: `pages/vocab-topics.js (dữ liệu đã tách: data/vocab-topics.js)`
- Gọi sang: Lưu trữ & tiện ích chung (11), Tiến độ bài học (11), Phát âm & khẩu hình (7), Dữ liệu bài học (4), Tra từ & sổ từ vựng (2), Bài hội thoại (2), Giọng đọc & phiên âm IPA/pinyin (2), Khung trang & điều hướng (2), Lịch sử học (1)
- Khai báo: `VT_RAW` data/vocab-topics.js:4, `VT_TOPICS` :3951, `VT_PART` :3966, `vtState` :3967, `vtToday` :3973, `vtWeek` :3974, `vtKey` :3975, `vtStreak` :3976, `vtLevel` :3982, `vtAddXP` :3983, `vtLearned` :3987, `vtTopicDone` :3988, `VT_BADGES` :3989, `vtBadges` :3999, `vtItems` :4000, `vtStats` :4001, `renderVT` :4010, `renderVTTopic` :4031, `vtOrder` :4080, `vtQuizMake` :4081, `renderVTRank` :4090, `BOARD_CFG` :4110, `Board` :4111, `vtAct` :4140, `renderVocabSection` :4327

## Thành tựu & hồ sơ  `[ach]`
- Ở: features/avatar-bgs.js, features/avatar-frames.js, features/avatar.js, features/cover.js, features/cropper.js, features/name-color.js, features/prof-edit.js, index.html · Nếu tách: `pages/profile.js`
- Gọi sang: Tiến độ bài học (18), Lưu trữ & tiện ích chung (11), Từ vựng theo chủ đề (10), Trang chủ (5), Khung trang & điều hướng (5), Dữ liệu bài học (2), Lịch sử học (1), Pomodoro & chuông (1)
- Khai báo: `AvBgs` features/avatar-bgs.js:5, `AvFrames` features/avatar-frames.js:7, `Avatar` features/avatar.js:8, `Cover` features/cover.js:6, `Cropper` features/cropper.js:6, `NameColor` features/name-color.js:5, `ProfEdit` features/prof-edit.js:5, `ACH_SECS` :4171, `ACH_LANG` :4181, `ACH_LIST` :4182, `achProg` :4199, `achState` :4200, `ACH` :4201, `achCheck` :4203, `achShowNext` :4217, `achSmallIcon` :4243, `achBigIcon` :4254, `profInitial` :4280, `renderProfile` :4281, `renderAchieve` :4306

## Tìm kiếm  `[search]`
- Ở: index.html · Nếu tách: `features/search.js`
- Gọi sang: Dữ liệu bài học (4), Khung trang & điều hướng (2), Lưu trữ & tiện ích chung (1), Tiến độ bài học (1)
- Khai báo: `normVi` :4633, `SEARCH_IDX` :4634, `buildSearch` :4635, `searchLessons` :4655, `searchHtml` :4668

## Lịch & kế hoạch  `[plan]`
- Ở: index.html · Nếu tách: `pages/plan.js, ui/picker.js`
- Gọi sang: Tiến độ bài học (10), Lưu trữ & tiện ích chung (4), Khung trang & điều hướng (3), Hiệu ứng lá rơi (2), Pomodoro & chuông (1)
- Khai báo: `PLAN_COLORS` :4736, `WD` :4737, `WD_S` :4738, `pad2` :4740, `ymd` :4741, `hhmm` :4742, `pd` :4743, `addDays` :4744, `wdIdx` :4745, `planItems` :4746, `planColor` :4747, `niceDate` :4748, `dayItems` :4749, `chip` :4753, `WEEK_HH` :4757, `renderPlan` :4758, `PRI` :4812, `priOf` :4813, `taskColor` :4814, `taskBadge` :4815, `dayTasks` :4820, `planDayPanel` :4828, `planForm` :4864, `planReadForm` :4882, `Plan` :4888, `pd2m` :4975, `m2hh` :4976, `showToast` :4978, `DRAG_ID` :4983, `PK_CAL` :4991, `PK_CLOCK` :4992, `pkLabel` :4993, `pickerHtml` :4997, `Picker` :5001, `enhanceSelects` :5125

## Hiệu ứng lá rơi  `[leaf]`
- Ở: index.html · Nếu tách: `ui/leaves.js`
- Gọi sang: Lưu trữ & tiện ích chung (1)
- Khai báo: `LEAF_SVG` :5138, `LEAF_COLORS` :5139, `Leaves` :5140, `leafBurst` :5172

## Giao diện điện thoại & cài ứng dụng  `[mobile]`
- Ở: mobile/mobile.js · Nếu tách: `đã tách: mobile/mobile.js, mobile/mobile.css, sw.js, manifest.webmanifest`
- Gọi sang: Tiến độ bài học (8), Khung trang & điều hướng (4), Trang chủ (3), Lưu trữ & tiện ích chung (2), Dữ liệu bài học (2)
- Khai báo: `Mobile` mobile/mobile.js:9

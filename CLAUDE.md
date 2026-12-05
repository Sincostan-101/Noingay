# Study for yourself (SFY): ghi chú dự án

Web học **giao tiếp** ngoại ngữ cho người Việt. Bắt đầu với **Luyện nói** (tiếng Anh + tiếng Trung), sau đó mở rộng sang các phần khác.

- Web chạy tại: https://sincostan-101.github.io/Noingay/ (GitHub Pages, nhánh `gh-pages`, thư mục gốc)
- **Đọc `CODEMAP.md` trước khi sửa**: bản đồ mọi nhóm chức năng, hàm nào ở file nào dòng nào, nhóm nào gọi nhóm nào. Dùng nó để tìm đúng chỗ thay vì đọc lại chat cũ.
- Code: `index.html` (khung, CSS, logic) + dữ liệu tách riêng trong `data/` (bài học, phát âm, từ vựng, IPA, báo, từ vựng chủ đề) và `i18n/strings.js` (câu dịch giao diện). Các file dữ liệu là script thường, nạp trước script chính, khai báo `const` dùng chung (không cần máy chủ, không cần build).
- Sửa nội dung bài học, từ vựng, bản dịch: sửa trong `data/` hoặc `i18n/`, không sửa index.html.
- **Quy tắc dịch (05/12/2026, theo yêu cầu):** mỗi khi làm tính năng mới hoặc thêm chữ giao diện, phải thêm luôn bản dịch tiếng Anh và tiếng Trung vào `i18n/strings.js` (I18N_DICT cho câu cố định, I18N_RX cho câu có số/tên) trong cùng lần sửa, rồi kiểm tra bằng giao diện English: quét text node còn dấu tiếng Việt. Chỉ nội dung bài học được phép còn tiếng Việt.
- Trước mỗi lần đẩy lên: chạy `python3 tools/codemap.py` (cập nhật CODEMAP.md và mã `?v=` để trình duyệt tải bản mới). Hàm mới: gán nhóm trong `tools/modules.json`.
- Mỗi lần sửa xong: commit lên nhánh `gh-pages` là web tự cập nhật sau khoảng 1 phút.

## Định hướng sản phẩm
- Học **giao tiếp trước**, ngữ pháp và kiến thức học thuật **sau** (phần "Vì sao nói vậy?" chỉ mở khi đã đóng vai xong).
- Ngôn ngữ đầu tiên: **tiếng Anh** và **tiếng Trung**. Làm tốt rồi mới thêm ngôn ngữ khác.
- Đối tượng: người muốn **nói được ngoại ngữ** trong tình huống thật.
- Đối thủ đã phân tích: Baolingo (truyện tiếng Trung có tranh tĩnh, nặng HSK), Corodomo (học qua video thật, khó với người mới). Hướng của mình: truyện tình huống đời thường theo dạng phim dài kỳ, nhân vật cố định, có đóng vai; cùng một bộ truyện dịch ra nhiều ngôn ngữ.

## Đã làm (tính đến 14/11/2026)
- 10 bài Luyện nói (5 Anh, 5 Trung): làm quen, gọi món, hỏi đường/mặc cả, mua sắm, khách sạn.
- Mỗi bài có 4 bước: Nghe hội thoại → Câu then chốt (micro chấm điểm) → Đóng vai → Vì sao nói vậy?
- Đọc to bằng giọng của trình duyệt, có ô **chọn giọng đọc**. Nhận giọng nói bằng Web Speech API. Ai không dùng được micro thì gõ câu trả lời (tiếng Trung gõ chữ Hán hoặc bính âm không dấu).
- Lưu tiến độ, lựa chọn giọng đọc và chế độ sáng/tối trong localStorage.
- Giao diện:
  - Tên web **Study for yourself**, logo tạm là ô chữ **SFY** (logo thật sẽ thiết kế sau, dựa trên 3 chữ SFY).
  - Màu: nền **trắng ngả vàng** (#faf1d9), các ô và nút **xanh lá nhạt**. Có nút **Ban đêm** (nền tối xanh rêu). Đã chặn trình duyệt tự ép chế độ tối.
  - Thanh trên cùng: logo bên trái, tên phần học ("Luyện nói") ở giữa, chọn ngôn ngữ và nút Ban đêm bên phải.
  - **Mục lục** (› MỤC LỤC) nằm dưới logo, bấm vào thì mở **theo hàng ngang** với hiệu ứng sóng. Mục lục không đẩy và không đè lên nội dung. Gồm: Luyện nói, Học qua truyện, Luyện nghe, Từ vựng, Ngữ pháp (các mục sau đang "Sắp có").
  - Nội dung (tiêu đề, giới thiệu, lưới bài học 2 cột) căn giữa màn hình.

## Đợt 2 (23/11/2026)
- Thêm 20 bài giao tiếp trình độ A2–B1 mỗi thứ tiếng (tiếng Trung khoảng HSK 3–4), xếp thành chặng 7–11 (phần 2 · Tiền trung cấp). Tổng cộng 40 bài giao tiếp cơ bản mỗi thứ tiếng.
- Chủ đề: rủ rê/từ chối, xin lỗi vì muộn, khen/chúc mừng, an ủi; kể chuyến du lịch, ngày xui xẻo, nói về phim, so sánh khi mua; đặt bàn, phàn nàn món ăn, báo hỏng đồ, gửi bưu kiện; làm thủ tục sân bay, chuyến bay hoãn, đặt tour, thuê xe; hiệu thuốc, cắt tóc, đến nhà bạn ăn cơm, nhờ hàng xóm.
- Mỗi bài 16 từ vựng có nhãn cấp độ (Oxford 3000/5000 CEFR, HSK 3.0). IPA mới lấy từ CMUdict, đổi sang kiểu IPA Anh của web.
- Sửa lỗi tách bính âm: âm tiết giữa từ không được bắt đầu bằng nguyên âm (trước đây "niúròu" bị tách thành "niúr òu", "kěnéng" thành "kěn éng"…). Sửa được 105 chỗ hiển thị sai trong bài cũ.

## Video khẩu hình (23/11/2026)
- Bước “Khẩu hình” của mỗi bài phát âm (104 bài) có video hình vẽ SFY tự làm bằng SVG (mvRenderCard, mvPlay, MV_SHAPES, mvSeq): bên trái là môi nhìn thẳng kiểu ký họa đen trắng (mvLipsInk: nét mực, tô xám, chỉ có môi, răng, lưỡi và bóng dưới môi; vẫn giữ mvLipsReal là bản môi màu), bên phải là ô tròn nhìn vào trong miệng (mvSideLens, mvSideLine), tham khảo cách vẽ của Sounds American, có mũi, không có nếp cằm: màu và bố cục gần giống Sounds American: mô xám #eee viền #4c4c4c, khoang hơi trắng, lưỡi trắng viền đỏ #ce4c4c, chấm xám mờ là đường hơi đi (qua miệng hoặc qua mũi), vòng tròn ở cổ là dây thanh, có hai vạch đỏ rung khi âm có rung. Dưới ô tròn có nhãn phần đang hoạt động như “đầu lưỡi uốn lên” (lnFocus). Chấm xanh là luồng hơi, gợn sóng ở cổ là dây thanh rung. Tiếng phát cùng lúc với hình. Tiếng Anh có nút chọn “Âm gốc (bản thu)” (bản thu Wikimedia, giọng cố định, không đổi theo ô Giọng đọc) hoặc “Giọng đọc đã chọn” (giọng máy đọc từ ví dụ đầu tiên, vì giọng máy không đọc được âm đứng riêng); lưu ở store.prefs.mvSrc. Tiếng Trung luôn dùng giọng đã chọn. Bài thanh điệu tiếng Trung hiện đường cao độ ở bên phải. Bật “Đọc chậm” để xem chậm. Đã thử và bỏ kiểu nhân vật hoạt hình (người dùng thấy không khả thi).

## Cấu trúc code và quy tắc chia file
- Sơ đồ code (22 nhóm, 345 khai báo, 1.029 chỗ gọi nhau): https://claude.ai/artifact/DRmCikiTMAyGu84MvDcQJf
- Nút trung tâm: store, ui, esc (gần như mọi màn hình dùng). Khoảng 60% dung lượng index.html là dữ liệu.
- Dự án mới: chia nhiều file nhỏ ngay từ đầu (core/, speech/, features/, pages/, data/, i18n/, css/), dùng ES module, không cần build.
- SFY tách dần: 1) dữ liệu ra data/ + i18n/ (ĐÃ XONG 24/11/2026, index.html giảm từ 1,16 triệu còn 0,48 triệu ký tự, dữ liệu kiểm tra khớp 100%), 2) CSS ra css/, 3) lõi ra core/, 4) giọng nói ra speech/, 5) từng trang ra pages/.

## Việc tiếp theo (chọn khi làm tiếp)
- **Chấm phát âm chuyên dụng (ghi chú 24/11/2026):** hiện web chấm bằng nhận giọng nói của trình duyệt, chỉ biết chữ máy nghe được nên chỉ suy ra lỗi khi máy nghe nhầm thành từ/chữ khác; chưa bắt được trọng âm, ngữ điệu, độ dài âm hay lỗi nhỏ mà máy vẫn đoán đúng từ. Muốn chấm tới từng âm cần dịch vụ chấm phát âm có trả phí, gợi ý:
  - Azure AI Speech – Pronunciation Assessment (Microsoft): điểm từng âm vị, từng từ, độ chính xác, độ trôi chảy, độ đầy đủ, ngữ điệu; hỗ trợ tiếng Anh và tiếng Trung; có gói miễn phí giới hạn theo giờ mỗi tháng.
  - Speechace: API chấm phát âm tiếng Anh theo âm vị, có điểm IELTS/PTE ước tính.
  - Khác có thể xem: SpeechSuper, ELSA API (cho doanh nghiệp).
  - Cần làm trước: máy chủ riêng để giữ khóa API bí mật (không để khóa trong index.html), ghi âm bằng MediaRecorder rồi gửi file lên máy chủ; kiểm tra giá theo số phút chấm.
0. Hệ thống tài khoản người dùng + máy chủ cho web, rồi mới làm bảng xếp hạng chung và đồng bộ tiến độ giữa các máy.
1. ~~Giao diện điện thoại riêng~~ (đã làm 05/12/2026, xem mục bên dưới). Có thể làm thêm: nút micro to cố định ở đáy khi học trên điện thoại, vuốt sang bước sau.
2. Thêm bài Luyện nói (mục tiêu khoảng 10 bài mỗi ngôn ngữ: phỏng vấn, gọi điện, khám bệnh, taxi…).
3. Phần **Học qua truyện**: truyện tranh động theo tình huống, tô sáng từng chữ, chạm để tra từ, nói theo, đóng vai nhân vật.
4. Giọng đọc đồng đều: chuyển sang file âm thanh thu sẵn.
5. Thiết kế logo SFY.
6. **Học ngoại ngữ cho trẻ em** (ý tưởng 05/12/2026, chưa thiết kế). Lưu ý pháp lý khi làm: dữ liệu trẻ em theo Điều 24 Luật 91/2025 (trẻ từ đủ 7 tuổi cần đồng ý của cả trẻ và người đại diện), micro gửi giọng trẻ ra máy chủ nước ngoài, ảnh đại diện tự tải; khi đó cần thêm lại phần dành cho phụ huynh trong trang Quyền riêng tư.

## Lưu ý kỹ thuật
- Nội dung bài học nằm trong biến `LESSONS` (cấu trúc: `lines`, `phrases`, `notes`; tiếng Trung có thêm `p` là bính âm).
- Hàm chấm điểm `evaluate()` so khớp theo từ (tiếng Anh) hoặc theo chữ (tiếng Trung), có hỗ trợ đáp án thay thế qua `alt`.
- Có một bản sao để xem trong Claude (artifact "Study for yourself"). Bản đó dùng tính năng đọc chính tả của Claude thay cho micro.

## Giữ chỗ khi tải lại trang
- Trang đang mở được ghi lên địa chỉ dạng #phần/bài/bước (ví dụ #pron/pen-iu-3/1, #speak/zh-delay/2). Tải lại (F5) thì mở lại đúng trang đó (đối tượng Route, gọi Route.save() đầu hàm render, Route.restore() trước lần render đầu). Mỗi lần chuyển trang thêm một mục lịch sử (pushState), nên nút Back/Forward của trình duyệt đi lùi/tới trong web (sự kiện popstate) thay vì thoát ra.
- Phần Phát âm: mỗi âm có 10 từ ví dụ (cả tiếng Anh và tiếng Trung), hiện đủ ở bước Nghe âm và bước Khẩu hình. IPA của từ mới lấy từ CMUdict; bính âm đã kiểm tra khớp từng chữ.
- Từ ví dụ trong phần Phát âm đọc chậm hơn bình thường (tốc độ 0.5, bật “Đọc chậm” thì 0.25; giọng Microsoft trên Windows nén thang tốc độ nên phải đặt thấp mới nghe rõ chậm), các phần khác vẫn 0.95 / 0.7.

## Từ vựng theo chủ đề và bảng xếp hạng (23/11/2026)
- Mục Từ vựng (section "vocab") đã mở: 20 chủ đề, mỗi chủ đề ~47–48 từ cơ bản + 12 từ nâng cao, cho tiếng Anh và tiếng Trung (~1.200 từ mỗi thứ tiếng). Chủ đề theo English Vocabulary in Use và giáo trình chuẩn HSK/Hán ngữ; nhãn cấp độ theo Oxford 3000/5000 và HSK 3.0; bính âm tự lấy từ dữ liệu pypinyin và chỉnh tay thanh nhẹ, đa âm.
- Dữ liệu: VT_RAW (sinh từ vt_en.txt, vt_zh.txt khi build), VT_TOPICS. Code: renderVT, renderVTTopic, renderVTRank, vtAct. Học bằng Danh sách / Thẻ ghi nhớ / Kiểm tra (10 câu, 4 lựa chọn). Từ vựng theo bài học cũ vẫn xem được qua link "Từ vựng theo bài học".
- Điểm: thẻ ghi nhớ +2 XP mỗi từ mới nhớ, kiểm tra +10 XP mỗi câu đúng. Lưu trong store.vocab (known, xp, days, badges, name, uid). Có cấp độ, chuỗi ngày, 8 huy hiệu, bảng các tuần, lưới 28 ngày.
- Bảng xếp hạng chung: HOÃN LẠI theo quyết định của chủ dự án (23/11/2026). Sẽ làm sau khi có hệ thống tài khoản người dùng và máy chủ riêng cho web; khi đó nối Board vào máy chủ đó thay vì Supabase. Code khung hiện có: đối tượng Board, dùng Supabase REST. Chưa bật: điền BOARD_CFG = {url:"https://xxx.supabase.co", key:"anon key"}. Bảng cần tạo:
  create table sfy_board (uid text primary key, name text, xp int, week text, week_xp int, updated_at timestamptz default now());
  alter table sfy_board enable row level security;
  create policy "read" on sfy_board for select using (true);
  create policy "write" on sfy_board for insert with check (true);
  create policy "update" on sfy_board for update using (true);
- Địa chỉ trang: #vocab, #vocab/<chủ đề>, #vocab/rank.

## Thành tựu (23/11/2026)
- Mục "Thành tựu" (section "achieve", có trong Mục lục). Mỗi phần học (Phát âm, Giao tiếp cơ bản, Giao tiếp công việc, Từ vựng) × mỗi thứ tiếng có: bài đầu tiên, 30%, 60% (thành tựu nhỏ: huy chương đồng/bạc) và 100% (thành tựu lớn: cúp vàng, tia sáng xoay, nguyệt quế, lấp lánh). Thêm 3 thành tựu huyền thoại: Bậc thầy tiếng Anh, Bậc thầy tiếng Trung, Song ngữ toàn năng.
- Code: ACH_SECS (cách tính tiến độ từng phần), ACH_LIST, achCheck() (gọi sau mỗi lần render, có trễ 120ms), achShowNext() (thành tựu lớn hiện hộp chúc mừng có pháo giấy, thành tựu nhỏ hiện thông báo góc dưới), achBigIcon/achSmallIcon (SVG), renderAchieve(). Lưu ở store.ach; lần đầu chạy chỉ ghi nhận im lặng (store.achInit).
- Bài phát âm tính là xong khi đủ 4 bước; bài giao tiếp tính là xong khi đủ 3 bước nghe, câu then chốt, đóng vai. Khi làm Luyện nghe / Học qua truyện thì thêm vào ACH_SECS.

## Chọn ngôn ngữ ở trang chủ (23/11/2026)
- Bộ chọn ngôn ngữ đã chuyển từ thanh đầu trang xuống trang chủ, thay cho dòng giới thiệu dưới lời chào: các thẻ ngôn ngữ theo danh sách LANGS (id, tên, tên gốc, ký hiệu, màu, ready). Đã có tiếng Anh, tiếng Trung; tiếng Nhật, tiếng Hàn đang hiện "Sắp có". Thêm ngôn ngữ mới: thêm vào LANGS và làm dữ liệu bài học cho id đó.
- Chỗ cũ trên thanh đầu trang giờ là nút "Thành tựu" (cúp + số thành tựu đã đạt), mở mục Thành tựu.

## Hồ sơ (24/11/2026)
- Mục "Hồ sơ" (section "profile") thay cho mục "Thành tựu" trong Mục lục và thay nút Thành tựu trên thanh đầu trang (nút Hồ sơ: ô chữ cái đầu của tên + số thành tựu đã đạt).
- Đầu trang Hồ sơ: ảnh đại diện chữ cái, tên hiển thị (sửa ngay tại đây, lưu ở store.vocab.name), 4 số: thành tựu, XP · cấp, chuỗi ngày, huy hiệu. Dưới là 2 thẻ: Thành tựu (renderAchieve) và Bảng xếp hạng (renderVTRank). Code: renderProfile(), profInitial(), ui.prof = "ach" | "rank", action "proftab".
- Các nút "Bảng xếp hạng" trong mục Từ vựng đổi thành "👤 Hồ sơ" (action vtrank, mở Hồ sơ ở thẻ Bảng xếp hạng).
- Địa chỉ: #profile, #profile/rank. Link cũ #achieve và #vocab/rank tự chuyển sang Hồ sơ.

## Cài đặt và ngôn ngữ giao diện (24/11/2026)
- Nút ⚙️ Cài đặt ở góc phải thanh đầu trang (setgHtml, SETG_ITEMS, action setgopen/setg/uilang): ngôn ngữ giao diện, hiệu ứng lá, ban đêm, đọc chậm, nghĩa tiếng Việt, IPA, bính âm. Ô hiệu ứng lá cuối trang chủ đã bỏ. Mục lục không còn Lịch và Hồ sơ (đã có nút trên thanh đầu trang).
- Ngôn ngữ giao diện: Tiếng Việt (mặc định), English, 中文, lưu ở store.prefs.ui. Code viết giao diện bằng tiếng Việt; khi chọn ngôn ngữ khác, I18N (MutationObserver trên body) thay chữ trên màn hình theo I18N_DICT (khớp nguyên đoạn chữ) và I18N_RX (đoạn có số/tên). Thêm chữ giao diện mới thì thêm vào I18N_DICT: "tiếng Việt": ["English", "中文"].
- Nội dung bài học (tên bài, tình huống, nghĩa câu/từ, mô tả âm, giải thích, báo…): dịch máy tự động khi giao diện không phải tiếng Việt (05/12/2026, features/auto-tr.js, xem mục cuối).
- Nút quay lại (.pback) và thanh tùy chọn (.prail) của bài học: placeBack() đặt nút dưới logo và xếp tùy chọn thành cột dọc bên trái khi đủ chỗ; không đủ thì chia trang 2 cột (.has-rail); điện thoại giữ hàng ngang.

## Sổ từ vựng và tra từ (24/11/2026)
- Sổ từ vựng: mục Từ vựng → ô "📒 Sổ từ vựng của bạn" (địa chỉ #vocab/notebook, renderNotebook, nbAct, NB). Gõ từ → tự tra (chờ 0,7 giây hoặc Enter) → "Lưu vào sổ". Lưu ở store.notebook: t, p, ipa, v, alts, defs, lv, audio, at, known. Lọc Tất cả / Đang học / Đã thuộc.
- Tra từ (Dict.lookup): dữ liệu có sẵn trong web trước (nghĩa, bính âm, cấp độ) + IPA từ CMUdict; trên mạng: Google Dịch bản miễn phí (translate.googleapis.com client=gtx: nghĩa, từ loại, bính âm), dự phòng MyMemory; tiếng Anh thêm Free Dictionary API (dictionaryapi.dev: định nghĩa, ví dụ, file phát âm). Google Dịch bản miễn phí không chính thức, có thể bị chặn bất cứ lúc nào; khi đó cân nhắc API có khóa.
- Bảng tra nhanh (WordPop): bấm một từ tiếng Anh trong câu (nút .w) hoặc một chữ Hán (.rb-c), hoặc bôi đen chữ trong phần nội dung → 🔍 Tra từ · 🌐 Dịch · ＋ Lưu vào sổ. Bôi đen tiếng Việt thì chỉ có Dịch (sang ngôn ngữ đang học).
- Chủ đề tự đặt trong sổ (24/11/2026): store.nbTopics [{id, name, lang}], mỗi từ có topics [id]. Tạo/đổi tên/xoá chủ đề ngay trong trang sổ (xoá chủ đề không xoá từ). Tích ô vuông để chọn từ → thanh "Đã chọn n từ": thêm vào chủ đề, bỏ khỏi chủ đề, kiểm tra/ôn các từ đã chọn.
- Ôn và kiểm tra chỉ dùng từ trong sổ (nbStart, renderNbStudy): 🎲 kiểm tra ngẫu nhiên (5/10/20/tất cả câu, lấy theo chủ đề và bộ lọc đang xem) hoặc kiểm tra các từ đã chọn; thẻ ghi nhớ. Câu hỏi xen kẽ hỏi nghĩa của từ và hỏi từ theo nghĩa; phương án sai lấy từ các từ khác trong sổ, thiếu thì lấy thêm từ có sẵn trong web. Đúng +10 XP, thẻ "Đã nhớ" +2 XP. Mỗi từ ghi số lần đúng/sai (ok, bad). Có nút kiểm tra lại các từ sai.
- Nút "Lưu vào sổ ▾" (ở ô tra từ trong sổ và bảng tra nhanh) mở bảng chọn nơi lưu (saveMenu, nbSaveTo): Sổ từ vựng (chưa xếp chủ đề), từng chủ đề đã tạo, hoặc gõ tên để tạo chủ đề mới và lưu luôn. Từ đã có trong sổ thì nút thành "📁 Thêm vào chủ đề ▾".

## Đọc báo (24/11/2026)
- Mục "Đọc báo" (section "news", #news, #news/<id>, #news/paste): renderNews, renderNewsArticle, renderNewsPaste, newsAct. Dữ liệu NEWS: 6 bài tiếng Anh (A2–B2) và 6 bài tiếng Trung (HSK 2–5) do SFY tự viết theo phong cách tin tức (ghi rõ không phải tin thật).
- Người học có thể dán bài báo tự tìm (lưu store.news.mine, tối đa 30 bài). store.news.read ghi bài đã đọc.
- Trong bài: mỗi từ là span.rw (data-act="rword"), bấm → WordPop (tra từ, dịch, lưu vào sổ); tiếng Trung tách từ bằng Intl.Segmenter. Bôi đen câu → Dịch. Đã bỏ nút đọc/dịch từng đoạn (24/11), chỉ còn ghi chú ngắn; cột trái: "Song ngữ" chia đôi màn hình, bên trái bản gốc, bên phải bản dịch, xếp thẳng hàng theo từng đoạn (news-row). Đã bỏ "Đọc cả bài", Đọc chậm và Giọng đọc: Đọc báo chỉ để luyện đọc; phần nghe sẽ làm riêng kiểu podcast.

## Thanh đầu trang (24/11/2026)
- Chỉ ở trang chủ, trên máy tính (rộng hơn 860px): nút Lịch đứng ngay cạnh logo, nút Mục lục nằm ngay dưới logo (.is-home .brand .side position:absolute; menuClear() đẩy nội dung xuống nếu bị đè). Các trang khác và điện thoại giữ như cũ: logo, Mục lục, Lịch xếp một hàng.

## Lịch sử học (24/11/2026)
- Cài đặt: đã bỏ "Đọc chậm" và "Chế độ ban đêm" (ban đêm vẫn có nút riêng trên thanh đầu trang; đọc chậm vẫn bật được trong cột tùy chọn của bài). Thêm mục "Lịch sử học" → trang #history (section "history", không hiện trong Mục lục và ô trang chủ).
- Hist.add ghi: mở bài phát âm/giao tiếp, mở chủ đề từ vựng, làm xong kiểm tra từ vựng / kiểm tra sổ, mở bài báo, lưu từ vào sổ, đạt thành tựu. Lưu store.hist (tối đa 300; cùng bài mở lại trong ngày thì chỉ cập nhật giờ). Trang lịch sử: số ngày có học, số hoạt động, cột 7 ngày, lọc theo loại, bấm để học tiếp, xoá lịch sử (bấm 2 lần).

## Học theo trình tự (24/11/2026)
- PASS = 50. Câu then chốt / từ ở bước Nói thử: câu sau chỉ mở khi câu trước đạt ≥ 50 điểm (nói hoặc gõ). Đóng vai: phải đạt ≥ 50 mới có nút "Tiếp tục", đã bỏ "Bỏ qua câu này". Phân biệt âm: cần đúng ≥ 50% mới mở Nói thử.
- Bước sau chỉ mở khi bước trước xong (stepOpen, pStepOpen; lockStepBtns khóa cả nút "Tiếp: …"). Bài nào cũng mở được (lesOpen/pronOpen luôn trả true, theo yêu cầu 24/11): người học tự chọn bài, chỉ trong một bài mới phải đi lần lượt từng bước, từng câu. gateFix() trong render chặn cả khi vào bằng địa chỉ #… hoặc tải lại trang. Thông báo nhỏ dùng toast().
- Lịch sử: histTrack() trong render ghi trang đang mở (bài học, chủ đề từ vựng, bài báo) dù vào bằng cách nào, và ghi "✓ Hoàn thành bài" khi học xong (store.histDone).
- Ghi âm (24/11/2026): bấm micro để bắt đầu, nói xong phải bấm lại micro mới kết thúc (không tự dừng khi im lặng). Trình duyệt: SpeechRecognition continuous, tự mở lại khi trình duyệt ngắt, tối đa 60 giây; chấm cả câu ghép lẫn từng đoạn, lấy điểm cao nhất.
- Tìm kiếm (24/11/2026): ô tìm kiếm to ở giữa trang chủ đã bỏ; thay bằng nút "Tìm kiếm" cạnh nút Lịch trên thanh đầu trang chủ (searchChip, ui.searchOpen, action hsearch). Bấm để mở ô gõ, kết quả (searchHtml) hiện ngay bên dưới; bấm ra ngoài hoặc Esc để đóng.

## Gợi ý lộ trình (24/11/2026)
- Trang chủ: phần "Bắt đầu từ đâu?" (ô các mục, có cả Hồ sơ) đã thay bằng "Gợi ý lộ trình" (ROUTES, routeStep, routeHtml, routeAct). 4 mục tiêu: Mất gốc, Đi du lịch, Dùng trong công việc, Nói trôi chảy; mỗi mục tiêu 5–6 bước theo thứ tự, tiến độ tính từ dữ liệu học thật (bài phát âm/giao tiếp đã xong, từ đã nhớ theo chủ đề, ngành đã học xong, bài báo đã đọc, số từ trong sổ). Bước hiện tại có nút Bắt đầu/Học tiếp mở đúng bài cần học; bước sau hiện "Sau bước n". Lộ trình đang chọn lưu ở store.prefs.route.
- Lộ trình chỉ là gợi ý thứ tự; bài học không bị khóa nên người học vẫn mở được bất kỳ bài nào.

## Xác nhận hoàn thành bài (24/11/2026, thay cho khóa bước)
- Đã bỏ khóa giữa các bước: bấm bước nào cũng được (chỉ còn phần "Vì sao nói vậy?" mở sau khi đóng vai xong, như thiết kế ban đầu). Trong bước vẫn giữ: câu sau mở khi câu trước đạt ≥ 50 điểm; đóng vai mỗi lượt ≥ 50 mới Tiếp tục.
- Bài chỉ tính là hoàn thành khi người học bấm "✓ Xác nhận hoàn thành bài · sang bài tiếp theo" ở bước cuối (Từ vựng với bài giao tiếp, Nói thử với bài phát âm). Nút này chỉ hiện khi đủ điều kiện (lesReady/pronReady). Bấm thì lưu progress.done / pron.done (ngày), ghi lịch sử "✓ Hoàn thành bài", rồi mở bài tiếp theo. lesDone/pronDone (dùng cho thành tựu, lộ trình, dấu ✓ trên danh sách bài) đọc cờ done này.
- Xác nhận từng bước (24/11/2026): ở mọi bài (Phát âm 4 bước, Giao tiếp cơ bản/công việc 5 bước), khi bước hiện tại đủ điều kiện (stepReady) thì nút "Tiếp: …" đổi thành "✓ Xác nhận xong · Tiếp: …" (confStepBtns, action stepconf), bấm thì lưu p.conf[bước] = ngày và sang bước sau. Dấu ✓ trên thanh bước lấy từ p.conf. Danh sách bài thay 3 chấm bằng thanh tiến độ % (progBar, lesPct = bước đã xác nhận / tổng bước; đã xác nhận hoàn thành bài = 100%).
- Bỏ hết khóa trong bước (24/11/2026, theo yêu cầu): các câu/từ đều mở; đóng vai có lại "Bỏ qua câu này" và "Tiếp tục" sau bất kỳ lần nói nào; điều kiện xong bước chỉ cần đã nói thử mỗi câu (không cần ≥ 50). Mỗi lần chấm điểm có thêm lời khen hoặc gợi ý cải thiện (speakTip, missWords): ≥ 90 khen; 75–89 khen + từ cần rõ hơn; thấp hơn: nói thiếu/thừa, các từ chưa rõ, mẹo âm cuối / th / r (tiếng Anh) hoặc thanh điệu (tiếng Trung), gợi ý bật Đọc chậm.
- Phân tích phát âm chi tiết (24/11/2026): analyzeEn / analyzeZh, paHtml. Tiếng Anh: căn từ câu mẫu với từ máy nghe (paAlign, giống nhau theo phiên âm), đổi sang IPA (CMUdict; từ lạ thì đoán theo cách viết, paG2P) rồi so từng âm: âm bị thay (PA_EN_PAIR, ví dụ θ>s, ɪ>iː, v>w), thiếu âm (nhất là âm cuối), âm thừa; mỗi lỗi có cách đặt miệng (PA_EN) và nút "Luyện âm /x/" mở đúng bài phát âm. Tiếng Trung: so bính âm từng chữ (bảng chữ→bính âm paZhMap dựng từ dữ liệu bài học): phụ âm đầu (PA_ZH_INIT, ví dụ sh>s), vần (PA_ZH_FIN, ví dụ ang>an), thanh điệu (PA_TONE), có nút luyện âm/thanh. Từ/chữ đồng âm (meet/meat, 是/事) được tính là đọc đúng cả khi chấm điểm.
- Micro (24/11/2026): nhận giọng có interimResults; khi bấm dừng mà trình duyệt chưa kịp chốt câu thì vẫn chấm phần đang nghe dở (a.interim / a.lastInterim); chờ tối đa 2,5 giây cho kết quả cuối. Trong lúc ghi có khung hiện chữ máy đang nghe và thanh âm lượng micro (Rec._meter dùng getUserMedia + AnalyserNode); sau 3,5 giây không có tiếng thì cảnh báo kiểm tra micro. Lỗi "network" (thường gặp ở Cốc Cốc) và "audio-capture" có thông báo riêng, tự mở ô gõ. Khi không nhận ra chữ, thông báo phân biệt "micro không thu được tiếng" và "có tiếng nhưng không nhận ra chữ".

## Giao diện điện thoại và cài như ứng dụng (05/12/2026)
- Áp dụng khi màn hình ≤ 700px (Mobile.mq). Code ở file riêng: mobile/mobile.js (đối tượng Mobile), mobile/mobile.css. render() gọi Mobile.paint() ở cuối; body có class m-on (điện thoại), m-lesson (đang học toàn màn hình), m-home.
- Đầu trang 1 hàng, dính trên cùng: logo · (tìm kiếm ở trang chủ) · 🔥 chuỗi ngày (.mstreak) · nhạc · pomodoro (chỉ hiện giờ khi đang chạy) · cài đặt. Ẩn Mục lục, nút Lịch, Hồ sơ, Ban đêm (đã có trong Cài đặt) và tên mục.
- Thanh tab dưới đáy (#mtabs): Trang chủ · Học · Từ vựng · Lịch · Hồ sơ. Tab Học mở bảng trượt từ dưới (#msheet, Mobile.LEARN): Phát âm, Giao tiếp cơ bản, Công việc, Đọc báo, các mục Sắp có, Lịch sử học. Nút trong thanh tab/bảng dùng data-act="section" như cũ; nút riêng của điện thoại dùng data-mact (mbsheet, mbclose, mbinstall, mbhide, mbhowclose).
- Học toàn màn hình (bài Phát âm / Giao tiếp cơ bản / Công việc): ẩn đầu trang, thanh tab, nút quay lại; thanh .mles trên cùng có ✕ (data-act="home", về danh sách bài), tên bài, các vạch bước (xanh = đã xác nhận, viền = bước đang mở) và số bước.
- Cài như ứng dụng (PWA): manifest.webmanifest, icons/ (icon-192, icon-512, maskable-512, apple-touch-icon; tạo từ logo), sw.js (lấy từ mạng trước, lưu bản sao để mở khi mất mạng; chỉ file của web). Gợi ý "Cài SFY lên điện thoại" ở trang chủ trên điện thoại (ẩn bằng ×, store.prefs.installHide) và dòng "Cài SFY lên màn hình chính" trong Cài đặt (Mobile.installRow). Có beforeinstallprompt (Chrome/Cốc Cốc/Edge Android) thì hiện hộp cài của trình duyệt; không có (iPhone) thì hiện hướng dẫn (Safari → Chia sẻ → Thêm vào MH chính). Đổi tên CACHE trong sw.js nếu cần xoá bản lưu cũ.
- Trang chủ (mọi cỡ màn hình): thẻ "Học tiếp" cũ thay bằng 2 thẻ ở features/today.js (đối tượng Today):
  - "Chuỗi ngày & mục tiêu" (Today.card): 🔥 số ngày học liên tiếp (ngày có XP từ vựng, có hoạt động trong Lịch sử học trừ Thành tựu, hoặc có bước được xác nhận) và vòng mục tiêu hôm nay. Mỗi bước bài học xác nhận = 1, mỗi 10 XP từ vựng = 1, mỗi bài báo đọc = 1; mục tiêu chọn 3/5/8/12 (store.prefs.goal, mặc định 5).
  - "Bài chưa hoàn thành" (Today.unfinishedCard): bài giao tiếp/công việc/phát âm của ngôn ngữ đang học đã có tiến độ (hoặc bài mở gần nhất) mà chưa xác nhận hoàn thành, mới nhất trước, tối đa 3, mỗi bài có thanh % và nút "Học tiếp →". Chưa có bài dở thì gợi ý bài giao tiếp đầu tiên chưa xong.
  - Trên điện thoại: logo, lời chào, chọn ngôn ngữ (lưới 2×2) thu nhỏ để 2 thẻ này nằm ngay màn hình đầu.

## Ảnh đại diện, khung ảnh và âm lượng nhạc (05/12/2026)
- Hồ sơ: bấm ảnh đại diện (nút 📷) mở bảng "Đổi ảnh đại diện" (ui.avEdit). Code riêng: features/avatar.js (đối tượng Avatar), features/avatar.css. Lưu ở store.avatar = {kind: letter|emoji|img, emoji, img, bg, frame}.
  - Ảnh của bạn: chọn ảnh từ máy, cắt vuông giữa, thu về 256×256 JPEG (dataURL, chỉ lưu trên máy). Biểu tượng: 32 emoji. Chữ cái: chữ đầu của tên + 8 màu nền.
  - 12 khung (Avatar.FRAMES): Không khung, Lá non (mặc định), Bình minh, Nét vẽ mở sẵn; Hoa anh đào (3 ngày liên tiếp), Đồng (1 thành tựu), Bạc (cấp 3), Ngọc bích (10 bài hoàn thành), Vàng (5 thành tựu), Ngọn lửa (7 ngày liên tiếp, có chuyển động), Cầu vồng (500 XP, xoay), Vương miện (cấp 10). Khung khóa hiện xám + điều kiện và tiến độ (Avatar.lock).
  - Khung vẽ bằng SVG chi tiết (05/12/2026): features/avatar-frames.js (AvFrames.svg(id)), phủ lên ảnh, tràn 22% mỗi bên. Lá non: vòng 24 lá + quả mọng + mầm; Bình minh: tia nắng xoay chậm, mặt trời, mây; Nét vẽ: vòng tay vẽ, gạch bóng, tim, sao, bút chì; Hoa anh đào: cành, hoa 5 cánh, nụ, cánh hoa rơi; Đồng: kim loại, đinh tán, khiên, dải băng 3 sao; Bạc: vạch khắc, 4 đá xanh, ngôi sao có cánh; Ngọc bích: hoa văn mây, viền vàng, nút thắt đỏ, mặt ngọc + tua; Vàng: nguyệt quế, sao, nơ đỏ, lấp lánh; Ngọn lửa: 18 ngọn lửa lay động + tàn lửa bay; Cầu vồng: vòng 72 màu xoay, sao quay ngược, mây; Vương miện: 12 viên đá, vương miện đính đá, lấp lánh. Chuyển động trong features/avatar.css (tắt ở nút Hồ sơ nhỏ và khung đang khóa).
  - Ảnh có khung hiện ở đầu trang Hồ sơ (Avatar.html(96)) và nút Hồ sơ trên thanh đầu trang máy tính (Avatar.html(30)). Số "ngày liên tiếp" trong Hồ sơ giờ dùng Today.streak() (giống trang chủ).
- Âm lượng nhạc: thanh kéo 0–100, bước 1, hiện số bên cạnh, thanh tô màu theo mức. Lưu store.music.vol (0–1); độ lợi thật = vol² (Sound.curve, tai nghe theo thang lũy thừa nên kéo đều tay), đổi mượt bằng setTargetAtTime. Người dùng cũ được đổi vol = √vol cũ một lần (store.music.volV2) để giữ nguyên độ to.
- Cập nhật 05/12/2026 (chiều): bảng đổi ảnh có 3 thẻ ⭐ Mặc định (chữ cái đầu của tên) · 😊 Biểu tượng · 🖼️ Ảnh của bạn. Mục "Nền" tách riêng (ẩn khi dùng ảnh tự tải), áp cho cả Mặc định và Biểu tượng: 10 màu trơn + 12 ảnh nền vẽ SVG/dải màu (features/avatar-bgs.js, AvBgs: Hoàng hôn, Biển xanh, Rừng thông, Đêm sao, Mùa xuân, Trời mây, Núi tuyết, Lá xanh, Chấm bi, Kẹo ngọt, Cực quang, Đào cam); mỗi nền có màu chữ riêng (ink). store.avatar.bg là mã màu hoặc id ảnh nền.
- Cả 12 khung đều chuyển động (avatar.css): vệt sáng chạy quanh vòng (av-sheen) ở mọi khung có vòng; Lá non: vòng lá xoay chậm, mầm lắc; Bình minh: tia nắng xoay, mặt trời nhấp nhô, mây trôi; Nét vẽ: nét rung kiểu hoạt hình vẽ tay (3 lớp av-boil luân phiên), bút chì chạy quanh vòng, tim đập; Hoa anh đào: cành đung đưa, cánh hoa rơi; Đồng: khiên nhấp nhô; Bạc: đá xanh lóe sáng, sao có cánh nhấp nhô; Ngọc bích: hoa văn mây xoay, mặt ngọc đung đưa; Vàng: nguyệt quế phập phồng, sao xoay, nơ đung đưa, lấp lánh; Ngọn lửa, Cầu vồng như cũ; Vương miện: vòng đá xoay, vương miện nhấp nhô, lấp lánh.
- Đầu trang Hồ sơ (05/12/2026): bên phải ảnh đại diện có 2 nút "✏️ Chỉnh sửa avatar" (mở bảng ở thẻ đang dùng) và "🖼️ Chỉnh sửa ảnh nền" (mở bảng và cuộn tới mục Nền, #ave-bg; chọn nền khi đang dùng ảnh tự tải thì chuyển về ảnh Mặc định). Nút "Lưu tên" cao 40px bằng ô tên.
- Ảnh bìa khung Hồ sơ (05/12/2026): features/cover.js (Cover), features/cover.css. store.cover = {kind: none|scene|img, id, img}. Nút "🏞️ Chỉnh sửa ảnh bìa" (dưới 2 nút kia) và nút "Đổi ảnh bìa" trên góc ảnh bìa mở bảng ui.cvEdit: chọn ảnh từ máy (cắt 3:1, 1200×400 JPEG), 12 ảnh có sẵn (dùng chung AvBgs.SCENES), 10 màu trơn, hoặc bỏ ảnh bìa. Có ảnh bìa thì dải ảnh nằm trên cùng khung Hồ sơ, avatar đè lên mép dưới ảnh bìa. Mục Nền trong bảng đổi avatar có ô ⚠️ Lưu ý: ảnh nền chỉ dùng được với avatar có sẵn của web (Mặc định / Biểu tượng), ảnh tự tải sẽ che nền.
- Màu tên (05/12/2026): features/name-color.js (NameColor). Hàng "🎨 Màu tên" dưới ô tên: 9 màu trơn + 6 màu dải có ánh chạy (Cầu vồng, Hoàng hôn, Đại dương, Vàng kim, Rừng xanh, Kẹo ngọt; CSS .nc-grad trong cover.css). Lưu store.vocab.nameColor.
- Chỉnh khung hình khi chọn ảnh từ máy (05/12/2026): features/cropper.js (Cropper.open → Promise dataURL), cropper.css. Avatar: khung tròn 1:1 → 256×256; ảnh bìa: khung 3:1 → 1200×400. Kéo để dời, 2 ngón / lăn chuột / thanh trượt để phóng to (1–4×), xoay 90°, đặt lại; ảnh luôn phủ kín khung. Avatar.load và Cover.load gọi Cropper.
- Khung hình vừa khít, không trượt ngang (05/12/2026, đầu mobile/mobile.css, áp mọi cỡ màn hình): html, body overflow-x: clip (dự phòng hidden), overscroll-behavior-x: none; .seg cho xuống dòng (trang Lịch sử bị tràn 453px), .vt-box min-width 0 + tự cuộn ngang bên trong (Bảng xếp hạng bị tràn 423px), lưới .vt-rank2 dùng minmax(0,1fr) trên điện thoại. Kiểm tra bằng quét scrollWidth ở 360px và 390px trên mọi trang.
- Tách bảng chỉnh sửa (05/12/2026): 4 nút bên phải avatar, mỗi nút mở một bảng riêng, không lẫn: ✏️ Chỉnh sửa avatar (ui.avEdit="av": Mặc định / Biểu tượng / Ảnh của bạn), 🖼️ Chỉnh sửa ảnh nền ("bg": lưu ý + Màu trơn + Ảnh nền), 💠 Chỉnh sửa khung ("fr": 12 khung), 🏞️ Chỉnh sửa ảnh bìa (ui.cvEdit). Bấm ảnh avatar = mở/đóng bảng "av". Mở bảng này thì đóng bảng kia.
- Gộp nút (05/12/2026): bên phải avatar chỉ còn 1 nút "✏️ Chỉnh sửa hồ sơ ▾" (features/prof-edit.js, ProfEdit, ui.peOpen). Bấm mở danh sách 5 lựa chọn: Chỉnh sửa avatar, ảnh nền, khung, ảnh bìa, Màu tên; mỗi lựa chọn mở một bảng riêng (chỉ một bảng mỗi lúc). Hàng chọn màu tên đã bỏ khỏi dưới ô tên, chuyển vào bảng "🎨 Màu tên" (NameColor.editor, ui.ncEdit) có ô xem trước tên.

## Rà soát pháp lý theo luật Việt Nam (05/12/2026, dùng bộ checklist github.com/mhfed/vn-law-check, dữ liệu luật cập nhật 21/11/2026)
- Hiện tại SFY ở **mức 1** (thu thập nhẹ): không máy chủ, không tài khoản, không analytics/pixel, không bán hàng, không quảng cáo, không AI. Mọi dữ liệu (tên, ảnh đại diện, ảnh bìa, tiến độ, sổ từ) chỉ lưu localStorage trên máy người dùng. scan.sh báo nhầm COMMERCE/AUTH/MARKETPLACE do từ vựng bài học (momo, passport, người bán).
- Dữ liệu đi ra ngoài qua dịch vụ bên thứ ba (đều ở nước ngoài): giọng nói khi bấm micro (Web Speech API, Chrome/Cốc Cốc gửi âm thanh tới Google), chữ người dùng bấm/bôi đen để tra/dịch (translate.googleapis.com, api.mymemory.translated.net, api.dictionaryapi.dev), Google Fonts, nhạc từ Free Music Archive, bản thu Wikimedia (lộ IP).
- TẠM GỠ (05/12/2026, theo yêu cầu: làm sau khi hoàn thành các phần khác). Code vẫn giữ trong features/privacy.js + privacy.css nhưng không nạp; muốn bật lại: thêm 2 thẻ nạp vào index.html, thêm {id:"privacy"} vào SECTIONS, nhánh "privacy" trong render(), Privacy.settingsRow() trong setgHtml(), mục privacy trong bảng Học của mobile.js. Nội dung cũ: mục "Quyền riêng tư" (section "privacy", #privacy; features/privacy.js + privacy.css, đối tượng Privacy): có trong Mục lục, bảng Học (điện thoại) và Cài đặt → "🔒 Dữ liệu của bạn ở đâu". Gồm: dữ liệu lưu trên máy, dữ liệu gửi tới dịch vụ bên ngoài (micro, tra/dịch, phông/nhạc/bản thu, GitHub Pages), xoá toàn bộ dữ liệu (đã bỏ thẻ "Người học dưới 16 tuổi" theo yêu cầu 05/12/2026) (bấm 2 lần, xoá localStorage rồi tải lại). Lần đầu bấm micro hiện hộp "Trước khi bật micro" (đồng ý → store.prefs.micOk, hoặc "Gõ thay vì nói"); trang Quyền riêng tư có nút hiện lại thông báo. Sửa nội dung trang khi thêm dịch vụ bên ngoài mới, đổi Privacy.UPDATED.
- Khi làm tài khoản + máy chủ + bảng xếp hạng chung (Supabase) + chấm phát âm trả phí (Azure/Speechace): SFY lên **mức 3**. Cần trước khi mở: chính sách bảo vệ dữ liệu cá nhân (Luật 91/2025, NĐ 356/2025; NĐ 13/2023 đã hết hiệu lực), ô đồng ý không tích sẵn, tách theo mục đích, lưu bằng chứng đồng ý (Điều 9 Luật 91; Điều 6 NĐ 356); chức năng xem/sửa/xoá tài khoản và dữ liệu; máy chủ/dịch vụ ở nước ngoài = chuyển dữ liệu xuyên biên giới, hồ sơ trong 60 ngày (khoản 2 Điều 20 Luật 91, không được miễn kể cả hộ kinh doanh); người học có thể là trẻ em (Điều 24 Luật 91); quy trình báo sự cố rò rỉ trong 72 giờ (Điều 23). Gửi bản ghi âm cho dịch vụ chấm phát âm cần xin đồng ý riêng. Nên hỏi người làm luật trước khi mở tài khoản.
- Chạy lại: clone repo vào thư mục riêng, `bash scripts/scan.sh <thư mục SFY>`, đọc references/00-triage.md rồi checklist áp dụng.

- Phần Phát âm không hiện bảng tra từ WordPop (05/12/2026, theo yêu cầu): WordPop.open() bỏ qua khi ui.section === "pron"; bấm từ ví dụ chỉ để nghe.
- Bước "Nghe âm" của bài Phát âm (05/12/2026): từ ví dụ hiện từng từ một (features/pron-ex.js, PronEx; pron-ex.css). Từ to ở giữa, "1/10" + chấm tiến độ (bấm chấm để nhảy); nghe xong từ (sau khi đọc hết, ui.playingKey trống) mới hiện "Tiếp theo →", bấm thì sang từ kế và tự phát; có "← Trước"; từ cuối có "↺ Nghe lại từ đầu". ui.exIdx[âm] = vị trí, ui.exHeard[key] = đã nghe. Bước Khẩu hình vẫn hiện đủ 10 từ.
- Từng từ một mở rộng (05/12/2026): PronEx.seq(items, nhóm, lang, keyOf) dùng cho cả bước Khẩu hình (Phát âm) và bước Từ vựng của bài Giao tiếp/Công việc (nhóm "V"+id bài). "Nghe cả danh sách" vẫn chạy, từ đang đọc tự hiện. Danh sách từ ở mục Từ vựng theo chủ đề và bước Phân biệt giữ như cũ.
- Dịch giao diện cho các phần mới (05/12/2026): khối cuối i18n/strings.js (thanh tab, bảng Học, gợi ý cài app, thẻ Chuỗi ngày & mục tiêu, Bài chưa hoàn thành, nút/bảng Chỉnh sửa hồ sơ, avatar, khung, ảnh nền, ảnh bìa, màu tên, chỉnh khung hình, từ ví dụ từng từ). Kiểm tra chữ còn sót: đặt store.prefs.ui="en", quét text node có dấu tiếng Việt. Còn tiếng Việt (đúng thiết kế): nội dung bài học. Gợi ý lộ trình đã dịch đủ (tên, mô tả, từng bước) ngày 05/12/2026.
- Dịch tự động toàn bộ (05/12/2026, theo yêu cầu "đổi hết sang ngôn ngữ khác"): features/auto-tr.js (AutoTr). I18N.node() thử bảng soạn tay trước (I18N_DICT/I18N_RX), không có thì AutoTr.get(): chữ có dấu tiếng Việt được xếp hàng, gom tối đa ~1.200 ký tự/lần (mỗi câu một dòng), gọi Google Dịch gtx (sl=vi, tl=en hoặc zh-CN), lưu localStorage "sfy.tr.en"/"sfy.tr.zh" (tối đa 6.000 câu mỗi thứ tiếng), xong thì I18N.apply() lại. Lỗi 3 lần liên tiếp thì ngừng (để nguyên tiếng Việt). Không gửi chữ người dùng tự nhập: AutoTr.SKIP (tên hiển thị, ô xem trước màu tên, Lịch và việc cần làm, hộp lịch, ô nhập, [data-notr]). Lần đầu mở một trang ở giao diện English/中文 sẽ thấy tiếng Việt khoảng 1 giây rồi đổi. "Nghĩa tiếng Việt" ở giao diện khác đổi thành "Meaning"/"释义". Câu quan trọng vẫn nên soạn tay trong i18n/strings.js (đẹp và chính xác hơn dịch máy).
- Phần Phát âm theo ngôn ngữ người học (05/12/2026): tiêu đề âm chỉ còn ký hiệu (/ɪ/, zh…), bỏ phần mô tả "i ngắn, gần i trong ích" khỏi tiêu đề bài, danh sách bài, thanh .mles, thẻ Bài chưa hoàn thành và Lịch sử; mô tả vẫn nằm trong thân bài (đầu thẻ âm, ghi chú). Giao diện English/中文 dùng bản viết lại soạn tay (không dịch máy): i18n/pron-l10n.js (PRON_L10N, PronL10n.apply() gọi đầu render, đổi tên nhóm, lỗi hay gặp, mô tả và cách phát âm của 104 âm, 23 nhóm). Người học English: so với âm/từ tiếng Anh (ví dụ Mandarin d "like the t in stop"); người học 中文: so với bính âm và thuật ngữ 送气/不送气, 翘舌. Nguồn sửa ở tools/pron_l10n_src.py, sinh lại bằng `python3 tools/pron_l10n_build.py`. "Lỗi người Việt hay mắc" đổi thành "Lỗi hay gặp" ở giao diện khác.

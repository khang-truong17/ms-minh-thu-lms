# PRD: MS. MINH THƯ English Learning World (MVP V1.0)

- **Task:** T-003 · **Agent:** Claude (AGENT-01) · **Reviewer:** Codex · **Trạng thái:** IMPLEMENTED, chờ review
- **Nguồn:** Blueprint V2.1 (223 YC + 17 mục bổ sung), `MASTER_BUILD_PROMPT.md` (V4.1), `Prompt.txt` v3.0, `governance/requirements.json`, `docs/05-architecture/INFORMATION_ARCHITECTURE.md`, `docs/05-architecture/DATA_MODEL.md`.
- **Trạng thái phạm vi:** Phạm vi MVP là **đề xuất**, chưa được khách duyệt (D-20). PRD này viết cho MVP đề xuất; thay đổi phạm vi sẽ cập nhật bảng ở §3.

---

## 1. Mục tiêu sản phẩm

Một nền tảng web để **một giáo viên** (cô Thư) tự vận hành toàn bộ lớp tiếng Anh. Nền tảng gồm năm phần:

1. Thu hút và tuyển sinh qua hai trang công khai: Landing kể chuyện và Homepage thông tin.
2. Chỉ cấp tài khoản cho học sinh khi đăng ký **đã được duyệt** và thanh toán **đã được xác minh**.
3. Cho học sinh học, luyện tập, làm bài và thi theo ba chương trình: Thiếu nhi, THCS 6–9, IELTS.
4. Cho phụ huynh theo dõi qua Parent Mode có xác thực riêng.
5. Gom mọi việc dạy và quản lý vào Teacher Studio.

**Đo thành công (đề xuất, cần khách duyệt cùng D-20):**

| Chỉ số | Mục tiêu MVP | Cách đo |
|---|---|---|
| Thời gian từ khi duyệt thanh toán đến khi học sinh nhận link kích hoạt | ≤ 5 phút với giao dịch đã VERIFIED | `provisioning_jobs` + `notifications.sent_at` |
| Tài khoản tạo sai điều kiện (chưa duyệt hoặc chưa VERIFIED) | 0 | Test E2E + truy vấn kiểm toán định kỳ |
| Phụ huynh nộp bài thay được | 0 đường đi | Test âm tính ở T-008 |
| Thời gian cô Thư điểm danh một buổi 10 học sinh | ≤ 60 giây | Thử nghiệm UAT có bấm giờ |
| Trang công khai đạt Core Web Vitals "Tốt" trên di động | LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (ngưỡng của web.dev) | Lab và trường; đo ở T-011+ |

## 2. Người dùng và chế độ

| Vai trò | Site (V4.1) | Ghi chú |
|---|---|---|
| Khách: phụ huynh, học sinh tương lai | S01, S02 | Không tự đăng ký tài khoản (BR-ACC-002) |
| Học sinh (`student_account`, chế độ Student) | S03, S04-A | Thiếu nhi thường học cùng phụ huynh |
| Phụ huynh (chế độ Parent trên tài khoản của con) | S03, S04-B | Xác thực riêng (D-08). Chỉ xem, trừ nhắn tin |
| Cô Thư (`teacher_admin`) | S05 | Một người dạy và quản trị (BR-ACC-001) |

## 3. Phạm vi

| Nhóm | Số YC | Trong PRD |
|---|---:|---|
| Approved for MVP | 156 | §4, đủ từng ID |
| Covered by a shared module | 39 | §4, đủ từng ID, đáp ứng qua tính năng dùng chung |
| Approved for a later release | 15 | §5, không làm ở MVP |
| Pending clarification | 10 | §5, chờ câu trả lời của khách |
| Superseded | 2 | §5 |
| Explicitly out of scope | 1 | §5 |
| **Tổng** | **223** | |

Ngoài ra V4.1 thêm 3 hạng mục **mới, không có mã YC blueprint**: Landing tách riêng (F-01), FAQ/pháp lý (F-02), Landing CMS + Homepage CMS (F-20). Ba hạng mục này ghi nguồn `V4.1 §0x`.

**Không làm (prompt §04):** AI gia sư hay AI chấm bài, marketplace khóa học, đa trường, app iOS/Android riêng, phạt mất chuỗi ngày học. *(Bảng xếp hạng: Human Owner cho phép bảng xếp hạng tuần theo D-44, 2026-12-08; tên thật/đồng ý chờ D-45.)*

## 4. Tính năng MVP

Cách đọc: **YC** là mã yêu cầu blueprint (giữ nguyên, không phải mã site). **Route** là ID ở IA §4. AC đánh số `F-xx.n`; T-014 ánh xạ mỗi AC sang ít nhất một test.

### F-01 · Landing Page (S01)

- **YC:** S01-01 (một phần), V4.1 §02, §06.
- **Route:** R-S01-01. **Phần:** LS-01…LS-15 (IA §5.1).
- **AC:**
  - F-01.1 `/welcome` trả 200 khi truy cập trực tiếp; `/` không bao giờ chuyển hướng sang `/welcome`.
  - F-01.2 Màn hình đầu có liên kết tới `/` và `/auth/login`, dùng được bằng bàn phím mà không cần cuộn.
  - F-01.3 Khi bật `prefers-reduced-motion`, cả 15 phần hiển thị đủ nội dung, không có animation lặp; preloader không xuất hiện.
  - F-01.4 Tắt JavaScript: toàn bộ chữ và liên kết của 15 phần vẫn có trong HTML.
  - F-01.5 Cuộn bằng bánh chuột, phím (Space, PageDown, mũi tên) và cảm ứng di chuyển trang như trang thường (không chiếm quyền cuộn).
  - F-01.6 Phần LS-11 bị ẩn ở MVP **kể cả khi** dữ liệu có thành tích đủ đồng ý, vì S01-10 là YC làm sau (cổng phát hành). Khi khách duyệt mở S01-10, phần này chỉ hiện các mục đủ đồng ý `P-PUBLIC`. Hai điều kiện độc lập, cả hai phải đúng.

### F-02 · Homepage và trang thông tin (S02)

- **YC:** S01-01 (một phần), S01-02, S01-03, S01-04, S01-05, S01-06, S01-07, S01-08, S01-15; V4.1 §03 (FAQ, pháp lý).
- **Route:** R-S02-01…08, R-S02-20…23.
- **AC:**
  - F-02.1 Mỗi trang có header, nav và footer riêng của S02, khác layout của S01 (so landmark DOM).
  - F-02.2 Học phí, lịch khai giảng, lớp đang tuyển đọc từ `tuition_plans`, `classes`, `class_sessions`. Đổi học phí một lần ở Studio thì `/tuition`, HS-05 và mọi section Landing liên quan hiển thị giá mới sau lần render tiếp theo (cache theo tag).
  - F-02.3 `/about` chỉ hiển thị mục thông tin cô Thư có `verified_by_owner_at` (D-31).
  - F-02.4 Trang liên hệ có đủ kênh Zalo, Facebook, điện thoại theo `contact_info`; số điện thoại là liên kết `tel:`.
  - F-02.5 Mỗi trang có `<title>`, meta description, canonical, và nằm trong `sitemap.xml`; trang preview, token và trang có đăng nhập không nằm trong sitemap và có `noindex`.

### F-03 · Biểu mẫu tuyển sinh và hàng chờ tuyển sinh

- **YC:** S01-12, S01-13, S01-14, E03-01, S06-09, S06-10.
- **Route:** R-S02-09…13, R-S05-02. LS-13 dùng cùng component.
- **AC:**
  - F-03.1 Gửi form tạo đúng một `admission_requests` với `type`, `source_site`, `source_section` đúng. Gửi lại cùng `idempotency_key` không tạo bản thứ hai (C-09).
  - F-03.2 Không có đường nào từ form công khai tạo `user_accounts` (BR-ACC-002).
  - F-03.3 Form có đồng ý theo mục đích `P-ADM` tách riêng, không tick sẵn; thiếu đồng ý thì không gửi được (T-013).
  - F-03.4 Có chống spam (giới hạn tần suất theo IP + trường bẫy); vượt giới hạn trả thông báo chung.
  - F-03.5 Cô Thư thấy yêu cầu mới ở `/studio/admissions` trong ≤ 1 phút, lọc được theo loại và trạng thái, chuyển trạng thái theo DATA_MODEL §5.1; mỗi lần chuyển có nhật ký.
  - F-03.6 Kiểm tra đầu vào: cô Thư nhập kết quả vào yêu cầu (A-07). Làm bài đầu vào online chờ D-07.

### F-04 · Duyệt ghi danh, thanh toán đầu tiên, cấp tài khoản

- **YC:** S02-03, S06-02, E07-07 (một phần); ADR-003, BR-ACC-005, BR-ACC-009.
- **Route:** R-S05-02, R-S05-03, R-S02-14, R-S03-02.
- **AC:**
  - F-04.1 Cô Thư tạo offer từ yêu cầu tuyển sinh, chọn học sinh (mới hoặc có sẵn, hệ thống gợi ý trùng), lớp và gói học phí. Duyệt offer tạo đúng một khoản thu đầu (C-15) và một link thanh toán `tok:pay`.
  - F-04.2 Tài khoản chỉ được tạo khi đủ 4 điều kiện ở DATA_MODEL §5.6. Có test cho từng trường hợp không được tạo: chưa duyệt; giao dịch PENDING, FAILED, REVIEW; ảnh chụp chưa xác minh; webhook sai chữ ký; sự kiện trùng (prompt §13).
  - F-04.3 Học sinh đã có tài khoản: ghi danh lớp mới dùng lại tài khoản cũ, không tạo tài khoản thứ hai (BR-ACC-009).
  - F-04.4 Hai webhook VERIFIED cho cùng một offer gửi đồng thời → đúng một tài khoản và một ghi danh (C-11, C-12).
  - F-04.5 Job lỗi giữa chừng được thử lại và không để lại tài khoản hoặc ghi danh dở dang.
  - F-04.6 Link kích hoạt dùng một lần, hết hạn sau 72 giờ (đề xuất); cô Thư cấp lại được và link cũ mất hiệu lực.

### F-05 · Đăng nhập, mật khẩu, hồ sơ, phiên

- **YC:** S02-01, S02-02, S02-04.
- **Route:** R-S03-01, R-S03-03, R-S03-04, R-S03-07, R-S03-08.
- **AC:**
  - F-05.1 Đăng nhập bằng tên đăng nhập và mật khẩu. Không có nút đăng ký, không có đăng nhập Google.
  - F-05.2 Mật khẩu tối thiểu 8 ký tự (đề xuất; chốt ở T-012), băm Argon2id; không giới hạn ký tự đặc biệt; kiểm tra danh sách mật khẩu phổ biến.
  - F-05.3 Quên mật khẩu luôn trả cùng một thông báo, dù tài khoản có tồn tại hay không. Đặt lại thành công thì thu hồi mọi phiên khác.
  - F-05.4 Sai mật khẩu nhiều lần thì bị giới hạn tần suất (ngưỡng chốt ở T-012); thông báo không cho biết tên đăng nhập có tồn tại hay không.
  - F-05.5 `/auth/sessions` liệt kê các phiên đang hoạt động và thu hồi được từng phiên.

### F-06 · Hai chế độ và Parent Mode

- **YC:** S02-05, S05-01, S05-03, S05-04, S05-05, S05-06, S05-07, S05-08, S05-09, S05-11, S05-12, S05-13 (đáp ứng qua module dùng chung); BR-ACC-004, 007, 008.
- **Route:** R-S03-05, R-S03-06, R-S04B-01…09, R-S05-14.
- **AC:**
  - F-06.1 Chế độ đang dùng lưu ở máy chủ. Sửa cookie, URL hoặc gọi thẳng API `/learn/parent/*` mà không có `ParentSession` hợp lệ → 403.
  - F-06.2 Xác thực Parent Mode theo phương án D-08 (chưa chốt). Sai 5 lần thì khóa 15 phút; `ParentSession` hết hạn sau 20 phút và thu hồi được.
  - F-06.3 Mọi API nộp bài, làm bài thi, sửa điểm trả 403 với `ParentSession`; DB cũng từ chối (C-21).
  - F-06.4 Phụ huynh thấy: tổng quan, lịch, điểm danh, bài tập (chỉ xem), điểm và nhận xét, biểu đồ tiến bộ, học phí, thông báo, tin nhắn.
  - F-06.5 Cô Thư liên kết phụ huynh với học sinh và đặt lại khóa Parent Mode ở `/studio/parents`; mỗi thao tác có nhật ký.

### F-07 · Lớp học và hình thức dạy

- **YC:** S04-02, S04-03, S04-04, S03-02, S06-06, S06-07, E06-01, E06-02, E06-03, E06-12, E06-13.
- **Route:** R-S05-04, R-S04A-02.
- **AC:**
  - F-07.1 Tạo lớp nhóm (sĩ số 2–10, đề xuất) và lớp 1–1 (sĩ số 1); ghi danh vượt sĩ số bị từ chối.
  - F-07.2 Mỗi lớp có hình thức Offline (địa điểm) hoặc Online (link họp). Link Meet hoặc Zoom do cô Thư dán; không tích hợp API của Google hay Zoom.
  - F-07.3 Link họp chỉ hiển thị cho học sinh có ghi danh ACTIVE của lớp, không có trên trang công khai.
  - F-07.4 Danh sách học viên theo lớp, xuất ra màn hình trong ≤ 1 s với 10 học viên (đo ở môi trường staging).

### F-08 · Lịch, buổi học, điểm danh, học bù

- **YC:** S04-09, S04-10, S06-08, S03-03, E06-05, E06-06, E06-07, E06-08, E06-09, E06-10, E06-11, E06-15.
- **Route:** R-S05-05, R-S05-12, R-S04A-15, R-S04B-02, R-S04B-03.
- **AC:**
  - F-08.1 Tạo lịch cố định hằng tuần sinh buổi học; tạo buổi 1–1 riêng lẻ.
  - F-08.2 Hai buổi chồng giờ bị từ chối với thông báo nêu buổi bị trùng (C-24).
  - F-08.3 Đổi lịch hoặc hủy buổi tạo thông báo cho học sinh và phụ huynh của lớp (E06-09, E09-09); buổi học bù liên kết với buổi gốc.
  - F-08.4 Điểm danh một buổi có 10 học sinh hoàn thành trong một màn hình. Gửi hai lần không tạo bản ghi trùng (C-25).
  - F-08.5 Số buổi đã học và còn lại cập nhật ngay sau điểm danh, khớp `sessions_purchased - sessions_used`.
  - F-08.6 Nhắc lịch học tự động qua thông báo trong web và email; Zalo chờ D-21.
  - F-08.7 E06-07 "Đăng ký đổi lịch học": MVP là cô Thư đổi lịch theo yêu cầu nhận qua tin nhắn. Phụ huynh tự gửi yêu cầu để V1.5 (D-20a).

### F-09 · Chương trình, khóa học, bài giảng, học liệu

- **YC:** S04-05, S04-06, S04-07, S04-08, S06-05, S03-04, S03-05, S03-06, S03-07, E01-05, E02-01, E02-03, E02-04, E02-05, E02-15.
- **Route:** R-S05-06, R-S05-07, R-S04A-03, R-S04A-04, R-S04A-05.
- **AC:**
  - F-09.1 Cô Thư tạo chương trình → khóa học → Unit → bài → hoạt động; sắp thứ tự bằng kéo thả và bằng bàn phím.
  - F-09.2 Tải lên video, audio, PDF, ảnh. Tệp sai định dạng hoặc vượt hạn mức bị từ chối trước khi lưu (hạn mức chờ D-16). Học liệu là media riêng tư, chỉ phát qua URL có chữ ký ngắn hạn.
  - F-09.3 Xuất bản khóa học tạo phiên bản mới; lớp đang chạy giữ phiên bản cũ cho tới khi cô Thư chuyển (DATA_MODEL §4.5).
  - F-09.4 Sao chép bài giảng sang lớp hoặc khóa khác tạo bản sao có `copied_from_lesson_id`, không sao chép file media.
  - F-09.5 Học sinh chỉ thấy bài của lớp mình đang học (BR-ACC-006); truy cập URL bài của lớp khác trả 404.

### F-10 · Học tiếng Anh thiếu nhi

- **YC:** E01-01, E01-02, E01-03, E01-04, E01-12.
- **Route:** R-S04A-03, R-S04A-05, R-S04A-09.
- **AC:**
  - F-10.1 Có mẫu hoạt động chữ cái, phonics, từ vựng qua hình kèm audio phát âm.
  - F-10.2 Flashcard lật bằng chuột, chạm và phím Space/Enter; có nút nghe phát âm.
  - F-10.3 Nhân vật đồng hành hiển thị theo 10 trạng thái ở Character Bible; tắt chuyển động khi bật reduced-motion.
  - F-10.4 Kích thước vùng chạm ≥ 44×44 px trên giao diện thiếu nhi.

### F-11 · Mini game

- **YC:** E01-06, E01-07, E01-08.
- **Route:** R-S04A-10, R-S05-10.
- **AC:**
  - F-11.1 Có 4 mẫu game (A-29, chờ D-29): Flashcard, Picture Match, Quick Quiz, Sentence Builder. Nội dung game lấy từ bộ từ vựng hoặc câu hỏi do cô Thư tạo.
  - F-11.2 Game kéo thả có cách thao tác thay thế bằng bàn phím hoặc bấm chọn (WCAG 2.5.7).
  - F-11.3 Kết quả game cập nhật tiến độ và phần thưởng một lần cho mỗi lượt chơi (C-26).
  - F-11.4 "Nghe và chọn đáp án" (E01-08) dùng mẫu Quick Quiz có câu hỏi dạng audio: học sinh bấm nghe (nghe lại được), chọn một trong các hình hoặc từ, máy chủ chấm và trả đúng/sai. Fixture: 3 câu, mỗi câu một tệp audio giả và 3 lựa chọn.

### F-12 · Bài tập, câu hỏi, kiểm tra

- **YC:** S04-11, S04-12, S04-13, S04-14, S03-08, S03-11, S03-13, S03-15, E02-06, E02-07, E02-08, E02-09, E02-10, E02-12, E02-13, E02-14, E02-16, E04-01, E04-07, E05-01, E05-02, E05-03, E05-04, E05-06, E05-08, E05-09, E05-13, E05-15, E05-16, E05-17, E05-18, E05-19.
- **Route:** R-S05-08, R-S05-09, R-S04A-06, R-S04A-07, R-S04A-11, R-S04A-12.
- **AC:**
  - F-12.1 Hỗ trợ các loại câu hỏi MVP: một đáp án, nhiều đáp án, đúng/sai, điền từ, sắp xếp từ thành câu, nghe và điền, tự luận ngắn, bài viết. Ghép nối và kéo thả để sau (E05-05, E05-07).
  - F-12.2 Payload gửi học sinh trước khi nộp không chứa đáp án (kiểm bằng test đọc response).
  - F-12.3 Điểm tính ở máy chủ. Điểm do trình duyệt gửi lên bị bỏ qua.
  - F-12.4 Giới hạn thời gian theo `deadline_at` của máy chủ; câu trả lời gửi sau hạn bị từ chối; hết giờ thì tự nộp phần đã lưu.
  - F-12.5 Giao bài cho cả lớp hoặc từng học viên; học sinh thấy danh sách chưa hoàn thành, hạn nộp.
  - F-12.6 Làm lại theo `attempt_limit`; lịch sử từng lượt giữ đúng phiên bản câu hỏi lúc làm.
  - F-12.7 Trộn câu hỏi và đáp án theo `seed` của lượt làm; mở lại trang không đổi thứ tự.
  - F-12.8 Danh sách "câu đã làm sai" lấy từ các lượt đã chấm, ôn lại được (E02-16).
  - F-12.9 Đề giữa kỳ, cuối kỳ, luyện thi vào lớp 10 dùng cùng engine. Nội dung đề do cô Thư nhập (D-15).
  - F-12.10 Đáp án và lời giải (S03-13, E05-17) hiển thị theo `review_policy` của đề, kiểm ở cả response API và giao diện:

    | `review_policy` | Trước khi nộp | Sau khi nộp, điểm chưa công bố | Sau khi công bố điểm |
    |---|---|---|---|
    | `AFTER_SUBMIT` | Ẩn | Hiện đáp án và lời giải | Hiện |
    | `AFTER_PUBLISH` | Ẩn | Ẩn | Hiện đáp án và lời giải |
    | `NEVER` | Ẩn | Ẩn | Ẩn (chỉ hiện đúng/sai từng câu) |

    Mỗi ô có một test. "Ẩn" nghĩa là trường không có trong response, không chỉ bị giấu trên giao diện.

### F-13 · Công cụ 4 kỹ năng và nộp bài dạng tệp

- **YC:** E04-02, E04-03, E04-04, E04-05, E04-06, E04-09, E04-10, E04-11, E01-09, E02-11, S03-09, S03-10, E05-10, E05-11, E05-12.
- **Route:** R-S04A-07, R-S04A-08, R-S05-11.
- **AC:**
  - F-13.1 Trình phát audio có chỉnh tốc độ 0,75×, 1×, 1,25× và điều khiển được bằng bàn phím.
  - F-13.2 Lời thoại (transcript) chỉ hiện sau khi nộp bài (E04-03).
  - F-13.3 Ghi âm trên trình duyệt, nghe lại trước khi nộp; không có quyền micro thì hiện hướng dẫn và cho tải tệp lên thay thế. Ghi âm cần đồng ý `P-VOICE`.
  - F-13.4 Ô viết bài đếm số từ trực tiếp; cách đếm được ghi trong spec (tách theo khoảng trắng).
  - F-13.5 Nộp ảnh hoặc tệp: kiểm tra loại MIME thật và kích thước ở máy chủ; tệp lưu riêng tư.
  - F-13.6 Cô Thư đánh dấu đoạn trong bài viết và ghi chú sửa lỗi; học sinh thấy sau khi điểm được công bố.

### F-14 · IELTS

- **YC:** E03-02, E03-03, E03-04, E03-05, E03-06, E03-07, E03-08, E03-09, E03-10, E03-11, E03-12, E03-13, E03-14, E03-15, E03-16, E03-17, E03-18, E03-19, E03-20.
- **Route:** R-S04A-11, R-S04A-12, R-S04A-13, R-S05-09, R-S05-11.
- **AC:**
  - F-14.1 Cấu trúc đề Listening 4 phần/40 câu, Reading 40 câu, theo `IELTS_Assessment_Spec.md` (T-015). Số liệu Writing và Speaking còn đánh dấu [Cần xác minh] ở T-015.
  - F-14.2 Bảng quy đổi điểm thô → band là dữ liệu cấu hình theo từng đề và biến thể (Academic, General Training), không hard-code.
  - F-14.3 Band Overall tính theo quy tắc làm tròn của T-015; 5 ca kiểm thử trong T-015 phải qua.
  - F-14.4 Listening và Reading chấm tự động; Writing và Speaking do cô Thư chấm theo 4 tiêu chí, nhập band từng tiêu chí.
  - F-14.5 Phòng thi không có animation, có đồng hồ đếm ngược theo máy chủ.
  - F-14.6 Học sinh đặt band mục tiêu; lộ trình cơ bản = khóa IELTS + band mục tiêu (E03-03, D-20b).
  - F-14.7 Biểu đồ band qua các lần thi theo 4 kỹ năng, có bảng dữ liệu thay thế cho trình đọc màn hình.
  - F-14.9 Kho từ vựng IELTS theo chủ đề (E03-11) dùng `vocabulary_sets` có gắn chủ đề: học sinh IELTS lọc theo chủ đề, mở danh sách từ (từ, nghĩa, ví dụ, audio) và luyện bằng flashcard. Fixture: 2 chủ đề, mỗi chủ đề 5 từ giả.
  - F-14.8 Không dùng đề thi có bản quyền của IELTS hoặc đơn vị khác nếu không có quyền sử dụng; đề do cô Thư soạn hoặc có giấy phép.

### F-15 · Chấm điểm, nhận xét, sổ điểm

- **YC:** S04-15, S04-16, S04-17, S03-12, E05-14.
- **Route:** R-S05-11, R-S04A-13, R-S04B-05.
- **AC:**
  - F-15.1 Hàng chờ chấm liệt kê bài cần chấm tay theo hạn nộp.
  - F-15.2 Điểm ở trạng thái nháp không hiện cho học sinh và phụ huynh; công bố mới hiện.
  - F-15.3 Sửa điểm đã công bố bắt buộc nhập lý do; lưu `grade_revisions`; học sinh thấy điểm mới.
  - F-15.4 Nhận xét dạng chữ hoặc ghi âm; cô Thư chọn nhận xét nào hiển thị cho phụ huynh.

### F-16 · Tiến độ, phần thưởng, báo cáo học tập

- **YC:** S03-01, S03-14, S04-18, E01-11, E01-13, S05-10.
- **Route:** R-S04A-01, R-S04A-13, R-S04A-14, R-S04B-06, R-S04B-07.
- **AC:**
  - F-16.1 Tiến độ theo bài, Unit, khóa. Quy tắc đề xuất, chờ khách duyệt ở **D-36**:
    - Mỗi hoạt động có cờ `required` (mặc định: có). Tiến độ của một bài = số hoạt động bắt buộc đã `DONE` / tổng hoạt động bắt buộc của bài. Unit và khóa tính theo cùng cách trên tổng hoạt động bắt buộc.
    - Hoạt động không phải bài kiểm tra: `DONE` khi học sinh hoàn thành (xem hết, nghe hết, lật hết thẻ).
    - Hoạt động bài kiểm tra: `DONE` khi có ít nhất một lượt đã nộp, không phụ thuộc điểm. Điểm nháp không dùng cho bất kỳ số liệu điểm nào; chỉ điểm đã công bố được tính.
    - Mẫu số theo phiên bản khóa học mà lớp đang ghim. Hoạt động đã bị bỏ ở phiên bản mới không được tính; bản ghi cũ vẫn giữ.
    - Fixture: một bài có 4 hoạt động bắt buộc và 1 tùy chọn; học sinh xong 2 bắt buộc và 1 tùy chọn → 50%.
  - F-16.2 Sao và huy hiệu cộng một lần cho mỗi nguồn (C-26). Không trừ thưởng khi mất chuỗi (BR-PRO-010). Bảng xếp hạng tuần theo sao, làm mới mỗi thứ Hai, hạng bằng nhau dùng chung (D-44); landing công khai chỉ dùng tên mẫu cho tới khi D-45 được chốt.
  - F-16.3 Báo cáo tuần và tháng cho phụ huynh tạo tự động từ dữ liệu đã công bố; cô Thư xem trước và gửi.
  - F-16.4 Biểu đồ tiến bộ có bảng dữ liệu thay thế.
  - F-16.5 Trang tổng quan học sinh (S03-01) hiển thị bài chờ làm, buổi học gần nhất và tiến độ khóa đang học.

### F-17 · Học phí và thanh toán

- **YC:** E07-01, E07-02, E07-03, E07-05, E07-06, E07-07, E07-08, E07-09, E07-10, E07-11, E07-12, E07-14, S06-11.
- **Route:** R-S05-13, R-S04B-08, R-S02-08, R-S02-14.
- **AC:**
  - F-17.1 Ba mô hình học phí: theo tháng, theo khóa, theo buổi. Số tiền là số nguyên đồng; không có phép tính số thực.
  - F-17.2 Ghi nhận tay (tiền mặt, chuyển khoản) theo điều kiện ở DATA_MODEL §5.2b: xác thực lại, chọn khoản thu, nhập số biên nhận hoặc mã dòng sao kê và ghi chú. Thiếu một trường thì bị từ chối (PAY-11). Ảnh chụp do phụ huynh gửi không đủ để VERIFIED.
  - F-17.3 Trang thanh toán hiển thị mã VietQR với số tiền và nội dung chuyển khoản là `reference_code`. Xác nhận tự động chỉ chạy ở chế độ Test cho tới khi Human Owner bật LIVE (ADR-004, D-13).
  - F-17.4 Ba trường hợp trùng tách riêng (T-010 PAY-07, PAY-08):
    - (a) cùng nhà cung cấp, môi trường, tài khoản, mã giao dịch và cùng nội dung: ACK thành công, không tạo giao dịch hay job mới;
    - (b) cùng mã giao dịch nhưng khác nội dung: lưu bằng chứng xung đột, vào REVIEW;
    - (c) mã giao dịch khác cho khoản thu đã trả: vào REVIEW (có thể trả hai lần).
  - F-17.9 Thiếu tiền, thừa tiền, sai nội dung, tiền ra, giao dịch thất bại, đơn hết hạn hoặc đã hủy → không VERIFIED tự động, vào REVIEW hoặc REJECTED theo DATA_MODEL §5.2b; không tự cấp tài khoản (PAY-01…11).
  - F-17.5 Danh sách khoản chưa đóng, quá hạn; nhắc đóng học phí tự động không gửi trùng (C-27).
  - F-17.6 Phiếu xác nhận đóng học phí tạo được dạng PDF với số phiếu duy nhất.
  - F-17.7 Báo cáo doanh thu theo tháng, theo chương trình, tính theo sổ sự kiện (đề xuất, chờ khách hoặc kế toán xác nhận cùng D-12):
    - doanh thu kỳ P = Σ `amount_vnd` các giao dịch từng VERIFIED có `verified_at` trong P (gồm cả giao dịch nay đã REVERSED), trừ Σ `amount_vnd` các giao dịch có `reversed_at` trong P;
    - fixture: giao dịch A và B, mỗi giao dịch 100.000 đ, VERIFIED tháng 11; B bị đảo tháng 12 → tháng 11 = 200.000 đ, tháng 12 = −100.000 đ, lũy kế = 100.000 đ;
    - báo cáo chạy lại sau này cho tháng 11 vẫn ra 200.000 đ.
  - F-17.8 Chính sách thanh toán một phần, thiếu/thừa, hoàn tiền, quyền truy cập khi quá hạn ở trạng thái PENDING (DATA_MODEL §4.4) cho tới khi khách quyết định D-10, D-11, D-12, D-14.

### F-18 · Thông báo và tin nhắn

- **YC:** S03-17, S04-19, S04-20, S05-12 (qua F-06), E09-01, E09-02, E09-04, E09-05, E09-06, E09-07, E09-08, E09-09, E09-10.
- **Route:** R-S04A-16, R-S04B-09, R-S05-14, R-S05-15.
- **AC:**
  - F-18.1 Thông báo trong web và email cho các sự kiện: lịch học, hạn nộp, lịch kiểm tra, điểm công bố, học phí, đổi lịch.
  - F-18.2 Email gửi sau khi commit dữ liệu (outbox); lỗi gửi được thử lại, không gửi trùng.
  - F-18.3 Tin nhắn riêng giữa cô Thư và tài khoản học sinh; tin gửi từ Parent Mode ghi rõ "Phụ huynh".
  - F-18.4 Cô Thư gửi thông báo cho cả lớp hoặc từng học sinh; gửi nhận xét học tập cho phụ huynh (S04-20).
  - F-18.5 Người nhận tắt được email nhắc nhở không bắt buộc; thông báo về học phí và tài khoản vẫn gửi.

### F-19 · Teacher Studio: tổng quan và quản trị

- **YC:** S04-01, S06-01, S06-13, S06-14, S06-16.
- **Route:** R-S05-01, R-S05-16, R-S05-17.
- **AC:**
  - F-19.1 Tổng quan hiển thị: buổi dạy hôm nay, bài chờ chấm, yêu cầu tuyển sinh mới, giao dịch REVIEW, khoản quá hạn.
  - F-19.2 Nhập danh sách học viên từ Excel theo mẫu: xem trước, báo lỗi theo dòng, không ghi gì nếu còn lỗi; không tạo tài khoản (tài khoản vẫn theo F-04).
  - F-19.3 Sao lưu tự động hằng ngày; có quy trình khôi phục đã chạy thử ít nhất một lần trên staging, ghi bằng chứng.
  - F-19.4 Phân quyền (S06-13) là phân quyền cố định theo vai trò và chế độ ở T-008; không có màn hình tạo vai trò mới.
  - F-19.5 Nhật ký kiểm toán xem và lọc được; không sửa, không xóa được từ giao diện.

### F-20 · CMS cho Landing và Homepage

- **YC:** S06-12; V4.1 §05.
- **Route:** R-S05-CMS-01…04.
- **AC:**
  - F-20.1 Landing CMS và Homepage CMS là hai màn hình riêng; sửa một bên không đổi bên kia.
  - F-20.2 Đổi thứ tự và ẩn/hiện phần; LS-02 và LS-15 luôn ở đầu, cuối và không ẩn được.
  - F-20.3 Lưu nháp không đổi trang đang chạy; "Xem trước" hiện bản nháp trong layout thật chỉ cho cô Thư.
  - F-20.4 Xuất bản và khôi phục phiên bản; luôn đúng một bản đang chạy cho mỗi trang (C-28).
  - F-20.5 CMS không lưu bản sao học phí, lịch, chương trình; chỉ tham chiếu dữ liệu nghiệp vụ.
  - F-20.6 Thành tích và ảnh lớp chỉ xuất bản được khi đủ đồng ý `P-PUBLIC` theo DATA_MODEL §4.10 (BR-PRO-005). Ở MVP, các mục này không hiện trên S01/S02 dù đã xuất bản, vì S01-09 và S01-10 là YC làm sau (§5). Đủ đồng ý không mở được tính năng.

### F-21 · Giao diện, thiết bị, ngôn ngữ

- **YC:** E10-01, E10-02, E10-03, E10-05, E10-06, E10-07, E10-09, E10-10, E10-11.
- **Route:** tất cả.
- **AC:**
  - F-21.1 Ba giao diện theo nhóm (thiếu nhi, THCS, IELTS tối giản) dùng chung `tokens.json`; mọi cặp chữ/nền ≥ 4,5:1, thành phần giao diện ≥ 3:1.
  - F-21.2 Dùng được ở chiều rộng 320 px, 768 px, 1280 px và lớn hơn, không cuộn ngang (trừ bảng dữ liệu có cuộn riêng).
  - F-21.3 Chuyển tiếng Việt ↔ tiếng Anh ở mọi site; lựa chọn được giữ lại; nội dung học liệu không bị dịch máy.
  - F-21.4 Đạt WCAG 2.2 AA theo ACCESSIBILITY_MATRIX (T-020); axe không có lỗi "serious" hoặc "critical".

## 5. Ngoài MVP

| YC | Nội dung | Lý do | Mở lại khi |
|---|---|---|---|
| S01-09 | Hình ảnh lớp học | Làm sau | Có đồng ý công bố và khách duyệt |
| S01-10 | Thành tích, phản hồi học viên | Làm sau | Như trên |
| S01-11 | Bài viết | Làm sau | Có nội dung bài viết |
| S03-18 | Sổ tay từ vựng cá nhân | Làm sau (flashcard của cô Thư vẫn có ở F-10) | V1.5 |
| S03-19 | Đặt mục tiêu học tập (chung) | Làm sau; band mục tiêu IELTS vẫn có ở F-14 | V1.5 |
| S03-20 | Chứng nhận hoàn thành | Làm sau | V1.5 |
| S04-21, S06-15 | Xuất báo cáo Excel/PDF | Làm sau theo register; D-20c đề xuất đưa sớm | Khách quyết D-20 |
| E01-10 | Tô màu, nối từ | Làm sau | V1.5 |
| E04-12 | Lịch sử chỉnh sửa bài viết | Làm sau | V1.5 |
| E04-14 | Ôn từ ngắt quãng | Làm sau | V1.5 |
| E05-05, E05-07 | Ghép nối, kéo thả (dạng câu hỏi) | Làm sau; game Picture Match vẫn có | V1.5 |
| E07-13 | Mã giảm giá | Làm sau | V1.5 |
| E09-11 | Thảo luận nhóm lớp | Làm sau | V1.5 |
| S03-16, E06-14 | Xem lại buổi học ghi hình | Chờ D-06, D-16 | Có câu trả lời |
| S05-02 | Phụ huynh xem nhiều con | Chờ D-09 | |
| S06-03 | Tài khoản giáo viên khác | Chờ D-23 | |
| E02-02 | Bài theo SGK cụ thể | Chờ D-03 | |
| E04-08, E04-13 | Tra từ, từ điển Anh–Việt | Chờ D-24 (nguồn dữ liệu có giấy phép) | |
| E06-04 | Lớp kết hợp online + offline | Chờ D-06 | |
| E07-04 | Học phí riêng lớp 1–1 | Chờ D-25 (schema đã hỗ trợ giá theo lớp) | |
| E09-03 | Thông báo Zalo | Chờ D-21 | |
| S06-04 | Tài khoản phụ huynh riêng | Thay bằng Parent Mode (V2.1) | — |
| E10-04 | Màu theo nhận diện cũ | Thay bằng nhận diện hồng pastel (V2.0) | — |
| E10-08 | App điện thoại riêng | Ngoài phạm vi | — |

Cả hai trang thành tích và thư viện ảnh công khai (R-S02-18, R-S02-19, LS-11, HS-06) thuộc nhóm làm sau. Ở MVP các phần này ẩn.

## 6. Yêu cầu phi chức năng

| Mã | Yêu cầu | Nguồn |
|---|---|---|
| NFR-01 | Mọi kiểm tra quyền ở máy chủ; RLS là lớp thứ hai | BR-ACC-006, IA §3 |
| NFR-02 | Không có bí mật trong mã nguồn; `.env.example` chỉ có giá trị giả | Prompt §26 |
| NFR-03 | Dữ liệu cá nhân và đồng ý theo T-013; không dùng dữ liệu thật trong dev/staging | AGENTS.md, T-013 |
| NFR-04 | WCAG 2.2 AA | Prompt §28, F-21 |
| NFR-05 | Core Web Vitals "Tốt" cho trang công khai; route học và quản trị không tải thư viện animation của Landing | V4.1 §07, T-021 |
| NFR-06 | Sao lưu hằng ngày, khôi phục đã thử | S06-16 |
| NFR-07 | Nhật ký kiểm toán chỉ thêm | BR-ACC-014 |
| NFR-08 | Chế độ thanh toán Test cho tới khi Human Owner bật LIVE | ADR-004 |

## 7. Phụ thuộc vào quyết định của khách

Chặn môi trường production: D-08, D-10, D-13, D-19, D-27. Chặn G1 (chốt phạm vi): D-20. Ảnh hưởng tính năng: D-03 (F-09), D-06 (F-07), D-07 (F-03), D-09 (F-06), D-14 (F-17), D-21 (F-18), D-29 (F-11), D-31 (F-02), D-32…D-35 (F-01, F-20).

## 8. Truy vết

Mỗi YC MVP và dùng chung xuất hiện trong dòng **YC** của ít nhất một tính năng ở §4. Mỗi YC làm sau, chờ hỏi, thay thế, ngoài phạm vi có trong §5. Kiểm tra bằng script ở bằng chứng của T-003. Khi T-014 viết test, cột "Tests" của `REQUIREMENTS_TRACEABILITY.md` được điền theo mã AC `F-xx.n`.
